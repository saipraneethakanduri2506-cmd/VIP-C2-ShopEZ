import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
//  ADD TO CART (UPGRADED)
export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, size, quantity } = req.body;
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    //  STOCK CHECK
    if (!quantity || quantity <= 0) {
  return res.status(400).json({
    message: "Invalid quantity",
  });
}
    if (quantity > product.stock) {
      return res.status(400).json({
        message: "Stock Unavailable",
      });
    }
    //  check existing item
    const existingItem = await Cart.findOne({
      userId,
      productId,
      size,
    });
    if (existingItem) {
      const newQty = existingItem.quantity + (quantity || 1);
      // stock validation again
      if (newQty > product.stock) {
        return res.status(400).json({
          message: "Stock Unavailable",
        });
      }
      existingItem.quantity = newQty;
      await existingItem.save();
      return res.status(200).json({
        message: "Cart updated successfully",
        cart: existingItem,
      });
    }
    const cartItem = await Cart.create({
      userId,
      productId,
      size,
      quantity: quantity || 1,
    });
    res.status(201).json({
      message: "Added to cart",
      cart: cartItem,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// CART (WITH PRODUCT DETAILS + TOTAL PRICE)
export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await Cart.find({ userId }).populate("productId");
    const validcartItems = cartItems.filter(item => item.productId !== null);
    let totalPrice = 0;
    validcartItems.forEach((item) => {
      if(item.productId){
      totalPrice += item.productId.price * item.quantity;
    }
    });
    res.status(200).json({
      cartItems: validcartItems,
      totalPrice,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//  REMOVE ITEM FROM CART
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const item = await Cart.findOneAndDelete({
      _id: id,
      userId,
    });
    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }
    res.status(200).json({
      message: "Item removed from cart",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//  UPDATE QUANTITY
export const updateQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { quantity } = req.body;
    const item = await Cart.findOne({
      _id: id,
      userId,
    }).populate("productId");
    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }
     if (!item.productId) {
        return res.status(404).json({
          message: "Product no longer available",
      });
    }
    // stock validation
     if (quantity <= 0) {
      return res.status(400).json({
        message: "Invalid quantity",
      });
    }
    if (quantity > item.productId.stock) {
      return res.status(400).json({
        message: "Stock Unavailable",
      });
    }
    item.quantity = quantity;
    await item.save();
    res.status(200).json({
      message: "Quantity updated",
      cart: item,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};