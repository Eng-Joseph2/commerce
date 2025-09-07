const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRouter = require("./Routes/ProductRouter");

const app = express();
app.use(express.json());
app.use(cors());

// Serve images statically
app.use("/images", express.static("images"));

// Mount router
app.use("/product", productRouter);

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/Final_project_E_commerence")
  .then(() => console.log("Success connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(9000, () => console.log("Server is running on port 9000"));
