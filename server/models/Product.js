const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
    vendor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Vendor",
        required:true
    },

    name:{
        type:String,
        required:true,
        trim:true
    },

    description:{
        type:String,
        default:""
    },

  category:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Category",
    required:true
},

    price:{
        type:Number,
        required:true
    },

    stock:{
        type:Number,
        default:0
    },

    image:{
        type:String,
        default:""
    },

    isAvailable:{
        type:Boolean,
        default:true
    },

    rating:{
        type: Number,
    default: 0,
    min: 0,
    max: 5
    },

    totalReviews:{
        type:Number,
        default:0
    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Product",productSchema);