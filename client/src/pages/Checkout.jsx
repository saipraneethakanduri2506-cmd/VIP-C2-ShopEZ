import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";
function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [deliveryType, setDeliveryType] = useState("Standard");
  const [loading, setLoading] = useState(false);
  const [addrLoading, setAddrLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
  });
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  useEffect(() => {
    fetchCart();
    fetchAddresses();
  }, []);
  // CART
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data.cartItems || []);
    } catch (err) {
      console.log(err);
    }
  };
  // ADDRESSES
  const fetchAddresses = async () => {
    try {
      const res = await API.get("/address", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data || [];
      setAddresses(data);
      if (Array.isArray(data) && data.length>0) {
         const defaultAddr = data.find((a) => a.isDefault)|| data[0];
        setSelectedAddress(defaultAddr._id);
      }
    } catch (err) {
      console.log(err);
    }
  };
  // FORM CHANGE
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  // ADD ADDRESS
  const addAddress = async () => {
    try {
      if (
  !form.fullName ||
  !form.mobile ||
  !form.addressLine ||
  !form.city ||
  !form.state ||
  !form.pincode
) {
  alert("Please fill all address fields");
  return;
}
if (!/^\d{10}$/.test(form.mobile)) {
  alert("Enter a valid 10-digit mobile number");
  return;
}
if (!/^\d{6}$/.test(form.pincode)) {
  alert("Enter a valid 6-digit pincode");
  return;
}
    const res = await API.post("/address", form);
    setSelectedAddress(res.data.address._id);
      setForm({
        fullName: "",
        mobile: "",
        addressLine: "",
        city: "",
        state: "",
        pincode: "",
        isDefault: false,
      });
      fetchAddresses();
      alert("Address added successfully");
    } catch (err) {
      console.log(err);
    }
  };
  // TOTAL PRICE
  const getTotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = item.productId.price;
      const discount = item.productId.discount || 0;
      const finalPrice = price - (price * discount) / 100;

      return acc + finalPrice * item.quantity;
    }, 0);
  };
  const getFinalAmount = () => {
  let total = getTotal();
  if (deliveryType === "Express") {
    total += 200;
  }
  return total;
};
  // PLACE ORDER (COD + ONLINE FIXED)
const handlePlaceOrder = async () => {
  try {
    if (cartItems.length === 0) {
  alert("Cart is empty");
  return;
}
    if (!selectedAddress) {
      alert("Please select an address");
      return;
    }
    setLoading(true);
    // COD
    if (paymentMethod === "COD") {
     try{ await API.post("/orders",
     {
        addressId: selectedAddress,
        paymentMethod: "COD",
        deliveryType,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
     );
      alert("Order placed successfully");
      setLoading(false);
      navigate("/orders");
      return;
    }
    catch(err){
alert("Order failed");
    }
    finally{
      setLoading(false);
    }
    }
    // ONLINE PAYMENT
    console.log("RAZORPAY KEY FROM FRONTEND:", import.meta.env.VITE_RAZORPAY_KEY_ID);
    const { data } = await API.post(
      "/payment/create-order",
      {
        amount: getFinalAmount(),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const options = {
      key: String(import.meta.env.VITE_RAZORPAY_KEY_ID),
      amount: Number(data.amount),
      currency: data.currency,
      order_id: data.id,
      name: "shopEZ",
      description:"Order Payment",
      handler: async function (response) {
        try{
        await API.post("/payment/verify-payment",
          {
        razorpay_order_id: data.id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
        addressId: selectedAddress,
        deliveryType,
        paymentMethod: "Online",
          });
        alert("Payment Successful");
        navigate("/orders");
    }catch(err){
      console.log(err);
      alert("Payment verification failed");
    }
    finally{
      setLoading(false);
    }
    }
  };
if (!window.Razorpay) {
  alert("Razorpay SDK not loaded");
  setLoading(false);
  return;
}
const razorpay = new window.Razorpay(options);
razorpay.on("payment.failed", function (response) {
  console.log(response.error);
  alert("Payment Failed");
  setLoading(false);
});
razorpay.open();
} catch (error) {
  console.log(error);
  alert("Order failed");
  setLoading(false);
}
};
  return (
    <>
      <Navbar />
      <div className="checkout-container">
        {/* LEFT - CART */}
        <div className="checkout-left">
          <h2>Cart Items</h2>
          {cartItems.map((item) => {
            const price = item.productId.price;
            const discount = item.productId.discount || 0;
            const finalPrice = price - (price * discount) / 100;

            return (
              <div key={item._id}>
                <p>{item.productId.title}</p>
                <p>Qty: {item.quantity}</p>
                <p>₹{finalPrice * item.quantity}</p>
              </div>
            );
          })}
<h3>Subtotal: ₹{getTotal()}</h3>
<h4>
Delivery:
₹{deliveryType === "Express" ? 200 : 0}
</h4>
<h2>
Final Amount:
₹{getFinalAmount()}
</h2>
        </div>
        {/* RIGHT - ADDRESS + PAYMENT */}
        <div className="checkout-right">
          <h2>Delivery Address</h2>
          {/* ADD ADDRESS */}
          <div className="address-form">
            <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} />
            <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} />
            <input name="addressLine" placeholder="Address" value={form.addressLine} onChange={handleChange} />
            <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
            <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
            <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} />
            <label>
              <input
                type="checkbox"
                name="isDefault"
                checked={form.isDefault}
                onChange={handleChange}
              />
              Set as Default
            </label>
            <button onClick={addAddress}>Add Address</button>
          </div>
          {/* SELECT ADDRESS */}
          <h3>Select Address</h3>
          {addresses.map((addr) => (
            <div key={addr._id}>
              <input
                type="radio"
                name="selectedAddress"
                checked={selectedAddress === addr._id}
                onChange={() => setSelectedAddress(addr._id)}
              />
              <span>
                {addr.fullName} - {addr.addressLine}
              </span>
            </div>
          ))}
<h2>Delivery Type</h2>
<select
  value={deliveryType}
  onChange={(e) => setDeliveryType(e.target.value)}
>
  <option value="Standard">
    Standard Delivery
  </option>
  <option value="Express">
    Express Delivery (+₹200)
  </option>
</select>
          {/* PAYMENT */}
          <h2>Payment</h2>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="COD">COD</option>
            <option value="Online">Online</option>
          </select>
          {/* PLACE ORDER */}
         <button
  onClick={handlePlaceOrder}
  disabled={loading}
>
  {loading
    ? "Processing..."
    : "Place Order"}
</button>
        </div>
      </div>
    </>
  );
}
export default Checkout;