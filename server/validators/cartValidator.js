const { body } = require("express-validator");

exports.cartValidation = [

    body("productId")
        .notEmpty()
        .withMessage("Product ID is required"),

    body("quantity")
        .isInt({ min: 1 })
        .withMessage("Quantity must be at least 1")

];