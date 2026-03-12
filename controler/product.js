const Product = require("../models/product");


// ================= CREATE PRODUCT =================

exports.createProduct = async(req,res)=>{

try{

const { title,description,category,price,discountPrice,stock } = req.body;

const images = req.files.map(file => file.filename);

const product = await Product.create({

title,
description,
category,
price,
discountPrice,
stock,
images

});

res.status(201).json({
success:true,
product
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};



// ================= GET ALL PRODUCTS =================

exports.getProducts = async(req,res)=>{

try{

const products = await Product.find().sort({createdAt:-1});

res.json({
success:true,
products
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};



// ================= CATEGORY PRODUCTS =================

exports.getCategoryProducts = async(req,res)=>{

try{

const products = await Product.find({
category:req.params.category
});

res.json({
success:true,
products
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};



// ================= SINGLE PRODUCT =================

exports.getSingleProduct = async(req,res)=>{

try{

const product = await Product.findById(req.params.id);

res.json({
success:true,
product
});

}catch(error){

res.status(500).json({
success:false,
message:error.message
});

}

};