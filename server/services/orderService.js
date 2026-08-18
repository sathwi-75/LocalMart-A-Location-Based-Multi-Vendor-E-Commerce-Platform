// const Order = require("../models/Order");
// const Cart = require("../models/Cart");
// const Product = require("../models/Product");
// const Vendor = require("../models/Vendor");


// const placeOrder = async (
//     userId,
//     shippingAddress,
//     paymentMethod = "COD"
// ) => {

//     // Get customer cart
//     const cart = await Cart.findOne({ user: userId })
//         .populate("items.product");

//     if (!cart || cart.items.length === 0) {
//         throw new Error("Cart is empty");
//     }

//     const orderItems = [];

//     // Validate stock and prepare order items
//     for (const item of cart.items) {

//         const product = await Product.findById(item.product._id);

//         if (!product) {
//             throw new Error(`Product not found: ${item.product._id}`);
//         }

//         if (product.stock < item.quantity) {
//             throw new Error(
//                 `${product.name} has only ${product.stock} items available`
//             );
//         }

//         // Reduce stock
//         product.stock -= item.quantity;
//         await product.save();

//         orderItems.push({
//             product: product._id,
//             vendor: product.vendor,
//             quantity: item.quantity,
//             price: product.price
//         });

//     }

//     const order = await Order.create({
//         customer: userId,
//         items: orderItems,
//         totalAmount: cart.totalAmount,
//         shippingAddress,
//         paymentMethod,
//         paymentStatus:
//             paymentMethod === "COD" ? "Pending" : "Pending"
//     });

//     // Clear cart
//     cart.items = [];
//     cart.totalAmount = 0;
//     await cart.save();

//     return await Order.findById(order._id)
//         .populate("customer", "name email")
//         .populate("items.product")
//         .populate("items.vendor");
// };

// const getCustomerOrders = async (userId) => {

//     return await Order.find({
//         customer: userId
//     })
//         .populate("items.product")
//         .populate("items.vendor")
//         .sort({ createdAt: -1 });

// };

// const getOrderById = async (orderId, userId) => {

//     const order = await Order.findOne({
//         _id: orderId,
//         customer: userId
//     })
//         .populate("items.product")
//         .populate("items.vendor");

//     if (!order) {
//         throw new Error("Order not found");
//     }

//     return order;
// };


// const cancelOrder = async (orderId, userId) => {

//     const order = await Order.findOne({
//         _id: orderId,
//         customer: userId
//     });

//     if (!order) {
//         throw new Error("Order not found");
//     }

//     if (
//     ![
//         "Pending",
//         "Confirmed"
//     ].includes(order.status)
// ) {

//     throw new Error(
//         "Order cannot be cancelled after processing"
//     );

// }

//     // Restore stock
//     for (const item of order.items) {

//         const product = await Product.findById(item.product);

//         if (product) {
//             product.stock += item.quantity;
//             await product.save();
//         }

//     }

//     order.status = "Cancelled";
//     order.cancelledAt = new Date();

//     await order.save();

//     return order;
// };

// const getVendorOrders = async (vendorId) => {

//     const orders = await Order.find({
//         "items.vendor": vendorId
//     })
//         .populate("customer", "name email")
//         .populate("items.product", "name price")
//         .sort({ createdAt: -1 });

//     return orders;
// };

// const updateOrderStatus = async (
//     orderId,
//     status,
//     vendorId,
//     role
// ) => {

//     const order = await Order.findById(orderId);

//     if (!order) {
//         throw new Error("Order not found");
//     }


//     // Vendor permission check
//     if (role === "vendor") {

//         const vendorOwnsProduct = order.items.some(
//             item => item.vendor.toString() === vendorId.toString()
//         );


//         if (!vendorOwnsProduct) {
//             throw new Error(
//                 "You are not authorized to update this order"
//             );
//         }

//     }


//     const allowedFlow = {

//         Pending: [
//             "Confirmed",
//             "Cancelled"
//         ],

//         Confirmed: [
//             "Packed",
//             "Cancelled"
//         ],

//         Packed: [
//             "Out for Delivery"
//         ],

//         "Out for Delivery": [
//             "Delivered"
//         ],

//         Delivered: [],

//         Cancelled: []

//     };


//     if (!allowedFlow[order.status].includes(status)) {

//         throw new Error(
//             `Cannot move order from ${order.status} to ${status}`
//         );

//     }


//     order.status = status;


//     if (status === "Delivered") {

//         order.deliveredAt = new Date();

//         order.paymentStatus = "Paid";

//     }


//     if (status === "Cancelled") {

//         order.cancelledAt = new Date();

//     }


//     await order.save();


//     return order;
// };

// const getAllOrders = async (
//     page = 1,
//     limit = 10,
//     status
// ) => {

//     const query = {};

//     if (status) {
//         query.status = status;
//     }

//     const skip = (page - 1) * limit;

