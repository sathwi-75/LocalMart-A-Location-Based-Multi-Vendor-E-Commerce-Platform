const vendorAnalyticsService =
    require("../services/vendorAnalyticsService");

exports.getVendorDashboard = async (req, res) => {

    try {

        const dashboard =
            await vendorAnalyticsService.getVendorDashboard(
                req.user._id
            );

        res.json({
            success: true,
            data: dashboard
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


exports.getVendorSalesAnalytics = async (
    req,
    res
) => {

    try {

        const period =
            req.query.period || "7d";

        const analytics =
            await vendorAnalyticsService
                .getVendorSalesAnalytics(
                    req.user._id,
                    period
                );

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