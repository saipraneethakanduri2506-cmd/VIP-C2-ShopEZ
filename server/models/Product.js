import mongoose from "mongoose";
const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    mainImg: {
      type: String,
      required: true,
    },
    carousel: [
      {
        type: String,
      },
    ],
    sizes: [
      {
        type: String,
      },
    ],
    category: {
      type: String,
      required: true,
      enum: ["men", "women", "kids", "electronics", "footwear", "accessories"],
    },
    brand: {
      type: String,
      default: "Generic",
    },
    price: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    isPremiumEligible: {
      type: Boolean,
      default: false,
    },
reviews:[
{userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},
name: String,
rating: {
type: Number,
required: true,
min: 1,
max: 5,
},
comment: String,
},
],
numReviews: {
  type: Number,
  default: 0,
},
rating: {
  type: Number,
  default: 0,
},
},
  {
    timestamps: true,
  }
);
const Product = mongoose.model("Product", productSchema);
export default Product;