const express = require("express");
const productController = require("../controller/ProductController");
const uploadImage = require("../middleware/uploadimahe");

const router = express.Router();

// CREATE
router.post(
  "/createproduct",
  uploadImage.single("img"),
  productController.createProduct
);

// READ ALL
router.get("/readproduct", productController.readproduct);

// READ SINGLE
router.get("/readproduct/:id", productController.readSingleProduct);

// UPDATE
router.put(
  "/updateproduct/:id",
  uploadImage.single("img"),
  productController.updateProduct
);

// DELETE
router.delete("/deleteproduct/:id", productController.deleteProduct);

module.exports = router;
