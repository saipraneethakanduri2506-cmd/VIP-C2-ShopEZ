import mongoose from "mongoose";
const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: Number,
        size: String,
        priceAtPurchase: Number,
      },
    ],
    // CUSTOMER INFO
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    // ADDRESS INFO
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    landmark: { type: String, default: "" },
    // ORDER INFO
    totalAmount: { type: Number, default: 0 },
    deliveryType: {
      type: String,
      enum: ["Standard", "Express"],
      default: "Standard",
    },
    deliverycharge: {
      type: Number,
      default: 0,
    },
    isPriority: {
      type: Boolean,
      default: false,
    },
    // PAYMENT INFO
    paymentMethod: {
      type: String,
      enum: ["COD", "Online", "Wallet"],
      default: "COD",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },
    razorpayPaymentId: {
      type: String,
      default: null,
    },
    razorpayOrderId: {
      type: String,
      default: null,
    },
    // ORDER STATUS
    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Packed",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);
export default mongoose.model("Order", orderSchema);