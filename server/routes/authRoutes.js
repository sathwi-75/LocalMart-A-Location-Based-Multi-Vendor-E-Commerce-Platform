const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const {
    registerValidation,
    loginValidation
} = require("../validators/authValidator");

const validate = require("../middleware/validateMiddleware");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
// Register
router.post(
    "/register",
    registerValidation,
    validate,
    authController.register
);

// Login
router.post(
    "/login",
    loginValidation,
    validate,
    authController.login
);

// Get Logged-in User Profile
router.get(
    "/profile",
    protect,
    authController.profile
);

router.get(
    "/customer",
    protect,
    authorize("customer"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Customer",
            user: req.user
        });
    }
);

// Vendor Route
router.get(
    "/vendor",
    protect,
    authorize("vendor"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Vendor",
            user: req.user
        });
    }
);

// Admin Route
router.get(
    "/admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Admin",
            user: req.user
        });
    }
);



module.exports = router;