const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const cartController = require("../controllers/cartController");

const {
    cartValidation
} = require("../validators/cartValidator");

// Customer Cart Routes

router.post(
    "/",
    protect,
    authorize("customer"),
    cartValidation,
    validate,
    cartController.addToCart
);

router.get(
    "/",
    protect,
    authorize("customer"),
    cartController.getCart
);

router.put(
    "/:productId",
    protect,
    authorize("customer"),
    cartController.updateCartItem
);

router.delete(
    "/:productId",
    protect,
    authorize("customer"),
    cartController.removeCartItem
);

router.delete(
    "/",
    protect,
    authorize("customer"),
    cartController.clearCart
);

module.exports = router;