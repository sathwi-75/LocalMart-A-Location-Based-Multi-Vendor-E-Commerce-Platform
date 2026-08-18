const { body } = require("express-validator");

exports.registerValidation = [
    body("name")
        .trim()
        .isLength({ min: 3 })
        .withMessage("Name must be at least 3 characters"),

    body("email")
        .isEmail()
        .withMessage("Invalid email"),

    body("phone")
        .isLength({ min: 10, max: 10 })
        .withMessage("Phone number must contain 10 digits"),

    body("password")
        .isStrongPassword()
        .withMessage(
            "Password must contain uppercase, lowercase, number and special character"
        ),

   body("role")
    .isIn(["customer", "vendor", "admin"])
    .withMessage("Invalid role")
];

exports.loginValidation = [

    body("email")
        .isEmail()
        .withMessage("Invalid Email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")

];