const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

const addToWishlist = async (userId, productId) => {

    const product = await Product.findById(productId);

    if (!product) {
        throw new Error("Product not found");
    }

    let wishlist = await Wishlist.findOne({
        customer: userId
    });

    if (!wishlist) {

        wishlist = await Wishlist.create({
            customer: userId,
            products: [productId]
        });

    } else {

        const alreadyExists = wishlist.products.some(
            id => id.toString() === productId.toString()
        );

        if (alreadyExists) {
            throw new Error(
                "Product already exists in wishlist"
            );
        }

        wishlist.products.push(productId);

        await wishlist.save();
    }

    return await Wishlist.findById(wishlist._id)
        .populate("products");
};


const getWishlist = async (userId) => {

    const wishlist = await Wishlist.findOne({
        customer: userId
    }).populate("products");

    if (!wishlist) {
        return {
            customer: userId,
            products: []
        };
    }

    return wishlist;
};


const removeFromWishlist = async (
    userId,
    productId
) => {

    const wishlist = await Wishlist.findOne({
        customer: userId
    });

    if (!wishlist) {
        throw new Error("Wishlist not found");
    }

    const exists = wishlist.products.some(
        id => id.toString() === productId.toString()
    );

    if (!exists) {
        throw new Error(
            "Product is not in wishlist"
        );
    }

    wishlist.products =
        wishlist.products.filter(
            id => id.toString() !== productId.toString()
        );

    await wishlist.save();

    return await Wishlist.findById(wishlist._id)
        .populate("products");
};


module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist
};