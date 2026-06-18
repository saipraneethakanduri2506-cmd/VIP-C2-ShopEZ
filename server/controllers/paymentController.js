import Razorpay from "razorpay";
import crypto from "crypto";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Address from "../models/Address.js";
const getRazorpay = () => {
   console.log("RAZORPAY KEY ID:", process.env.RAZORPAY_KEY_ID);
  console.log("RAZORPAY SECRET:", process.env.RAZORPAY_KEY_SECRET);
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};
export const createPaymentOrder = async (req, res) => {
  try {
    const { amount } = req.body;
 console.log("Amount received:", amount);
    console.log("KEY CHECK:", process.env.RAZORPAY_KEY_ID);

    const razorpay = getRazorpay();

    if (!amount || amount <= 0) {
      return res.status(400).json({
        message: "Valid amount is required",
      });
    }
    const options = {
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    res.status(200).json(order);
  } catch (error) {
    console.log("Razorpay Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      addressId,
      deliveryType,
      paymentMethod,
    } = req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");
    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        message: "Invalid payment signature",
      });
    }
    // Get cart
    const cartItems = await Cart.find({ userId: req.user.id }).populate(
      "productId"
    );
    if (!cartItems.length) {
      return res.status(400).json({ message: "Cart is empty" });
    }
    // Get address
    const selectedAddress = await Address.findOne({
      _id: addressId,
      userId: req.user.id,
    });
    if (!selectedAddress) {
      return res.status(404).json({ message: "Address not found" });
    }
    let totalAmount = 0;
    const items = cartItems.map((item) => {
      const price = item.productId.price;
      const discount = item.productId.discount || 0;
      const finalPrice = price - (price * discount) / 100;
      totalAmount += finalPrice * item.quantity;
      return {
        productId: item.productId._id,
        quantity: item.quantity,
        size: item.size,
        priceAtPurchase: finalPrice,
      };
    });
    if (deliveryType === "Express") {
      totalAmount += 200;
    }
    const order = await Order.create({
      userId: req.user.id,
      items,
      name: selectedAddress.fullName,
      email: req.user.email,
      mobile: selectedAddress.mobile,
      address: selectedAddress.addressLine,
      city: selectedAddress.city,
      state: selectedAddress.state,
      pincode: selectedAddress.pincode,
      totalAmount,
      paymentMethod: "Online",
      paymentStatus: "Paid",
      deliveryType,
    });
    // clear cart
    await Cart.deleteMany({ userId: req.user.id });
    res.status(200).json({
      message: "Payment verified & order placed",
      order,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};