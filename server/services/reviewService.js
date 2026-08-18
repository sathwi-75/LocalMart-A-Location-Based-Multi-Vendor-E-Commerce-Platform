const Review = require("../models/Review");
const Order = require("../models/Order");
const Product = require("../models/Product");

const createReview = async (
    userId,
    productId,
    orderId,
    rating,
    comment
) => {

    const order = await Order.findOne({
        _id: orderId,
        customer: userId
    });

    if (!order) {
        throw new Error("Order not found");
    }

    if (order.orderStatus !== "delivered") {
        throw new Error(
            "You can review a product only after delivery"
        );
    }

    const purchasedItem = order.items.find(
        item =>
            item.product.toString() === productId.toString()
    );

    if (!purchasedItem) {
        throw new Error(
            "You can review only products purchased in this order"
        );
    }

    const existingReview = await Review.findOne({
        product: productId,
        customer: userId,
        order: orderId
    });

    if (existingReview) {
        throw new Error(
            "You have already reviewed this product"
        );
    }

    const review = await Review.create({
        product: productId,
        customer: userId,
        order: orderId,
        rating,
        comment
    });

    await updateProductRating(productId);

    return review.populate(
        "customer",
        "name profileImage"
    );
};


const updateProductRating = async (productId) => {

    const result = await Review.aggregate([
        {
            $match: {
                product: productId,
                isApproved: true
            }
        },
        {
            $group: {
                _id: "$product",

                averageRating: {
                    $avg: "$rating"
                },

                totalReviews: {
                    $sum: 1
                }
            }
        }
    ]);

    if (result.length === 0) {

        await Product.findByIdAndUpdate(
            productId,
            {
                rating: 0,
                reviewCount: 0
            }
        );

        return;
    }

    await Product.findByIdAndUpdate(
        productId,
        {
            rating: Number(
                result[0].averageRating.toFixed(1)
            ),
            reviewCount: result[0].totalReviews
        }
    );
};


const getProductReviews = async (productId) => {

    return await Review.find({
        product: productId,
        isApproved: true
    })
        .populate(
            "customer",
            "name profileImage"
        )
        .sort({
            createdAt: -1
        });
};


module.exports = {
    createReview,
    getProductReviews
};