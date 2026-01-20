// src/routes/wopi.js
const express = require("express");
const fs = require("fs");
const { getFilePath, getFileStats } = require("../services/fileService");
const { validateTokenMiddleware } = require("../middleware/validateToken");

const router = express.Router();

/**
 * WOPI - CheckFileInfo
 * Office Online calls this to get info about the document
 */
router.get("/files/:fileId", validateTokenMiddleware, (req, res) => {
  try {
    const { fileId } = req.params;
    const filePath = getFilePath(fileId);
    const stats = getFileStats(filePath);

    // Required WOPI headers
    res.setHeader("X-WOPI-ItemVersion", "1.0");
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Minimal JSON required by Office Online
    res.json({
      BaseFileName: "sample.docx",
      Size: stats.size,
      OwnerId: "owner-1",
      UserId: "user-1",
      Version: "1.0",
      UserCanWrite: true,
      SupportsAddins: true, // important for add-in
      HostEditUrl: `${process.env.BACKEND_BASE_URL}/wopi/files/${fileId}`,
      HostViewUrl: `${process.env.BACKEND_BASE_URL}/wopi/files/${fileId}`,
    });
  } catch (err) {
    console.error("CheckFileInfo error:", err.message);
    res.status(404).json({ error: "File not found" });
  }
});

/**
 * WOPI - GetFile contents
 * Office Online calls this to actually get the document bytes
 */
router.get("/files/:fileId/contents", validateTokenMiddleware, (req, res) => {
  try {
    const { fileId } = req.params;
    const filePath = getFilePath(fileId);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File not found" });
    }

    const stats = fs.statSync(filePath);

    res.setHeader("X-WOPI-ItemVersion", "1.0");
    res.setHeader("Content-Length", stats.size);
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Stream the local DOCX file
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    console.error("GetFile error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
