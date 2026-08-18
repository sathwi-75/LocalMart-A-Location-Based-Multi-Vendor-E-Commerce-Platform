const productService = require("../services/productService");

// Create Product
exports.createProduct = async (req, res) => {
    try {

        const product = await productService.createProduct(
            req.user._id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Product Added Successfully",
            data: product
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

// Get Vendor Products
exports.getVendorProducts = async (req, res) => {
    try {

        const products = await productService.getVendorProducts(req.user._id);

        res.json({
            success: true,
            data: products
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

// Get All Products
exports.getAllProducts = async (req, res) => {
    try {

        const products = await productService.getAllProducts();

        res.json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// Get Product By ID
exports.getProductById = async (req, res) => {
    try {

        const product = await productService.getProductById(req.params.id);

        res.json({
            success: true,
            data: product
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

// Update Product
exports.updateProduct = async (req, res) => {
    try {

        const product = await productService.updateProduct(
            req.user._id,
            req.params.id,
            req.body
        );

        res.json({
            success: true,
            message: "Product Updated Successfully",
            data: product
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
    try {

        await productService.deleteProduct(
            req.user._id,
            req.params.id
        );

        res.json({
            success: true,
            message: "Product Deleted Successfully"
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};


exports.getAllProducts = async (req, res) => {

    try {

        const result = await productService.getAllProducts(req.query);

        res.json({
            success: true,
            total: result.total,
            currentPage: result.page,
            totalPages: result.pages,
            data: result.products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};