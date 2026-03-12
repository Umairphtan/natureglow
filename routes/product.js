const express = require("express");
const router = express.Router();

const upload = require("../middleware/multer");

const {

createProduct,
getProducts,
getCategoryProducts,
getSingleProduct

} = require("../controler/product");


// create product with 2 images
router.post(
"/create",
upload.array("images",2),
createProduct
);


// all products
router.get("/",getProducts);


// category wise
router.get("/category/:category",getCategoryProducts);


// single product
router.get("/:id",getSingleProduct);


module.exports = router;