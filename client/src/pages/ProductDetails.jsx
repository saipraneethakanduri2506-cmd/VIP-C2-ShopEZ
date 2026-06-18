import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "./ProductDetails.css";
function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  // ✅ NEW STATES (ONLY ADDITION)
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchProduct();
  }, []);
  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log("Error fetching product:", error);
    }
  };
  // 🛒 ADD TO CART (ONLY UX CHANGE)
  const handleAddToCart = async () => {
    if (!selectedSize) {
      setError("Please select a size");
      setSuccess("");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      await API.post(
        "/cart",
        {
          productId: product._id,
          size: selectedSize,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSuccess("Added to cart successfully!");
      setTimeout(() => setSuccess(""), 2000);
    } catch (error) {
      console.log("ERROR:", error);
      setError("Failed to add item");
    } finally {
      setLoading(false);
    }
  };
  if (!product) return <h2>Loading...</h2>;
  const discountedPrice =
    product.price - (product.price * product.discount) / 100;
  return (
    <>
      <Navbar />
      <div className="product-details">
        <div className="product-image-section">
          <img
            src={product.mainImg}
            alt={product.title}
            className="product-main-image"
          />
        </div>
        <div className="product-info-section">
          <h1>{product.title}</h1>
          <p>Brand: {product.brand}</p>
          <p>Category: {product.category}</p>
          <p>{product.description}</p>
          <h2>₹{discountedPrice}</h2>
          {product.discount > 0 && (
            <p>
              ₹{product.price} ({product.discount}% OFF)
            </p>
          )}
          <h3>Available Sizes</h3>
          <div className="sizes">
            {product.sizes.map((size) => (
              <button
                key={size}
                className={selectedSize === size ? "active-size" : ""}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
          <p>Selected Size: {selectedSize}</p>
          <p>Stock Available: {product.stock}</p>
          {/* ✅ ERROR MESSAGE */}
          {error && <p className="error-text">{error}</p>}
          {/* ✅ SUCCESS MESSAGE */}
          {success && <p className="success-text">{success}</p>}
          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
            disabled={loading}
          >
            {loading ? "Adding..." : "Add To Cart"}
          </button>
          <button className="buy-btn">Buy Now</button>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;