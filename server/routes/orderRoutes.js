import express from "express";
import {
  placeOrder,
  getMyOrders,
  cancelOrder,
  updateOrderStatus,
  getAllOrdersAdmin,
  getOrdersByStatus,
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
const router = express.Router();
//  USER ROUTES
//  Place order (checkout)
router.post("/", protect, placeOrder);
//  Get logged-in user orders
router.get("/", protect, getMyOrders);
//  Cancel order
router.put("/cancel/:orderId", protect, cancelOrder);
// ADMIN ROUTES
// Get ALL orders (admin dashboard)
router.get("/admin/all", protect, adminOnly, getAllOrdersAdmin);
//  Filter orders by status
router.get("/admin/filter", protect, adminOnly, getOrdersByStatus);
// Update order status (tracking system)
router.put("/status/:orderId", protect, adminOnly, updateOrderStatus);
// payment route
export default router;
