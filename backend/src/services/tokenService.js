
//src/services/tokenservices.js
const crypto = require("crypto");

const tokenStore = new Map();

function generateAccessToken(fileId) {
  const token = crypto.randomUUID();

  tokenStore.set(token, {
    fileId,
    expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
  });

  return token;
}

function validateAccessToken(token, fileId) {
  const record = tokenStore.get(token);

  if (!record) return false;
  if (record.fileId !== fileId) return false;
  if (Date.now() > record.expiresAt) return false;

  return true;
}

module.exports = {
  generateAccessToken,
  validateAccessToken,
};
