import { Link } from "react-router-dom";
import "./ProductCard.css";
function ProductCard({ product }) {
  const discountedPrice =
    product.price -
    (product.price * product.discount) / 100;
  return (
    <div className="product-card">
    <img
  src={`http://localhost:5000${product.mainImg}`}
  alt={product.title}
/>
      <h3>{product.title}</h3>
      <p className="product-category">
        {product.category}
      </p>
      <p className="price">
        ₹{discountedPrice}
      </p>
      {product.discount > 0 && (
        <p className="old-price">
          ₹{product.price}
        </p>
      )}
      <Link
        to={`/product/${product._id}`}
        className="view-btn">
        View Details
      </Link>
    </div>
  );
}
export default ProductCard;