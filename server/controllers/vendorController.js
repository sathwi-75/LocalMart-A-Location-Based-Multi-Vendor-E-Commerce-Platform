const vendorService = require("../services/vendorService");

exports.registerVendor = async (req, res) => {

    try {

        const vendor = await vendorService.createVendor(
            req.user._id,
            req.body
        );

        res.status(201).json({
            success: true,
            message: "Vendor registration submitted successfully",
            data: vendor
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

exports.getAllVendors = async (req, res) => {

    try {

        const vendors = await vendorService.getAllVendors();

        res.json({
            success: true,
            data: vendors
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.approveVendor = async (req, res) => {

    try {

        const vendor = await vendorService.approveVendor(req.params.id);

        res.json({
            success: true,
            message: "Vendor Approved",
            data: vendor
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

exports.rejectVendor = async (req, res) => {

    try {

        const vendor = await vendorService.rejectVendor(req.params.id);

        res.json({
            success: true,
            message: "Vendor Rejected",
            data: vendor
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};