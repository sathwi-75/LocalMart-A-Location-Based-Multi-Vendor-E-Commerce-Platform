const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const categoryController = require("../controllers/categoryController");

const {
    categoryValidation
} = require("../validators/categoryValidator");

// Public
router.get(
    "/",
    categoryController.getCategories
);

// Admin
router.post(
    "/",
    protect,
    authorize("admin"),
    categoryValidation,
    validate,
    categoryController.createCategory
);

module.exports = router;