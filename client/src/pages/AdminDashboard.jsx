import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="dashboard-grid">

        <div
          className="dashboard-card"
          onClick={() => navigate("/admin/add-product")}
        >
          <h2>📦</h2>
          <h3>Add Product</h3>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/admin/products")}
        >
          <h2>🛍️</h2>
          <h3>Manage Products</h3>
        </div>

        <div
          className="dashboard-card"
          onClick={() => navigate("/admin/orders")}
        >
          <h2>🧾</h2>
          <h3>Orders</h3>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;