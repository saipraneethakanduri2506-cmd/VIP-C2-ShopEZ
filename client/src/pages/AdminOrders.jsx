import { useEffect, useState } from "react";
import API from "../services/api";
function AdminOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    fetchOrders();
  }, []);
  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/admin/all");
      setOrders(res.data.orders || res.data);
    } catch (error) {
      console.error(error);
    }
  };
const updateStatus = async (orderId, status) => {
  try {
    await API.put(`/orders/status/${orderId}`, { status });
    alert("Order status updated");
    fetchOrders();
  } catch (error) {
    console.error(error);
    alert("Failed to update status");
  }
};
const updateOrder = async (orderId, status) => {
  try {
    await API.put(`/orders/status/${orderId}`, {
      status,
    });
    alert("Order updated successfully");
    fetchOrders();
  } catch (error) {
    console.error(error);
    alert("Failed to update order");
  }
};
  return (
    <div style={{ padding: "20px" }}>
      <h1>Orders Management</h1>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order._id}</td>
              <td>{order.userId?.email || "N/A"}</td>
              <td>₹{order.totalAmount}</td>
              <td>
       <select
  value={order.orderStatus}
  onChange={(e) =>
    updateOrder(order._id,e.target.value)
    }
  >
<option value="Pending">Pending</option>
      <option value="Confirmed">Confirmed</option>
      <option value="Packed">Packed</option>
      <option value="Shipped">Shipped</option>
      <option value="Out for Delivery">Out for Delivery</option>
      <option value="Delivered">Delivered</option>
      <option value="Cancelled">Cancelled</option>
</select>      
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AdminOrders;