import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import addressRoutes from "./routes/addressRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import path from "path";
connectDB();
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Test Route
app.get("/", (req, res) => {
  res.send("ShopEZ Backend Running");
});
// User Routes
app.use("/api/users", userRoutes);
// Product Routes
app.use("/api/products", productRoutes);
// Cart Routes
app.use("/api/cart", cartRoutes);
// Order Routes
app.use("/api/orders", orderRoutes);
// payment Routes
app.use("/api/payment",paymentRoutes);
// Address Routes
app.use("/api/address", addressRoutes);

app.use("/uploads",express.static("uploads"));

//error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong!",
  });
});
// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
console.log("ENV LOADED CHECK:");
console.log(process.env.RAZORPAY_KEY_ID ? "KEY OK" : "KEY MISSING");
console.log(process.env.RAZORPAY_KEY_SECRET ? "SECRET OK" : "SECRET MISSING");