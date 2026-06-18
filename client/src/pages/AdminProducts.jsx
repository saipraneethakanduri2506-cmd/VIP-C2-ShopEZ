import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./AdminProducts.css";
function AdminProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
    keyword: "",
  });
  useEffect(() => {
    fetchProducts();
  }, [filters]);
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products", {
        params: {
          category: filters.category,
          brand: filters.brand,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          sort: filters.sort,
          keyword: filters.keyword,
        },
      });
      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  const clearFilters = () => {
    setFilters({
      category: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      sort: "",
      keyword: "",
    });
  };
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="admin-products">
      <h1>Products Management</h1>
      <div className="admin-layout">
        {/* FILTER SIDEBAR */}
        <div className="filter-sidebar">
          <h3>Filters</h3>
          <input
            name="keyword"
            placeholder="Search product"
            value={filters.keyword}
            onChange={handleChange}
          />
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
          <input
            name="brand"
            placeholder="Brand"
            value={filters.brand}
            onChange={handleChange}
          />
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
          <select name="sort" value={filters.sort} onChange={handleChange}>
            <option value="">Sort By</option>
            <option value="newest">Newest</option>
            <option value="price_low">Price Low → High</option>
            <option value="price_high">Price High → Low</option>
          </select>
          <button className="btn edit-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
        {/* TABLE SECTION */}
        <div className="table-section">
          <table className="products-table">
          <tbody>
          {products.map((product) => (
          <tr key={product._id} className="product-row">
          <td>
          <img
          src={`http://localhost:5000${product.mainImg}`}
          className="product-img"
          alt={product.title}
          />
          </td>
          <td>
          <div className="product-title">
          {product.title}
          </div>
          <div style={{ fontSize: "12px", color: "#666" }}>
         {product.description?.slice(0, 60)}...
          </div>
          </td>
          <td>
          <span className="product-category">
          {product.category}
          </span>
          </td>
          <td>{product.brand}</td>
          <td>₹{product.price}</td>
          <td>{product.stock}</td>
          <td>
          {product.isPremiumEligible ? "⭐ Premium" : "Normal"}
          </td>
          <td>
          <button
          className="btn edit-btn"
          onClick={() =>
          navigate(`/admin/edit-product/${product._id}`)
          }>
          Edit
          </button>
          <button
          className="btn delete-btn"
          onClick={() => deleteProduct(product._id)}
          >
          Delete
          </button>
          </td>
          </tr>
          ))}
          </tbody>
          </table>
          </div>
          </div>
          </div>
  );
}
export default AdminProducts;