const Product = require("../models/Product");
const Order = require("../models/Order");

const getVendorDashboard = async (vendorId) => {

    const totalProducts = await Product.countDocuments({
        vendor: vendorId
    });

    const orders = await Order.find({
        "items.vendor": vendorId
    });

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        order => order.orderStatus === "pending"
    ).length;

    const confirmedOrders = orders.filter(
        order =>
            ["confirmed", "packed", "shipped"].includes(
                order.orderStatus
            )
    ).length;

    const deliveredOrders = orders.filter(
        order => order.orderStatus === "delivered"
    ).length;

    const cancelledOrders = orders.filter(
        order => order.orderStatus === "cancelled"
    ).length;

    let totalSales = 0;

    orders.forEach(order => {

        if (
            order.paymentStatus === "paid" &&
            order.orderStatus !== "cancelled"
        ) {

            order.items.forEach(item => {

                if (
                    item.vendor &&
                    item.vendor.toString() ===
                    vendorId.toString()
                ) {

                    totalSales +=
                        Number(item.subtotal || 0);
                }

            });

        }

    });

    return {
        products: {
            total: totalProducts
        },

        orders: {
            total: totalOrders,
            pending: pendingOrders,
            confirmed: confirmedOrders,
            delivered: deliveredOrders,
            cancelled: cancelledOrders
        },

        sales: {
            total: totalSales
        }
    };
};


const getVendorSalesAnalytics = async (
    vendorId,
    period = "7d"
) => {

    const now = new Date();

    let startDate = new Date();

    switch (period) {

        case "7d":
            startDate.setDate(now.getDate() - 7);
            break;

        case "30d":
            startDate.setDate(now.getDate() - 30);
            break;

        case "month":
            startDate = new Date(
                now.getFullYear(),
                now.getMonth(),
                1
            );
            break;

        case "year":
            startDate = new Date(
                now.getFullYear(),
                0,
                1
            );
            break;

        default:
            throw new Error(
                "Invalid period. Use 7d, 30d, month or year"
            );
    }

    const orders = await Order.find({
        createdAt: {
            $gte: startDate,
            $lte: now
        },
        paymentStatus: "paid",
        orderStatus: {
            $in: [
                "confirmed",
                "packed",
                "shipped",
                "delivered"
            ]
        },
        "items.vendor": vendorId
    });

    const salesByDay = {};

    let totalRevenue = 0;
    let totalQuantitySold = 0;

    const productSales = {};

    orders.forEach(order => {

        const date = order.createdAt
            .toISOString()
            .split("T")[0];

        if (!salesByDay[date]) {

            salesByDay[date] = {
                revenue: 0,
                orders: 0
            };
        }

        salesByDay[date].orders += 1;

        order.items.forEach(item => {

            if (
                !item.vendor ||
                item.vendor.toString() !==
                vendorId.toString()
            ) {
                return;
            }

            const revenue =
                Number(item.subtotal || 0);

            const quantity =
                Number(item.quantity || 0);

            salesByDay[date].revenue += revenue;

            totalRevenue += revenue;

            totalQuantitySold += quantity;

            const productId =
                item.product.toString();

            if (!productSales[productId]) {

                productSales[productId] = {
                    product: item.product,
                    name: item.name,
                    quantitySold: 0,
                    revenue: 0
                };
            }

            productSales[productId].quantitySold +=
                quantity;

            productSales[productId].revenue +=
                revenue;
        });
    });

    const topProducts =
        Object.values(productSales)
            .sort(
                (a, b) =>
                    b.quantitySold -
                    a.quantitySold
            )
            .slice(0, 10);

    return {
        period,

        startDate,

        endDate: now,

        summary: {
            totalRevenue,
            totalQuantitySold,
            totalOrders: orders.length
        },

        salesByDay: Object.entries(
            salesByDay
        ).map(([date, data]) => ({
            date,
            revenue: data.revenue,
            orders: data.orders
        })),

        topProducts
    };
};

module.exports = {
    getVendorDashboard,
    getVendorSalesAnalytics
};