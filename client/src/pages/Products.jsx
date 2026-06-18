import { useEffect, useState } from "react";
import API from "../services/api";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);

  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
  });

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const urlCategory = params.get("category");
  const urlKeyword = params.get("keyword");

  // Sync category from URL
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: urlCategory || "",
    }));
  }, [urlCategory]);

  // Reset filters when no query params
  useEffect(() => {
    const hasQueryParams = urlCategory || urlKeyword;

    if (!hasQueryParams) {
      setFilters({
        category: "",
        brand: "",
        minPrice: "",
        maxPrice: "",
        sort: "",
      });
    }
  }, [urlCategory, urlKeyword]);

  // Fetch products when filters change
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timer);
  }, [filters, urlKeyword]);

  const fetchProducts = async () => {
    try {
      const query = {};

      if (filters.category) query.category = filters.category;
      if (filters.brand) query.brand = filters.brand;
      if (filters.minPrice) query.minPrice = filters.minPrice;
      if (filters.maxPrice) query.maxPrice = filters.maxPrice;
      if (filters.sort) query.sort = filters.sort;
      if (urlKeyword) query.keyword = urlKeyword;

      const res = await API.get("/products", { params: query });

      setProducts(res.data.products);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const clearFilters = () => {
    setFilters({
      category: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      sort: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="products-layout">

        {/* FILTER SIDEBAR */}
        <div className="filter-panel">
          <h3>Filters</h3>

          {/* CATEGORY */}
          <select
            name="category"
            value={filters.category}
            onChange={handleChange}
          >
            <option value="">All Categories</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
            <option value="electronics">Electronics</option>
            <option value="footwear">Footwear</option>
            <option value="accessories">Accessories</option>
          </select>

          {/* BRAND */}
          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={filters.brand}
            onChange={handleChange}
          />

          {/* PRICE */}
          <input
            type="number"
            name="minPrice"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={handleChange}
          />

          <input
            type="number"
            name="maxPrice"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={handleChange}
          />

          {/* SORT */}
          <select
            name="sort"
            value={filters.sort}
            onChange={handleChange}
          >
            <option value="">Sort By</option>
            <option value="newest">Newest</option>
            <option value="price_low">Price: Low → High</option>
            <option value="price_high">Price: High → Low</option>
          </select>

          <button className="clear-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>

        {/* PRODUCTS GRID */}
        <div className="products-grid">
          {products.length === 0 ? (
            <p>No products found</p>
          ) : (
            products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))
          )}
        </div>

      </div>
    </>
  );
}

export default Products;