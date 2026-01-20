import React from "react";
import { Container, Box } from "@mui/material";
import DocumentViewer from "./components/DocumentViewer";

function App() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 6 }}>
        <DocumentViewer />
      </Box>
    </Container>
  );
}

export default App;
