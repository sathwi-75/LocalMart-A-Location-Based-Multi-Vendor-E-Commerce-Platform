const express = require("express");

const router = express.Router();

const vendorController = require("../controllers/vendorController");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const {vendorValidation} = require("../validators/vendorValidator");
const vendorAnalyticsController =require("../controllers/vendorAnalyticsController");

// =============================
// Vendor Routes
// =============================

// Register Vendor Store
router.post(
    "/register",
    protect,
    authorize("vendor"),
    vendorValidation,
    validate,
    vendorController.registerVendor
);

// =============================
// Admin Routes
// =============================

// Get All Vendors
router.get(
    "/",
    protect,
    authorize("admin"),
    vendorController.getAllVendors
);

// Vendor Dashboard
router.get(
    "/dashboard",
    protect,
    authorize("vendor"),
    vendorAnalyticsController.getVendorDashboard
);

router.get(
    "/analytics",
    protect,
    authorize("vendor"),
    vendorAnalyticsController.getVendorSalesAnalytics
);

// Approve Vendor
router.put(
    "/approve/:id",
    protect,
    authorize("admin"),
    vendorController.approveVendor
);

// Reject Vendor
router.put(
    "/reject/:id",
    protect,
    authorize("admin"),
    vendorController.rejectVendor
);



module.exports = router;