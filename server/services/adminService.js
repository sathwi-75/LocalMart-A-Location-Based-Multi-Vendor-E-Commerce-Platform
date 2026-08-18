const User = require("../models/User");
const Vendor = require("../models/Vendor");
const Product = require("../models/Product");
const Order = require("../models/Order");




const getDashboardStatistics = async () => {

    const [
        totalUsers,
        totalCustomers,
        totalVendors,
        totalProducts,
        totalOrders,
        pendingOrders,
        confirmedOrders,
        deliveredOrders,
        cancelledOrders
    ] = await Promise.all([

        User.countDocuments(),

        User.countDocuments({
            role: "customer"
        }),

        User.countDocuments({
            role: "vendor"
        }),

        Product.countDocuments(),

        Order.countDocuments(),

        Order.countDocuments({
            orderStatus: "pending"
        }),

        Order.countDocuments({
            orderStatus: "confirmed"
        }),

        Order.countDocuments({
            orderStatus: "delivered"
        }),

        Order.countDocuments({
            orderStatus: "cancelled"
        })
    ]);

    const revenueResult = await Order.aggregate([
        {
            $match: {
                orderStatus: {
                    $in: [
                        "confirmed",
                        "packed",
                        "shipped",
                        "delivered"
                    ]
                },
                paymentStatus: "paid"
            }
        },
        {
            $group: {
                _id: null,
                totalRevenue: {
                    $sum: "$totalAmount"
                }
            }
        }
    ]);

    const totalRevenue =
        revenueResult.length > 0
            ? revenueResult[0].totalRevenue
            : 0;

    return {
        users: {
            total: totalUsers,
            customers: totalCustomers,
            vendors: totalVendors
        },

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

        revenue: {
            total: totalRevenue
        }
    };
};

const getSalesAnalytics = async (period = "7d") => {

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

    const matchCondition = {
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
        }
    };

    const salesByDay = await Order.aggregate([
        {
            $match: matchCondition
        },

        {
            $group: {
                _id: {
                    $dateToString: {
                        format: "%Y-%m-%d",
                        date: "$createdAt"
                    }
                },

                revenue: {
                    $sum: "$totalAmount"
                },

                orders: {
                    $sum: 1
                }
            }
        },

        {
            $sort: {
                _id: 1
            }
        }
    ]);

    const orderStatusDistribution = await Order.aggregate([
        {
            $match: {
                createdAt: {
                    $gte: startDate,
                    $lte: now
                }
            }
        },

        {
            $group: {
                _id: "$orderStatus",

                count: {
                    $sum: 1
                }
            }
        },

        {
            $sort: {
                count: -1
            }
        }
    ]);

    const topProducts = await Order.aggregate([
        {
            $match: matchCondition
        },

        {
            $unwind: "$items"
        },

        {
            $group: {
                _id: "$items.product",

                productName: {
                    $first: "$items.name"
                },

                quantitySold: {
                    $sum: "$items.quantity"
                },

                revenue: {
                    $sum: "$items.subtotal"
                }
            }
        },

        {
            $sort: {
                quantitySold: -1
            }
        },

        {
            $limit: 10
        }
    ]);

    const topVendors = await Order.aggregate([
        {
            $match: matchCondition
        },

        {
            $unwind: "$items"
        },

        {
            $group: {
                _id: "$items.vendor",

                revenue: {
                    $sum: "$items.subtotal"
                },

                productsSold: {
                    $sum: "$items.quantity"
                }
            }
        },

        {
            $sort: {
                revenue: -1
            }
        },

        {
            $limit: 10
        }
    ]);

    return {
        period,
        startDate,
        endDate: now,
        salesByDay,
        orderStatusDistribution,
        topProducts,
        topVendors
    };
};

const getAllUsers = async () => {

    return await User.find()
        .select("-password")
        .sort({
            createdAt: -1
        });
};


const blockUser = async (userId) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    if (user.role === "admin") {
        throw new Error(
            "Admin accounts cannot be blocked"
        );
    }

    user.isBlocked = true;

    await user.save();

    return user;
};


const unblockUser = async (userId) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    user.isBlocked = false;

    await user.save();

    return user;
};


const getAllVendors = async () => {

    return await Vendor.find()
        .populate(
            "owner",
            "name email phone role isBlocked"
        )
        .sort({
            createdAt: -1
        });
};

module.exports = {
    getDashboardStatistics,
    getSalesAnalytics,
    getAllUsers,
    blockUser,
    unblockUser,
    getAllVendors
};