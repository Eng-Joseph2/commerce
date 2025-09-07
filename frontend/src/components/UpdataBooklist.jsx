import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateBooklist = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // product ID from URL

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [existingImage, setExistingImage] = useState(""); // to show current image

  // Fetch product data when component mounts
  useEffect(() => {
    axios
      .get(`http://localhost:9000/product/readproduct/${id}`)
      .then((res) => {
        const product = res.data;
        setName(product.name);
        setQuantity(product.quantity);
        setPrice(product.price);
        setDescription(product.des);
        setExistingImage(product.image || "");
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("quantity", quantity);
    formData.append("price", price);
    formData.append("des", description);
    if (image) formData.append("img", image); // only update if new image is selected

    axios
      .put(`http://localhost:9000/product/updateproduct/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => {
        alert("Success: Product updated");
        navigate("/book");
      })
      .catch((err) => {
        console.error("Error updating product:", err);
        alert("Error: Could not update product");
      });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">Update Product</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
          required
        />

        {existingImage && (
          <div>
            <p className="text-sm mb-2">Current Image:</p>
            <img
              src={`http://localhost:9000/uploads/${existingImage}`}
              alt="Current Product"
              className="w-32 h-32 object-cover mb-2 border"
            />
          </div>
        )}

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default UpdateBooklist;
