import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Address from "../models/Address.js";
// PLACE ORDER (MULTI ITEM CHECKOUT)
export const placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const { addressId, paymentMethod, deliveryType,razorpayPaymentId, } = req.body;

    const cartItems = await Cart.find({ userId }).populate("productId");

    if (!cartItems.length) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const selectedAddress = await Address.findOne({
      _id: addressId,
      userId,
    });

    if (!selectedAddress) {
      return res.status(404).json({ message: "Address not found" });
    }

    let totalAmount = 0;

    // ✅ FIXED: compute items OUTSIDE loop
    const items = cartItems.map((item) => {
      const price = item.productId.price;
      const discount = Number(item.productId.discount || 0);
      const finalPrice = price - (price * discount) / 100;

      totalAmount += finalPrice * item.quantity;

      return {
        productId: item.productId._id,
        quantity: item.quantity,
        size: item.size,
        priceAtPurchase: finalPrice,
      };
    });

    let deliveryCharge = 0;
    let isPriority = false;

    if (deliveryType === "Express") {
      deliveryCharge = 200;
      isPriority = true;
    }

    totalAmount += deliveryCharge;

    // ✅ CREATE ORDER
    const order = await Order.create({
      userId,
      items,
      name: selectedAddress.fullName,
      email: req.user.email,
      mobile: selectedAddress.mobile,
      address: selectedAddress.addressLine,
      city: selectedAddress.city,
      state: selectedAddress.state,
      landmark: selectedAddress.landmark,
      pincode: selectedAddress.pincode,
      totalAmount,
      paymentMethod: paymentMethod || "COD",
      paymentStatus: paymentMethod === "Online" ? "Pending" : "Pending",
      deliveryType: deliveryType || "Standard",
      deliverycharge: deliveryCharge,
      isPriority,
      razorpayPaymentId,
    });

    // ✅ FIXED STOCK UPDATE
   for (let item of order.items) {
  const updated = await Product.findOneAndUpdate(
    { _id: item.productId, stock: { $gte: item.quantity } },
    { $inc: { stock: -item.quantity } },
    { new: true }
  );

  if (!updated) {
    return res.status(400).json({
      message: `${item.productId} out of stock`,
    });
  }
}
    await Cart.deleteMany({ userId });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
//  GET ORDER HISTORY
export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId })
      .populate("items.productId")
      .sort({ createdAt: -1 });
    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// CANCEL ORDER
export const cancelOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { orderId } = req.params;
    const order = await Order.findOne({ _id: orderId, userId });
     if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    if (order.orderStatus === "Delivered") {
      return res.status(400).json({
        message: "Delivered order cannot be cancelled",
      });
    }
    if (order.orderStatus === "Cancelled") {
      return res.status(400).json({
        message: "Order already cancelled",
      });
    }
//  restore stock
    for (let item of order.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity },
      });
    }
    order.orderStatus = "Cancelled";
    await order.save();
    res.status(200).json({
      message: "Order cancelled",
      order,
    });
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//  UPDATE ORDER STATUS (ADMIN)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    // prevent changes after final states
    if (order.orderStatus === "Delivered") {
      return res.status(400).json({
        message: "Delivered orders cannot be updated",
      });
    }
    if (order.orderStatus === "Cancelled") {
      return res.status(400).json({
        message: "Cancelled orders cannot be updated",
      });
    }
    // ONLY update order status
    if (status) {
      order.orderStatus = status;
    }
    const updatedOrder = await order.save();
    res.status(200).json({
      message: "Order updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//  GET ALL ORDERS (ADMIN ONLY)
export const getAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "username email")
      .populate("items.productId")
      .sort({ createdAt: -1 });
    res.status(200).json({
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//  FILTER ORDERS BY STATUS (ADMIN)
export const getOrdersByStatus = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { orderStatus: status } : {};
    const orders = await Order.find(filter)
      .populate("userId", "username email")
      .populate("items.productId")
      .sort({ createdAt: -1 });
    res.status(200).json({
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};