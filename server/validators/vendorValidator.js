const { body } = require("express-validator");

exports.vendorValidation = [

    body("storeName")
        .notEmpty()
        .withMessage("Store name is required"),

    body("address")
        .notEmpty()
        .withMessage("Address is required"),

    body("city")
        .notEmpty()
        .withMessage("City is required"),

    body("state")
        .notEmpty()
        .withMessage("State is required"),

    body("pincode")
        .notEmpty()
        .withMessage("Pincode is required"),

    body("location.latitude")
        .isFloat()
        .withMessage("Valid latitude is required"),

    body("location.longitude")
        .isFloat()
        .withMessage("Valid longitude is required"),

    body("deliveryRadius")
        .optional()
        .isNumeric()
        .withMessage("Delivery radius must be a number")

];