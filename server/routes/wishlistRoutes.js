const express = require("express");

const router = express.Router();

const protect =
    require("../middleware/authMiddleware");

const authorize =
    require("../middleware/roleMiddleware");

const wishlistController =
    require("../controllers/wishlistController");

// Add product
router.post(
    "/",
    protect,
    authorize("customer"),
    wishlistController.addToWishlist
);

// Get wishlist
router.get(
    "/",
    protect,
    authorize("customer"),
    wishlistController.getWishlist
);

// Remove product
router.delete(
    "/:productId",
    protect,
    authorize("customer"),
    wishlistController.removeFromWishlist
);

module.exports = router;