const paymentService = require("../services/paymentService");

exports.createCODPayment = async (req, res) => {

    try {

        const payment = await paymentService.createCODPayment(
            req.user._id,
            req.body.orderId
        );

        res.status(201).json({
            success: true,
            message: "Cash on Delivery payment created",
            data: payment
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.createRazorpayOrder = async (req, res) => {

    try {

        const payment = await paymentService.createRazorpayOrder(
            req.user._id,
            req.body.orderId
        );

        res.status(201).json({
            success: true,
            message: "Razorpay order created",
            data: payment
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.verifyRazorpayPayment = async (req, res) => {

    try {

        const {
            orderId,
            razorpayOrderId,
            razorpayPaymentId,
            razorpaySignature
        } = req.body;

        if (
            !orderId ||
            !razorpayOrderId ||
            !razorpayPaymentId ||
            !razorpaySignature
        ) {
            return res.status(400).json({
                success: false,
                message: "All payment verification details are required"
            });
        }

        const payment =
            await paymentService.verifyRazorpayPayment(
                req.user._id,
                orderId,
                razorpayOrderId,
                razorpayPaymentId,
                razorpaySignature
            );

        res.json({
            success: true,
            message: "Payment verified successfully",
            data: payment
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};


exports.getCustomerPayments = async (req, res) => {

    try {

        const payments =
            await paymentService.getCustomerPayments(
                req.user._id
            );

        res.json({
            success: true,
            count: payments.length,
            data: payments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


exports.getPaymentById = async (req, res) => {

    try {

        const payment =
            await paymentService.getPaymentById(
                req.user._id,
                req.params.id
            );

        res.json({
            success: true,
            data: payment
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }
};

exports.refundPayment = async (req, res) => {

    try {

        const result = await paymentService.refundPayment(
            req.user._id,
            req.params.id
        );

        res.json({
            success: true,
            message: "Payment refunded successfully",
            data: result
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};