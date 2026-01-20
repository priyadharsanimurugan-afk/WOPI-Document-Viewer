// Minimal demo token validation
// middleware/validateToken.js
function validateTokenMiddleware(req, res, next) {
  const token = req.query.access_token;
  if (!token || token !== "demo-token") {
    console.log("Invalid token:", token);
    return res.status(401).json({ error: "Invalid token" });
  }
  next();
}


module.exports = { validateTokenMiddleware };
