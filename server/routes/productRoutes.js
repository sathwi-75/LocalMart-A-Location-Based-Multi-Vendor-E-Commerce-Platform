const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const {
    productValidation
} = require("../validators/productValidator");

const productController = require("../controllers/productController");

// ======================================
// Public Routes
// ======================================

// Get All Products
router.get(
    "/",
    productController.getAllProducts
);

// Get Product By ID
router.get(
    "/:id",
    productController.getProductById
);

// ======================================
// Vendor Routes
// ======================================

// Add Product
router.post(
    "/",
    protect,
    authorize("vendor"),
    productValidation,
    validate,
    productController.createProduct
);

// Get Vendor Products
router.get(
    "/my-products",
    protect,
    authorize("vendor"),
    productController.getVendorProducts
);

// Update Product
router.put(
    "/:id",
    protect,
    authorize("vendor"),
    productController.updateProduct
);

// Delete Product
router.delete(
    "/:id",
    protect,
    authorize("vendor"),
    productController.deleteProduct
);

module.exports = router;