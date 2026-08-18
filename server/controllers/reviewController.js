const reviewService = require("../services/reviewService");

exports.createReview = async (req, res) => {

    try {

        const {
            productId,
            orderId,
            rating,
            comment
        } = req.body;

        const review = await reviewService.createReview(
            req.user._id,
            productId,
            orderId,
            rating,
            comment
        );

        res.status(201).json({
            success: true,
            message: "Review submitted successfully",
            data: review
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};


exports.getProductReviews = async (req, res) => {

    try {

        const reviews =
            await reviewService.getProductReviews(
                req.params.productId
            );

        res.json({
            success: true,
            count: reviews.length,
            data: reviews
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};