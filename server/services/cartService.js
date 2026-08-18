const Cart = require("../models/Cart");
const Product = require("../models/Product");

const calculateTotal = async (cart) => {

    let total = 0;

    for (const item of cart.items) {

        const product = await Product.findById(item.product);

        if (product) {
            total += product.price * item.quantity;
        }

    }

    cart.totalAmount = total;
};

const addToCart = async (userId, productId, quantity) => {

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
        cart = await Cart.create({
            user: userId,
            items: []
        });
    }

    const existingItem = cart.items.find(
        item => item.product.toString() === productId
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.items.push({
            product: productId,
            quantity
        });
    }

    await calculateTotal(cart);
    await cart.save();

    return cart.populate("items.product");
};

const getCart = async (userId) => {

    return await Cart.findOne({
        user: userId
    }).populate("items.product");

};

const updateCartItem = async (userId, productId, quantity) => {

    const cart = await Cart.findOne({ user: userId });

    if (!cart)
        throw new Error("Cart not found");

    const item = cart.items.find(
        item => item.product.toString() === productId
    );

    if (!item)
        throw new Error("Product not found in cart");

    item.quantity = quantity;

    await calculateTotal(cart);
    await cart.save();

    return cart.populate("items.product");
};

const removeCartItem = async (userId, productId) => {

    const cart = await Cart.findOne({ user: userId });

    if (!cart)
        throw new Error("Cart not found");

    cart.items = cart.items.filter(
        item => item.product.toString() !== productId
    );

    await calculateTotal(cart);
    await cart.save();

    return cart.populate("items.product");
};

const clearCart = async (userId) => {

    const cart = await Cart.findOne({ user: userId });

    if (!cart)
        throw new Error("Cart not found");

    cart.items = [];
    cart.totalAmount = 0;

    await cart.save();

    return cart;
};

module.exports = {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart
};