const jwt = require('jsonwebtoken');
const User = require('../models/User'); 
const protect = async (req, res, next) => {
  try {
    console.log("AUTH HEADER:", req.headers.authorization);
    let token = req.headers.authorization;
    if (token && token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
      console.log("TOKEN RECEIVED:", token);
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("DECODED:", decoded); 
      const user = await User.findById(decoded.id).select("-password");
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      req.user = user;
      next();
    } else {
      return res.status(401).json({ message: "Not authorized, no token" });
    }
  } catch (error) {
    console.error("JWT ERROR:", error.message); // 🔥 ADD THIS
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};
module.exports = { protect };