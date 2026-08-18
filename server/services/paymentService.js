const Payment = require("../models/Payment");
const Order = require("../models/Order");
const razorpay = require("../config/razorpay");
const crypto = require("crypto");

const createCODPayment = async (userId, orderId) => {


    const order = await Order.findOne({
        _id: orderId,
        customer: userId
    });

    if (!order) {
        throw new Error("Order not found");
    }

    if (order.paymentMethod !== "cod") {
        throw new Error(
            "This order is not configured for Cash on Delivery"
        );
    }

    const existingPayment = await Payment.findOne({
        order: order._id
    });

    if (existingPayment) {
        throw new Error("Payment already exists for this order");
    }

    const payment = await Payment.create({
        order: order._id,
        customer: userId,
        amount: order.totalAmount,
        method: "cod",
        status: "pending"
    });

    return payment;
};


const createRazorpayOrder = async (userId, orderId) => {

    const order = await Order.findOne({
        _id: orderId,
        customer: userId
    });

    if (!order) {
        throw new Error("Order not found");
    }

    if (order.paymentMethod !== "razorpay") {
        throw new Error(
            "This order is not configured for Razorpay"
        );
    }

    if (order.paymentStatus === "paid") {
        throw new Error("Order is already paid");
    }

    const razorpayOrder = await razorpay.orders.create({
        amount: Math.round(order.totalAmount * 100),
        currency: "INR",
        receipt: `LM_${order._id}`,
        notes: {
            localMartOrderId: order._id.toString(),
            customerId: userId.toString()
        }
    });

    await Payment.create({
        order: order._id,
        customer: userId,
        amount: order.totalAmount,
        method: "razorpay",
        status: "pending",
        razorpayOrderId: razorpayOrder.id
    });

    return {
        razorpayOrderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
        orderId: order._id
    };
};


const verifyRazorpayPayment = async (
    userId,
    orderId,
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature
) => {

    const order = await Order.findOne({
        _id: orderId,
        customer: userId
    });

    if (!order) {
        throw new Error("Order not found");
    }

    if (order.paymentStatus === "paid") {
        throw new Error("Order is already paid");
    }

    const payment = await Payment.findOne({
        order: order._id,
        razorpayOrderId
    });

    if (!payment) {
        throw new Error(
            "Payment transaction not found"
        );
    }

    if (payment.status === "paid") {
        throw new Error(
            "Payment has already been processed"
        );
    }

    const generatedSignature = crypto
        .createHmac(
            "sha256",
            process.env.RAZORPAY_KEY_SECRET
        )
        .update(
            `${razorpayOrderId}|${razorpayPaymentId}`
        )
        .digest("hex");

    if (generatedSignature !== razorpaySignature) {

        payment.status = "failed";
        await payment.save();

        throw new Error(
            "Invalid payment signature"
        );
    }

    const duplicatePayment = await Payment.findOne({
        razorpayPaymentId
    });

    if (duplicatePayment) {
        throw new Error(
            "Payment has already been processed"
        );
    }

    payment.status = "paid";
    payment.razorpayPaymentId = razorpayPaymentId;
    payment.transactionId = razorpayPaymentId;
    payment.paidAt = new Date();

    await payment.save();

    order.paymentStatus = "paid";

    if (order.orderStatus === "pending") {
        order.orderStatus = "confirmed";
    }

    await order.save();

    return payment;
};

const getCustomerPayments = async (userId) => {

    const payments = await Payment.find({
        customer: userId
    })
        .populate({
            path: "order",
            select: "totalAmount orderStatus paymentStatus createdAt"
        })
        .sort({ createdAt: -1 });

    return payments;
};


const getPaymentById = async (userId, paymentId) => {

    const payment = await Payment.findOne({
        _id: paymentId,
        customer: userId
    })
        .populate({
            path: "order",
            select: "totalAmount orderStatus paymentStatus createdAt"
        })
        .populate({
            path: "customer",
            select: "name email phone"
        });

    if (!payment) {
        throw new Error("Payment not found");
    }

    return payment;
};

const refundPayment = async (userId, paymentId) => {

    const payment = await Payment.findOne({
        _id: paymentId,
        customer: userId
    }).populate("order");

    if (!payment) {
        throw new Error("Payment not found");
    }

    if (payment.method !== "razorpay") {
        throw new Error(
            "COD payments cannot be refunded online"
        );
    }

    // Check refunded status first
    if (payment.status === "refunded") {
        throw new Error(
            "Payment has already been refunded"
        );
    }

    // Only successful payments can be refunded
    if (payment.status !== "paid") {
        throw new Error(
            "Only successful payments can be refunded"
        );
    }

    if (!payment.razorpayPaymentId) {
        throw new Error(
            "Razorpay payment ID not found"
        );
    }

    const refund = await razorpay.payments.refund(
        payment.razorpayPaymentId,
        {
            amount: Math.round(payment.amount * 100)
        }
    );

    payment.status = "refunded";

    await payment.save();

    return {
        payment,
        refund
    };
};



module.exports = {
    createCODPayment,
    createRazorpayOrder,
    verifyRazorpayPayment,
    getCustomerPayments,
    getPaymentById,
    refundPayment
};
 