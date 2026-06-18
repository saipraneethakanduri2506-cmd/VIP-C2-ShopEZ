import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import API from "../services/api";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchLatestProducts();
  }, []);

  const fetchLatestProducts = async () => {
    try {
      const res = await API.get("/products", {
        params: {
          limit: 10,
          sort: "newest",
        },
      });

      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`);
  };

  return (
    <>
      <Navbar />

      <div className="home-container">

        {/* CATEGORIES */}
        <h2>Browse Categories</h2>

        <div className="categories">
          <div className="category-card" onClick={() => handleCategoryClick("men")}>
            👔 <span>Men</span>
          </div>

          <div className="category-card" onClick={() => handleCategoryClick("women")}>
            👗 <span>Women</span>
          </div>

          <div className="category-card" onClick={() => handleCategoryClick("kids")}>
            🧒 <span>Kids</span>
          </div>

          <div className="category-card" onClick={() => handleCategoryClick("electronics")}>
            💻 <span>Electronics</span>
          </div>

          <div className="category-card" onClick={() => handleCategoryClick("footwear")}>
            👟 <span>Footwear</span>
          </div>

          <div className="category-card" onClick={() => handleCategoryClick("accessories")}>
            ⌚ <span>Accessories</span>
          </div>
        </div>

        {/* LATEST PRODUCTS */}
        <h2>Latest Products</h2>

        <div className="products-grid">
          {products.length === 0 ? (
            <p>No products found</p>
          ) : (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>

      </div>
    </>
  );
}

export default Home;