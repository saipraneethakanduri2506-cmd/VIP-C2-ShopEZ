export const adminOnly = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }
    if (req.user.usertype !== "admin") {
      return res.status(403).json({
        message: "Access denied. Admin only.",
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};