//     const orders = await Order.find(query)
//         .populate("customer", "name email")
//         .populate("items.product", "name")
//         .populate("items.vendor", "storeName")
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(limit);

//     const total = await Order.countDocuments(query);

//     return {
//         orders,
//         pagination: {
//             page: Number(page),
//             limit: Number(limit),
//             totalRecords: total,
//             totalPages: Math.ceil(total / limit)
//         }
//     };
// };

// const getOrderStatistics = async () => {

//     const totalOrders = await Order.countDocuments();

//     const pendingOrders = await Order.countDocuments({
//         status: "Pending"
//     });

//     const deliveredOrders = await Order.countDocuments({
//         status: "Delivered"
//     });

//     const cancelledOrders = await Order.countDocuments({
//         status: "Cancelled"
//     });

//     const revenue = await Order.aggregate([
//         {
//             $match: {
//                 status: "Delivered"
//             }
//         },
//         {
//             $group: {
//                 _id: null,
//                 totalRevenue: {
//                     $sum: "$totalAmount"
//                 }
//             }
//         }
//     ]);

//     return {
//         totalOrders,
//         pendingOrders,
//         deliveredOrders,
//         cancelledOrders,
//         totalRevenue: revenue[0]?.totalRevenue || 0
//     };
// };

// const trackOrder = async(orderId,userId)=>{

//     const order = await Order.findOne({
//         _id: orderId,
//         customer: userId
//     })
//     .select(
//         "status createdAt deliveredAt cancelledAt"
//     );


//     if(!order){
//         throw new Error("Order not found");
//     }


//     return order;

// };



// module.exports = {
//     placeOrder,
//     getCustomerOrders,
//     getOrderById,
//     cancelOrder,
//     getVendorOrders,
//     updateOrderStatus,
//     getAllOrders,
//     getOrderStatistics,
//     trackOrder
// };






const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Vendor = require("../models/Vendor");


// ======================================================
// PLACE ORDER
// ======================================================

