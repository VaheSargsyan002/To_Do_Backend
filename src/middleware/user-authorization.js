const jwt = require("jsonwebtoken");
const { findUserById } = require("../utils/fileStorage");

const authenticate = (req, res, next) => {
  try {
    const token =
      req.headers.authorization?.split(" ")[1] || req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = jwt.verify(token.trim(), process.env.JWT_SECRET);

    const user = findUserById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    req.user = { ...user };
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports = { authenticate };
