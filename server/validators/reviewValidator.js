const { body } = require("express-validator");

exports.reviewValidation = [

    body("productId")
        .notEmpty()
        .withMessage("Product ID is required"),

    body("orderId")
        .notEmpty()
        .withMessage("Order ID is required"),

    body("rating")
        .isInt({
            min: 1,
            max: 5
        })
        .withMessage(
            "Rating must be between 1 and 5"
        ),

    body("comment")
        .trim()
        .notEmpty()
        .withMessage("Review comment is required")
        .isLength({
            min: 3,
            max: 500
        })
        .withMessage(
            "Review must contain 3 to 500 characters"
        )
];