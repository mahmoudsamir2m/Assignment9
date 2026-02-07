import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const token = req.headers.token;
  if (!token) return res.status(401).json({ message: "Token required" });

  try {
    const decoded = jwt.verify(token, "secret_key");
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid Token" });
  }
};
