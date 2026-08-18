const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const reviewController =
    require("../controllers/reviewController");

const {
    reviewValidation
} = require("../validators/reviewValidator");

// Customer - Create Review
router.post(
    "/",
    protect,
    authorize("customer"),
    reviewValidation,
    validate,
    reviewController.createReview
);

// Public - Product Reviews
router.get(
    "/product/:productId",
    reviewController.getProductReviews
);

module.exports = router;