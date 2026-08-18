const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const adminController = require("../controllers/adminController");

// Dashboard
router.get(
    "/dashboard",
    protect,
    authorize("admin"),
    adminController.getDashboardStatistics
);

// Sales Analytics
router.get(
    "/analytics",
    protect,
    authorize("admin"),
    adminController.getSalesAnalytics
);


router.use(
    protect,
    authorize("admin")
);

// Users
router.get(
    "/users",
    adminController.getAllUsers
);

router.put(
    "/users/:id/block",
    adminController.blockUser
);

router.put(
    "/users/:id/unblock",
    adminController.unblockUser
);

// Vendors
router.get(
    "/vendors",
    adminController.getAllVendors
);



module.exports = router;