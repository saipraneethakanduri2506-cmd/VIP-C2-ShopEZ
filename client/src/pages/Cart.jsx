import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    fetchCart();
  }, []);
  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartItems(res.data.cartItems || []);
      setTotalPrice(res.data.totalPrice || 0);
    } catch (error) {
      console.log(error);
    }
  };
  const updateQuantity = async (cartId, quantity) => {
    if (quantity < 1) return;
    try {
      const token = localStorage.getItem("token");
      await API.put(
        `/cart/${cartId}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchCart();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to update quantity");
    }
  };
  const removeItem = async (cartId) => {
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/cart/${cartId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2>My Cart</h2>
        {cartItems.length === 0 ? (
          <h3>Your Cart Is Empty 🛒</h3>
        ) : (
          <>
            {cartItems.map((item) => (
              <div className="cart-item" key={item._id}>
                <img
                  src={`http://localhost:5000${item.productId.mainImg}`}
                  alt={item.productId?.title||"Product"}
                  className="cart-image"
                />
                <div className="cart-details">
                  <h3>{item.productId?.title}</h3>
                  <p>Size: {item.size}</p>
                  <div className="quantity-box">
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item._id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <p>₹{item.productId?.price|| 0}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="cart-summary">
              <h3>Items Total: ₹{totalPrice}</h3>
              <h2>Total: ₹{totalPrice}</h2>
              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}>
                Proceed To Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
export default Cart;