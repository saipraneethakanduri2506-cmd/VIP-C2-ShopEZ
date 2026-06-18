import jwt from "jsonwebtoken";
import User from "../models/User.js";
export const protect = async (req, res, next) => {
  try {
    let token;
// check header
const authHeader = req.headers.authorization;

if (authHeader && authHeader.startsWith("Bearer ")) {
  token = authHeader.split(" ")[1];
} 
  if (!token) {
    return res.status(401).json({
      message: "Not authorized, no token",
    });
  }
//verify token and get user
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //get user from DB
    req.user = await User.findById(decoded.id).select("-password");
if(!req.user){
  return res.status(401).json({
    message: "User not found",
  });
}
    next();
  } catch (error) {
  if (error.name === "TokenExpiredError") {
    return res.status(401).json({
      message: "Token expired, please login again",
    });
  }
  return res.status(401).json({
    message: "Invalid token",
  });
}
};