const placeOrder = async (
    userId,
    shippingAddress,
    paymentMethod = "COD"
) => {

    // Get customer cart
    const cart = await Cart.findOne({
        user: userId
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
        throw new Error("Cart is empty");
    }

    const orderItems = [];
    let totalAmount = 0;


    // ==================================================
    // STEP 1: VALIDATE PRODUCTS, STOCK AND VENDORS
    // ==================================================

    for (const item of cart.items) {

        const product = item.product;

        if (!product) {
            throw new Error("Product not found");
        }

        // Check stock
        if (product.stock < item.quantity) {
            throw new Error(
                `Insufficient stock for ${product.name}. Only ${product.stock} items available`
            );
        }

        // Check vendor
        const vendor = await Vendor.findById(product.vendor);

        if (!vendor) {
            throw new Error(
                `Vendor not found for ${product.name}`
            );
        }

        // Calculate subtotal
        const subtotal =
            product.price * item.quantity;

        // Prepare order item
        orderItems.push({
            product: product._id,
            vendor: vendor._id,
            name: product.name,
            price: product.price,
            quantity: item.quantity,
            subtotal
        });

        totalAmount += subtotal;
    }


    // ==================================================
    // STEP 2: CREATE ORDER
    // ==================================================

    const order = await Order.create({

        customer: userId,

        items: orderItems,

        totalAmount,

        shippingAddress,

        paymentMethod,

        paymentStatus: "Pending"

    });


    // ==================================================
    // STEP 3: REDUCE STOCK
    // ==================================================

    for (const item of cart.items) {

        await Product.findByIdAndUpdate(
            item.product._id,
            {
                $inc: {
                    stock: -item.quantity
                }
            }
        );

    }


    // ==================================================
    // STEP 4: CLEAR CART
    // ==================================================

    cart.items = [];

    cart.totalAmount = 0;

    await cart.save();


    // ==================================================
    // STEP 5: RETURN POPULATED ORDER
    // ==================================================

    return await Order.findById(order._id)
        .populate(
            "customer",
            "name email phone"
        )
        .populate(
            "items.product",
            "name price"
        )
        .populate(
            "items.vendor",
            "storeName"
        );
};



// ======================================================
// GET CUSTOMER ORDERS
// ======================================================

const getCustomerOrders = async (userId) => {

    const orders = await Order.find({
        customer: userId
    })
        .populate("items.product", "name price")
        .sort({ createdAt: -1 });

    return orders;
};



// ======================================================
// GET ORDER BY ID
// ======================================================

const getOrderById = async (
    orderId,
    userId
) => {

    const order = await Order.findOne({
        _id: orderId,
        customer: userId
    })
              .populate("customer", "name email phone")
        .populate("items.product", "name price")
        .populate("items.vendor", "storeName");

    if (!order) {
        throw new Error("Order not found");
    }

    return order;
};



// ======================================================
// CANCEL ORDER
// ======================================================

const cancelOrder = async (
    orderId,
    userId
) => {

    const order = await Order.findOne({
        _id: orderId,
        customer: userId
    });

    if (!order) {
        throw new Error("Order not found");
    }


    // Only Pending and Confirmed orders
    // can be cancelled

    if (
        ![
            "Pending",
            "Confirmed"
        ].includes(order.status)
    ) {

        throw new Error(
            "Order cannot be cancelled after processing"
        );

    }


    // Restore stock

    for (const item of order.items) {

        const product = await Product.findById(
            item.product
        );

        if (product) {

            product.stock += item.quantity;

            await product.save();

        }

    }


    order.status = "Cancelled";

    order.cancelledAt = new Date();

    await order.save();


    return order;
};



// ======================================================
// GET VENDOR ORDERS
// ======================================================

const getVendorOrders = async (
    vendorId
) => {

    const orders = await Order.find({
        "items.vendor": vendorId
    })
        .populate(
            "customer",
            "name email"
        )
        .populate(
            "items.product",
            "name price"
        )
        .sort({
            createdAt: -1
        });

    return orders;
};



// ======================================================
// UPDATE ORDER STATUS
// ======================================================

const updateOrderStatus = async (
    orderId,
    status,
    vendorId,
    role
) => {

    const order = await Order.findById(
        orderId
    );

    if (!order) {
        throw new Error("Order not found");
    }


    // ==============================================
    // VENDOR PERMISSION CHECK
    // ==============================================

    if (role === "vendor") {

        const vendorOwnsProduct =
            order.items.some(
                item =>
                    item.vendor.toString() ===
                    vendorId.toString()
            );

        if (!vendorOwnsProduct) {

            throw new Error(
                "You are not authorized to update this order"
            );

        }

    }


    // ==============================================
    // ALLOWED ORDER STATUS FLOW
    // ==============================================

    const allowedFlow = {

        Pending: [
            "Confirmed",
            "Cancelled"
        ],

        Confirmed: [
            "Packed",
            "Cancelled"
        ],

        Packed: [
            "Out for Delivery"
        ],

        "Out for Delivery": [
            "Delivered"
        ],

        Delivered: [],

        Cancelled: []

    };


    if (
        !allowedFlow[order.status] ||
        !allowedFlow[order.status].includes(status)
    ) {

        throw new Error(
            `Cannot move order from ${order.status} to ${status}`
        );

    }


    // Update status

    order.status = status;


    // ==============================================
    // DELIVERED
    // ==============================================

    if (status === "Delivered") {

        order.deliveredAt = new Date();

        order.paymentStatus = "Paid";

    }


    // ==============================================
    // CANCELLED
    // ==============================================

    if (status === "Cancelled") {

        order.cancelledAt = new Date();

    }


    await order.save();

    return order;
};



// ======================================================
// GET ALL ORDERS - ADMIN
// ======================================================

const getAllOrders = async (
    page = 1,
    limit = 10,
    status
) => {

    const query = {};


    if (status) {

        query.status = status;

    }


    const skip =
        (page - 1) * limit;


    const orders = await Order.find(query)

        .populate(
            "customer",
            "name email"
        )

        .populate(
            "items.product",
            "name"
        )

        .populate(
            "items.vendor",
            "storeName"
        )

        .sort({
            createdAt: -1
        })

        .skip(skip)

        .limit(limit);


    const total =
        await Order.countDocuments(query);


    return {

        orders,

        pagination: {

            page: Number(page),

            limit: Number(limit),

            totalRecords: total,

            totalPages:
                Math.ceil(
                    total / limit
                )

        }

    };

};



// ======================================================
// ORDER STATISTICS - ADMIN
// ======================================================

const getOrderStatistics = async () => {

    const totalOrders =
        await Order.countDocuments();


    const pendingOrders =
        await Order.countDocuments({
            status: "Pending"
        });


    const deliveredOrders =
        await Order.countDocuments({
            status: "Delivered"
        });


    const cancelledOrders =
        await Order.countDocuments({
            status: "Cancelled"
        });


    const revenue =
        await Order.aggregate([

            {
                $match: {
                    status: "Delivered"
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


    return {

        totalOrders,

        pendingOrders,

        deliveredOrders,

        cancelledOrders,

        totalRevenue:
            revenue[0]?.totalRevenue || 0

    };

};



// ======================================================
// TRACK ORDER
// ======================================================

const trackOrder = async (
    orderId,
    userId
) => {

    const order = await Order.findOne({

        _id: orderId,

        customer: userId

    })
        .select(
            "status createdAt deliveredAt cancelledAt"
        );


    if (!order) {

        throw new Error(
            "Order not found"
        );

    }


    return order;

};



// ======================================================
// EXPORT
// ======================================================

module.exports = {

    placeOrder,

    getCustomerOrders,

    getOrderById,

    cancelOrder,

    getVendorOrders,

    updateOrderStatus,

    getAllOrders,

    getOrderStatistics,

    trackOrder

};