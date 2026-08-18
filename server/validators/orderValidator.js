const { body } = require("express-validator");

exports.placeOrderValidation = [
    body("shippingAddress")
        .trim()
        .notEmpty()
        .withMessage("Shipping address is required"),

    body("paymentMethod")
        .optional()
        .isIn(["COD", "Razorpay"])
        .withMessage("Invalid payment method")
];

exports.updateOrderStatusValidation = [

    body("status")
        .isIn([
            "Pending",
            "Confirmed",
            "Packed",
            "Out for Delivery",
            "Delivered",
            "Cancelled"
        ])
        .withMessage("Invalid order status")

];


exports.orderValidation = [

    body("shippingAddress.name")
        .notEmpty()
        .withMessage("Name is required"),

    body("shippingAddress.phone")
        .notEmpty()
        .withMessage("Phone number is required"),

    body("shippingAddress.address")
        .notEmpty()
        .withMessage("Address is required"),

    body("shippingAddress.city")
        .notEmpty()
        .withMessage("City is required"),

    body("shippingAddress.state")
        .notEmpty()
        .withMessage("State is required"),

    body("shippingAddress.pincode")
        .notEmpty()
        .withMessage("Pincode is required"),

    body("paymentMethod")
        .optional()
         .isIn(["cod", "razorpay"])
        .withMessage("Invalid payment method")
];