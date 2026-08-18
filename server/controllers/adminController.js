const adminService = require("../services/adminService");

exports.getDashboardStatistics = async (req, res) => {

    try {

        const statistics =
            await adminService.getDashboardStatistics();

        res.json({
            success: true,
            data: statistics
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

exports.getSalesAnalytics = async (req, res) => {

    try {

        const period = req.query.period || "7d";

        const analytics =
            await adminService.getSalesAnalytics(period);

        res.json({
            success: true,
            data: analytics
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.getAllUsers = async (req, res) => {

    try {

        const users =
            await adminService.getAllUsers();

        res.json({
            success: true,
            count: users.length,
            data: users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

exports.blockUser = async (req, res) => {

    try {

        const user =
            await adminService.blockUser(
                req.params.id
            );

        res.json({
            success: true,
            message: "User blocked successfully",
            data: user
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.unblockUser = async (req, res) => {

    try {

        const user =
            await adminService.unblockUser(
                req.params.id
            );

        res.json({
            success: true,
            message: "User unblocked successfully",
            data: user
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.getAllVendors = async (req, res) => {

    try {

        const vendors =
            await adminService.getAllVendors();

        res.json({
            success: true,
            count: vendors.length,
            data: vendors
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};