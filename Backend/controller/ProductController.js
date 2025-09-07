const productModel = require("../models/productModel");

// CREATE
const createProduct = async (req, res) => {
  try {
    const { name, price, des, quantity } = req.body;

    const newProduct = new productModel({
      name,
      price,
      des,
      quantity,
      image: req.file ? req.file.filename : null,
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// READ ALL
const readproduct = async (req, res) => {
  try {
    const products = await productModel.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// READ SINGLE
const readSingleProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// UPDATE
const updateProduct = async (req, res) => {
  try {
    const { name, price, des, quantity } = req.body;

    const updatedProduct = await productModel.findByIdAndUpdate(
      req.params.id,
      {
        name,
        price,
        des,
        quantity,
        ...(req.file && { image: req.file.filename }), // update image only if file is uploaded
      },
      { new: true } // return the updated document
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await productModel.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createProduct,
  readproduct,
  readSingleProduct,
  updateProduct,
  deleteProduct,
};
