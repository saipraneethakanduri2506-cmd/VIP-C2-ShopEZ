import { useState } from "react";
import API from "../services/api";
import "./AddProduct.css";
function AddProduct() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    sizes: "",
    category: "",
    brand: "",
    price: "",
    discount: "",
    stock: "",
    isPremiumEligible: false,
     mainImgFile: null,
  carouselFiles: [],
  });
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };
const handleSubmit = async () => {
  try {
    const data = new FormData();

    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("category", formData.category.toLowerCase().trim());
    data.append("brand", formData.brand);
    data.append("price", formData.price);
    data.append("discount", formData.discount);
    data.append("stock", formData.stock);
    data.append(
      "isPremiumEligible",
      formData.isPremiumEligible
    );

    data.append(
      "sizes",
      JSON.stringify(
        formData.sizes
          .split(",")
          .map((s) => s.trim())
      )
    );

    // Main Image
    if (formData.mainImgFile) {
      data.append(
        "mainImg",
        formData.mainImgFile
      );
    }

    // Carousel Images
    formData.carouselFiles.forEach((img) => {
      data.append("carousel", img);
    });

    await API.post("/products", data, {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    });

    alert("Product Added Successfully");

    setFormData({
      title: "",
      description: "",
      category: "",
      brand: "",
      price: "",
      discount: "",
      stock: "",
      sizes: "",
      isPremiumEligible: false,
      mainImgFile: null,
      carouselFiles: [],
    });

  } catch (error) {
    console.log(error);
    alert("Failed to add product");
  }
};
  return (
    <div className="add-product-page">
      <h1>Add New Product</h1>
      <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />
<div className="file-group">
  <label>Main Product Image</label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) =>
      setFormData({
        ...formData,
        mainImgFile: e.target.files[0],
      })
    }
  />
</div>
{formData.mainImgFile && (
  <img
    src={URL.createObjectURL(
      formData.mainImgFile
    )}
    alt=""
    className="preview-main"
  />
)}
<div className="file-group">
  <label>Carousel Images</label>

  <input
    type="file"
    multiple
    accept="image/*"
    onChange={(e) =>
      setFormData({
        ...formData,
        carouselFiles: Array.from(
          e.target.files
        ),
      })
    }
  />
</div>
<div className="preview-grid">
  {formData.carouselFiles.map(
    (img, index) => (
      <img
        key={index}
        src={URL.createObjectURL(img)}
        alt=""
        className="preview-image"
      />
    )
  )}
</div>
      <input
        name="sizes"
        placeholder="Sizes (comma separated)"
        value={formData.sizes}
        onChange={handleChange}
      />

      <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />

      <input name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} />

      <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} />

      <input type="number" name="discount" placeholder="Discount %" value={formData.discount} onChange={handleChange} />

      <input type="number" name="stock" placeholder="Stock" value={formData.stock} onChange={handleChange} />

      <label>
        <input
          type="checkbox"
          name="isPremiumEligible"
          checked={formData.isPremiumEligible}
          onChange={handleChange}
        />
        Premium Eligible
      </label>

      <button onClick={handleSubmit}>Save Product</button>
    </div>
  );
}

export default AddProduct;