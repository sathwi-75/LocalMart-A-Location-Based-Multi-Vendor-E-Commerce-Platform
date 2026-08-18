const Product = require("../models/Product");
const Vendor = require("../models/Vendor");

const createProduct = async(userId,data)=>{

    const vendor = await Vendor.findOne({
        owner:userId,
        status:"approved"
    });

    if(!vendor){
        throw new Error("Vendor not approved");
    }

    const product = await Product.create({
        vendor:vendor._id,
        ...data
    });

    return product;
};

const getVendorProducts = async(userId)=>{

    const vendor = await Vendor.findOne({
        owner:userId
    });

    return await Product.find({
        vendor:vendor._id
    });

};

const getAllProducts = async (query) => {

    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {
        isAvailable: true
    };

    if (query.category) {
        filter.category = query.category;
    }

    if (query.search) {
        filter.name = {
            $regex: query.search,
            $options: "i"
        };
    }

    if (query.minPrice || query.maxPrice) {

        filter.price = {};

        if (query.minPrice)
            filter.price.$gte = Number(query.minPrice);

        if (query.maxPrice)
            filter.price.$lte = Number(query.maxPrice);

    }

    let sort = {
        createdAt: -1
    };

    if (query.sort === "price")
        sort = {
            price: 1
        };

    if (query.sort === "-price")
        sort = {
            price: -1
        };

    if (query.sort === "rating")
        sort = {
            rating: -1
        };

    const products = await Product.find(filter)
        .populate("vendor", "storeName")
        .populate("category", "name")
        .sort(sort)
        .skip(skip)
        .limit(limit);

    const total = await Product.countDocuments(filter);

    return {
        products,
        total,
        page,
        pages: Math.ceil(total / limit)
    };

};

const updateProduct = async (userId, productId, data) => {

    const vendor = await Vendor.findOne({
        owner: userId
    });

    if (!vendor) {
        throw new Error("Vendor not found");
    }

    const product = await Product.findOneAndUpdate(
        {
            _id: productId,
            vendor: vendor._id
        },
        data,
        {
            new: true
        }
    );

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

const deleteProduct = async (userId, productId) => {

    const vendor = await Vendor.findOne({
        owner: userId
    });

    if (!vendor) {
        throw new Error("Vendor not found");
    }

    const product = await Product.findOneAndDelete({
        _id: productId,
        vendor: vendor._id
    });

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

const getProductById = async (id) => {

    return await Product.findById(id)
        .populate("vendor", "storeName");

};


module.exports={
    createProduct,
    getVendorProducts,
    getAllProducts,
    updateProduct,
    deleteProduct,
    getProductById
};

