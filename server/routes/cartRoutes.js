import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateQuantity,
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
//  Add item
router.post("/", protect, addToCart);
//  Get cart
router.get("/", protect, getCart);
//  Remove item
router.delete("/:id", protect, removeFromCart);
// Update quantity
router.put("/:id", protect, updateQuantity);
export default router;