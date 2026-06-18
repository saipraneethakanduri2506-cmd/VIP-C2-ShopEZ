import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../services/api";
import "./Register.css";
function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
const [showPassword, setShowPassword] = useState(false);
const handleChange = (e) => {
setFormData({
...formData,
[e.target.name]: e.target.value,
});
};
  const handleSubmit = async (e) => {
    e.preventDefault();
// Username validation
if (formData.username.trim().length < 8) {
  toast.error("Username must be at least 8 characters");
  return;
}
// Mobile validation
if (!/^\d{10}$/.test(formData.mobile)) {
  toast.error("Enter a valid 10-digit mobile number");
  return;
}
// Password validation
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
if (!passwordRegex.test(formData.password)) {
  toast.error(
    "Password must contain at least 8 characters, one number and one special character"
  );
  return;
}
try {
  setLoading(true);
  await API.post("/users/register", formData);
  toast.success("Registration successful!");
  navigate("/login");
} catch (error) {
  toast.error(
    error.response?.data?.message ||
      "Registration failed"
  );
} finally {
  setLoading(false);
}
};
  return (
    <div className="register-container">
      <div className="register-card">
        <div className="logo-section">
          <div className="logo-icon">🛒</div>
          <h1 className="logo-text">ShopEZ</h1>
        </div>
        <h2>Welcome to ShopEZ</h2>
        <p className="subtitle">
          Create your account to explore amazing products
        </p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter mobile number"
              //pattern="[0-9]{10}"
              maxLength={10}
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
              ></input>
             <span
              className="show-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide Password" : "Show Password"}
            </span>
            <p className="password-hint">
              Password must contain at least 8 characters,
              one number and one special character.
            </p>
          </div>
          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? "Registering..." : "Register →"}
          </button>
        </form>
        <p className="login-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </div>
    </div>
  );
}
export default Register;
