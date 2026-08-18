const orderService = require("../services/orderService");

exports.placeOrder = async (req, res) => {

    try {

        const order = await orderService.placeOrder(
            req.user._id,
            req.body.shippingAddress,
            req.body.paymentMethod
        );

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data: order
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

exports.getCustomerOrders = async (req, res) => {

    try {

        const orders = await orderService.getCustomerOrders(req.user._id);

        res.json({
            success: true,
            data: orders
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

exports.getOrderById = async (req, res) => {

    try {

        const order = await orderService.getOrderById(
            req.params.id,
            req.user._id
        );

        res.json({
            success: true,
            data: order
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }

};


exports.cancelOrder = async (req, res) => {

    try {

        const order = await orderService.cancelOrder(
            req.params.id,
            req.user._id
        );

        res.json({
            success: true,
            message: "Order cancelled successfully",
            data: order
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};


exports.getVendorOrders = async (req, res) => {

    try {

        const orders = await orderService.getVendorOrders(req.user.vendor);

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.updateOrderStatus = async (req, res) => {

    try {

        const order = await orderService.updateOrderStatus(
            req.params.id,
            req.body.status,
            req.user.vendor,
            req.user.role
        );


        res.status(200).json({

            success: true,

            message:
                "Order status updated successfully",

            data: order

        });


    } catch (error) {


        res.status(400).json({

            success: false,

            message: error.message

        });


    }

};

exports.getAllOrders = async (req, res) => {

    try {

        const result = await orderService.getAllOrders(
            req.query.page,
            req.query.limit,
            req.query.status
        );

        res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getOrderStatistics = async (req, res) => {

    try {

        const stats = await orderService.getOrderStatistics();

        res.status(200).json({
            success: true,
            data: stats
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.trackOrder = async(req,res)=>{

    try{

        const order =
        await orderService.trackOrder(
            req.params.id,
            req.user._id
        );


        res.json({

            success:true,

            data:order

        });


    }catch(error){

        res.status(404).json({

            success:false,

            message:error.message

        });

    }

};



exports.createOrder = async (req, res) => {

    try {

        const order = await orderService.createOrder(
            req.user._id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Order placed successfully",
            data: order
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};