const wishlistService =
    require("../services/wishlistService");

exports.addToWishlist = async (req, res) => {

    try {

        const wishlist =
            await wishlistService.addToWishlist(
                req.user._id,
                req.body.productId
            );

        res.status(201).json({
            success: true,
            message: "Product added to wishlist",
            data: wishlist
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};


exports.getWishlist = async (req, res) => {

    try {

        const wishlist =
            await wishlistService.getWishlist(
                req.user._id
            );

        res.json({
            success: true,
            data: wishlist
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


exports.removeFromWishlist = async (req, res) => {

    try {

        const wishlist =
            await wishlistService.removeFromWishlist(
                req.user._id,
                req.params.productId
            );

        res.json({
            success: true,
            message: "Product removed from wishlist",
            data: wishlist
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};