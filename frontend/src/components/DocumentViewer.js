// src/DocumentViewer.js
import React, { useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Alert,
  Typography,
  Paper,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";

import { openDocument } from "../services/api";

export default function App() {
  const [iframeUrl, setIframeUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOpenDocument = async () => {
    setLoading(true);
    setError("");
    setIframeUrl("");

    try {
      const data = await openDocument();
      if (!data?.iframeUrl) {
        throw new Error("Invalid iframe URL from backend");
      }
      setIframeUrl(data.iframeUrl);
    } catch (err) {
      console.error("Open document error:", err);
      setError(
        err?.response?.data?.error ||
          err.message ||
          "Failed to load document. Check backend WOPI setup."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 4,
        minHeight: "100vh",
        bgcolor: "#f9f9f9",
      }}
    >
      <Paper
        elevation={4}
        sx={{ p: 4, width: "100%", maxWidth: 900, borderRadius: 3 }}
      >
        <Typography variant="h4" gutterBottom align="center">
          📄 WOPI Document Viewer
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          align="center"
          sx={{ mb: 3 }}
        >
          Click the button below to open your DOCX document from the server
          using Office Online.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            startIcon={<DescriptionIcon />}
            onClick={handleOpenDocument}
            disabled={loading}
            size="large"
          >
            {loading ? "Opening..." : "Open Document"}
          </Button>
        </Box>

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {error}
          </Alert>
        )}

        {iframeUrl && (
          <Box
            sx={{
              mt: 4,
              border: "1px solid #ccc",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <iframe
              title="Office Document"
              src={iframeUrl}
              width="100%"
              height="800"
              style={{ border: "none" }}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              allowFullScreen
            />
          </Box>
        )}
      </Paper>
    </Box>
  );
}
