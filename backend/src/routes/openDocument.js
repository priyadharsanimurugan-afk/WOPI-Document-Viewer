// src/routes/openDocument.js
const express = require("express");
const { generateAccessToken } = require("../services/tokenService"); // simple token generator
const router = express.Router();

/**
 * Returns the Office Online iframe URL for the document
 */
router.get("/open-document", (req, res) => {
  const fileId = "sample";

  // Generate a simple access token (or use your token service)
  const accessToken = generateAccessToken(fileId);

  // WOPI source URL (CheckFileInfo endpoint)
  const wopiSrc = encodeURIComponent(`${process.env.BACKEND_BASE_URL}/wopi/files/${fileId}`);

  // Construct Office Online embed URL
  const officeIframeUrl = `https://view.officeapps.live.com/op/embed.aspx?WOPISrc=${wopiSrc}&access_token=${accessToken}&access_token_ttl=600`;

  res.json({ iframeUrl: officeIframeUrl });
});

module.exports = router;
