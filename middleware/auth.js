const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  try {
    const bearerToken = token.startsWith("Bearer ") ? token.split(" ")[1] : token;
    const jwtSecret = "mysecret"; // Hardcoded for local environment setup
    const decoded = jwt.verify(bearerToken, jwtSecret);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

module.exports = auth;
