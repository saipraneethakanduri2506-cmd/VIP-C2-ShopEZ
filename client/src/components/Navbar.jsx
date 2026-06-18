import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/products?keyword=${encodeURIComponent(search)}`);
    }
  };
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user"); // if you stored user data
  navigate("/login");
};
  return (
    <nav className="navbar">

      {/* LEFT - HOME */}
      <div className="nav-left" onClick={() => navigate("/")}>
        Home
      </div>

      {/* CENTER - SEARCH */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Go</button>
      </form>

      {/* RIGHT - CART + ORDERS + PROFILE */}
      <div className="nav-right">
        <button onClick={() => navigate("/orders")}>Orders</button>
        <button onClick={() => navigate("/cart")}>Cart</button>
        <button onClick={() => navigate("/profile")}>Profile</button>
      </div>
      <button onClick={handleLogout} className="logout-btn"> Logout
</button>
    </nav>
  );
}

export default Navbar;