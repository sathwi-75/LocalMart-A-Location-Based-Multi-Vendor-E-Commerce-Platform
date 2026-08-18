const express = require("express");

const router = express.Router();

const protect =
    require("../middleware/authMiddleware");

const notificationController =
    require("../controllers/notificationController");

// Get notifications
router.get(
    "/",
    protect,
    notificationController.getNotifications
);

// Unread count
router.get(
    "/unread-count",
    protect,
    notificationController.getUnreadCount
);

// Mark all as read
router.put(
    "/read-all",
    protect,
    notificationController.markAllAsRead
);

// Mark one as read
router.put(
    "/:id/read",
    protect,
    notificationController.markAsRead
);

module.exports = router;