const jwt = require("jsonwebtoken");
const userModel = require("../schemas/userModel");

module.exports = async (req, res, next) => {
  try {
    const authorizationHeader = req.headers["authorization"];
    if (!authorizationHeader) {
      return res
        .status(401)
        .send({ message: "Authorization header missing", success: false });
    } 

    const token = authorizationHeader.split(" ")[1];
    if (!token) {
      return res
        .status(401)
        .send({ message: "No token provided", success: false });
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY);
    
    // Get user from database
    const user = await userModel.findById(decoded.id).select('-password');
    if (!user) {
      return res
        .status(401)
        .send({ message: "User not found", success: false });
    }

    // Attach user and userId to the request object
    req.userId = decoded.id;
    req.user = user;
    
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).send({ message: "Invalid token", success: false });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).send({ message: "Token expired", success: false });
    }
    res.status(500).send({ 
      message: "Internal server error during authentication", 
      success: false,
      error: error.message 
    });
  }
};