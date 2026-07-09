import jwt from 'jsonwebtoken';

export const authMiddleware = async (req, res, next) => {
  try {
    let token;

    // Check if token exists in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, no token provided"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_jwt_secret_key");

    req.user = decoded;   // contains userId and email

    next();

  } catch (err) {
    console.error("Auth Middleware Error:", err);
    
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired, please login again"
      });
    }

    return res.status(401).json({
      success: false,
      message: "Not authorized, invalid token"
    });
  }
};