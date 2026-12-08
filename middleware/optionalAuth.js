
const jwt = require("jsonwebtoken");

function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  // ไม่มี Token: ใช้งานแบบ Guest
  if (!authHeader) {
    req.user = null;
    req.isGuest = true;
    return next();
  }

  const parts = authHeader.trim().split(/\s+/);

  // รูปแบบ Token ไม่ถูกต้อง: ใช้งานแบบ Guest
  if (
    parts.length !== 2 ||
    parts[0].toLowerCase() !== "bearer" ||
    !parts[1]
  ) {
    req.user = null;
    req.isGuest = true;
    return next();
  }

  try {
    const decoded = jwt.verify(
      parts[1],
      process.env.JWT_SECRET
    );

    req.user = decoded;
    req.isGuest = false;

    return next();

  } catch (error) {
    console.log("Token invalid or expired: Using Guest");

    req.user = null;
    req.isGuest = true;

    return next();
  }
}

module.exports = optionalAuth;
