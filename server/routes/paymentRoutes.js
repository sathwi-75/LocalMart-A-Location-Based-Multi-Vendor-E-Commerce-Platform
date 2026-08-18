const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const paymentController = require("../controllers/paymentController");

// Customer - Cash on Delivery
router.post(
    "/cod",
    protect,
    authorize("customer"),
    paymentController.createCODPayment
);

router.post(
    "/razorpay/create",
    protect,
    authorize("customer"),
    paymentController.createRazorpayOrder
);

router.post(
    "/razorpay/verify",
    protect,
    authorize("customer"),
    paymentController.verifyRazorpayPayment
);

// Customer - Payment History
router.get(
    "/my-payments",
    protect,
    authorize("customer"),
    paymentController.getCustomerPayments
);

// Customer - Payment Details
router.get(
    "/:id",
    protect,
    authorize("customer"),
    paymentController.getPaymentById
);

router.post(
    "/:id/refund",
    protect,
    authorize("customer"),
    paymentController.refundPayment
);

module.exports = router;