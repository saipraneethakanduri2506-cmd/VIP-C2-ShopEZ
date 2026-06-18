import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },

    fullName: { type: String, default: "" },

    email: { type: String, required: true, unique: true, lowercase: true },

    mobile: { type: String, required: true, unique: true },

    gender: { type: String, default: "" },
    language: { type: String, default: "" },
    occupation: { type: String, default: "" },

    city: { type: String, default: "" },
    state: { type: String, default: "" },
    pincode: { type: String, default: "" },

    ProfilePic: { type: String, default: "" },

    subscriptionType: {
      type: String,
      enum: ["normal", "premium"],
      default: "normal",
    },

    password: { type: String, required: true },

    usertype: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);