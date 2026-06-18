import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  changePassword,
  getAllUsers,
} from "../controllers/userController.js";
// middleware
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
const router = express.Router();
router.get("/admin/all", protect, adminOnly, getAllUsers);
// Register User
router.post("/register", registerUser);
// Login User
router.post("/login", loginUser);
// Get User Profile
router.get("/profile", protect, getUserProfile);
// Update User Profile
router.put("/profile", protect, updateUserProfile);
// Change Password
router.put("/change-password", protect, changePassword);
export default router;