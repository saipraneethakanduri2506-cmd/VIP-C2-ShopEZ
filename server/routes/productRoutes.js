import express from "express";
import {protect} from "../middleware/authMiddleware.js";
import{ adminOnly} from "../middleware/adminMiddleware.js";
import upload from "../middleware/upload.js";
import {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
const router = express.Router();
// user routes 
router.get("/", getAllProducts);
router.get("/:id", getProductById);
// admin routes
router.post(
  "/",
  protect,
  adminOnly,
  upload.fields([
    { name: "mainImg", maxCount: 1 },
    { name: "carousel", maxCount: 5 },
  ]),
  addProduct
);
router.put("/:id",protect, adminOnly, updateProduct);
router.delete("/:id",protect, adminOnly, deleteProduct);
export default router;