const Category = require("../models/Category");

const createCategory = async(data)=>{

    const exists = await Category.findOne({
        name:data.name
    });

    if(exists){
        throw new Error("Category already exists");
    }

    return await Category.create(data);
};

const getCategories = async()=>{

    return await Category.find({
        isActive:true
    });

};

module.exports={
    createCategory,
    getCategories
};