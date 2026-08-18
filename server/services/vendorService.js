const Vendor = require("../models/Vendor");

const createVendor = async (userId, vendorData) => {
    const existingVendor = await Vendor.findOne({
        owner: userId
    });

    if (existingVendor) {
        throw new Error("Vendor profile already exists");
    }

    const vendor = await Vendor.create({
        owner: userId,
        ...vendorData
    });

    return vendor;
};

const getAllVendors = async () => {
    return await Vendor.find().populate("owner", "name email phone");
};

const approveVendor = async (vendorId) => {
    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
        throw new Error("Vendor not found");
    }

    vendor.status = "approved";

    await vendor.save();

    return vendor;
};

const rejectVendor = async (vendorId) => {
    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
        throw new Error("Vendor not found");
    }

    vendor.status = "rejected";

    await vendor.save();

    return vendor;
};

module.exports = {
    createVendor,
    getAllVendors,
    approveVendor,
    rejectVendor
};