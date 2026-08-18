const Notification = require("../models/Notification");

const createNotification = async ({
    userId,
    title,
    message,
    type = "system",
    referenceId = null
}) => {

    return await Notification.create({
        user: userId,
        title,
        message,
        type,
        referenceId
    });
};


const getUserNotifications = async (userId) => {

    return await Notification.find({
        user: userId
    })
        .sort({
            createdAt: -1
        })
        .limit(50);
};


const getUnreadCount = async (userId) => {

    return await Notification.countDocuments({
        user: userId,
        isRead: false
    });
};


const markAsRead = async (
    userId,
    notificationId
) => {

    const notification =
        await Notification.findOneAndUpdate(
            {
                _id: notificationId,
                user: userId
            },
            {
                isRead: true
            },
            {
                new: true
            }
        );

    if (!notification) {
        throw new Error("Notification not found");
    }

    return notification;
};


const markAllAsRead = async (userId) => {

    await Notification.updateMany(
        {
            user: userId,
            isRead: false
        },
        {
            isRead: true
        }
    );

    return true;
};


module.exports = {
    createNotification,
    getUserNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead
};