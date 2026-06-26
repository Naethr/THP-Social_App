const jwt = require("jsonwebtoken");

const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is required");
  }
  return secret;
};

const ensureJwtSecret = () => {
  getSecret();
};

const signToken = (user) => jwt.sign({ id: user.id }, getSecret(), { expiresIn: "7d" });

const verifyToken = (token) => jwt.verify(token, getSecret());

module.exports = { ensureJwtSecret, signToken, verifyToken };
