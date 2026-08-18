const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const orderController = require("../controllers/orderController");

const {
    placeOrderValidation,
     updateOrderStatusValidation
} = require("../validators/orderValidator");

router.post(
    "/",
    protect,
    authorize("customer"),
    placeOrderValidation,
    validate,
    orderController.placeOrder,
     orderController.createOrder
);

router.get(
   "/my-orders",
    protect,
    authorize("customer"),
    orderController.getCustomerOrders
);

router.get(
    "/:id",
    protect,
    authorize("customer"),
    orderController.getOrderById
);

router.patch(
    "/:id/cancel",
    protect,
    authorize("customer"),
    orderController.cancelOrder
);

router.get(
    "/vendor",
    protect,
    authorize("vendor"),
    orderController.getVendorOrders
);

router.patch(
    "/:id/status",
    protect,
    authorize("vendor", "admin"),
    updateOrderStatusValidation,
    validate,
    orderController.updateOrderStatus
);

router.get(
    "/admin",
    protect,
    authorize("admin"),
    orderController.getAllOrders
);

router.get(
    "/admin/statistics",
    protect,
    authorize("admin"),
    orderController.getOrderStatistics
);

router.get(
    "/:id/track",
    protect,
    authorize("customer"),
    orderController.trackOrder
);

module.exports = router;