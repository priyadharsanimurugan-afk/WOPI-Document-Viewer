const fs = require("fs");
const path = require("path");

const DOCUMENT_ROOT = path.join(process.cwd(), "documents");

function getFilePath(fileId) {
  if (fileId !== "sample") throw new Error("Invalid fileId");
  return path.join(DOCUMENT_ROOT, "sample.docx");
}

function getFileStats(filePath) {
  return fs.statSync(filePath);
}

module.exports = { getFilePath, getFileStats };
