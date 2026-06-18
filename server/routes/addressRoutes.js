import express from "express";
import {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "../controllers/addressController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", protect, addAddress);
router.get("/", protect, getMyAddresses);
router.put("/default/:id", protect, setDefaultAddress);
router.put("/:id", protect, updateAddress);
router.delete("/:id", protect, deleteAddress);
export default router;