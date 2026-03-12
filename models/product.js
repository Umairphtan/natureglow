const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

title:{
type:String,
required:true
},

description:{
type:String
},

category:{
type:String,
required:true
},

price:{
type:Number,
required:true
},

discountPrice:{
type:Number
},

stock:{
type:Number,
default:0
},

sold:{
type:Number,
default:0
},

images:[
{
type:String
}
]

},{
timestamps:true
});

module.exports = mongoose.model("Product",productSchema);