const cartService = require("../services/cartService");

exports.addToCart = async (req, res) => {
    try {

        const cart = await cartService.addToCart(
            req.user._id,
            req.body.productId,
            req.body.quantity
        );

        res.status(201).json({
            success: true,
            message: "Product added to cart",
            data: cart
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.getCart = async (req, res) => {
    try {

        const cart = await cartService.getCart(req.user._id);

        res.json({
            success: true,
            data: cart
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.updateCartItem = async (req, res) => {
    try {

        const cart = await cartService.updateCartItem(
            req.user._id,
            req.params.productId,
            req.body.quantity
        );

        res.json({
            success: true,
            message: "Cart updated",
            data: cart
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.removeCartItem = async (req, res) => {
    try {

        const cart = await cartService.removeCartItem(
            req.user._id,
            req.params.productId
        );

        res.json({
            success: true,
            message: "Item removed",
            data: cart
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

exports.clearCart = async (req, res) => {
    try {

        const cart = await cartService.clearCart(req.user._id);

        res.json({
            success: true,
            message: "Cart cleared",
            data: cart
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};