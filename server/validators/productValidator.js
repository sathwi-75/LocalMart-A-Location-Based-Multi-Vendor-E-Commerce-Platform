const { body } = require("express-validator");

exports.productValidation = [

body("name")
.notEmpty()
.withMessage("Product name is required"),

body("category")
.notEmpty()
.withMessage("Category is required"),

body("price")
.isFloat({min:1})
.withMessage("Price must be greater than 0"),

body("stock")
.isInt({min:0})
.withMessage("Stock cannot be negative")

];