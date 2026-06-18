import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data.orders);
      setOrders(res.data.orders || []);
    } catch (err) {
      console.log(err);
    }
  };

  const cancelOrder = async (orderId) => {
    try {
      await API.put(
        `/orders/cancel/${orderId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchOrders();
    } catch (err) {
      console.log(err);
      alert("Cannot cancel order");
    }
  };

  return (
    <>
      <Navbar />

      <div className="orders-container">
        <h1>📦 My Orders</h1>

        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              
              {/* ORDER HEADER */}
              <div className="order-header">
                <h3>Order ID: {order._id}</h3>

                <span className={`status ${order.orderStatus}`}>
                  {order.orderStatus}
                </span>
              </div>

              <p>Total: ₹{order.totalAmount}</p>
              <p>Payment: {order.paymentMethod}</p>

              {/* ITEMS */}
              <div className="order-items">
                <h4>Items</h4>

                {order.items?.map((item, i) => (
                  <div key={i} className="item-row">

                    <img
                      src={
                        item.productId?.mainImg
                          ? `http://localhost:5000${item.productId.mainImg}`
                          : "/placeholder.png"
                      }
                      alt={item.productId?.title || "Product"}
                      className="order-image"
                    />

                    <div className="item-details">
                      <p>{item.productId?.title || "Product"}</p>
                      <p>Qty: {item.quantity}</p>
                      <p>₹{item.priceAtPurchase}</p>
                    </div>

                  </div>
                ))}
              </div>

              {/* ACTIONS */}
              <div className="order-actions">
                {order.orderStatus !== "Delivered" &&
                  order.orderStatus !== "Cancelled" && (
                    <button
                      className="cancel-btn"
                      onClick={() => cancelOrder(order._id)}
                    >
                      Cancel Order
                    </button>
                  )}
              </div>

            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Orders;