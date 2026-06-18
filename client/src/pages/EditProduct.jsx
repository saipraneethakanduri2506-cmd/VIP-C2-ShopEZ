import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./EditProduct.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mainImg: "",
    category: "",
    brand: "",
    price: "",
    stock: "",
    discount: "",
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setFormData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await API.put(`/products/${id}`, formData);
      alert("Product updated successfully");
      navigate("/admin/products");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="edit-product-page">
      <h1>Edit Product</h1>

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <input
        name="mainImg"
        value={formData.mainImg}
        onChange={handleChange}
        placeholder="Image URL"
      />

      <input
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Category"
      />

      <input
        name="brand"
        value={formData.brand}
        onChange={handleChange}
        placeholder="Brand"
      />

      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <input
        type="number"
        name="stock"
        value={formData.stock}
        onChange={handleChange}
        placeholder="Stock"
      />

      <input
        type="number"
        name="discount"
        value={formData.discount}
        onChange={handleChange}
        placeholder="Discount"
      />

      <button onClick={handleUpdate}>Update Product</button>
    </div>
  );
}

export default EditProduct;