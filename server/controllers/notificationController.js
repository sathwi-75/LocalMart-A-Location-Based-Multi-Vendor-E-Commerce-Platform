const notificationService =
    require("../services/notificationService");

exports.getNotifications = async (req, res) => {

    try {

        const notifications =
            await notificationService.getUserNotifications(
                req.user._id
            );

        res.json({
            success: true,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


exports.getUnreadCount = async (req, res) => {

    try {

        const count =
            await notificationService.getUnreadCount(
                req.user._id
            );

        res.json({
            success: true,
            data: {
                unreadCount: count
            }
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


exports.markAsRead = async (req, res) => {

    try {

        const notification =
            await notificationService.markAsRead(
                req.user._id,
                req.params.id
            );

        res.json({
            success: true,
            message: "Notification marked as read",
            data: notification
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }
};


exports.markAllAsRead = async (req, res) => {

    try {

        await notificationService.markAllAsRead(
            req.user._id
        );

        res.json({
            success: true,
            message: "All notifications marked as read"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};