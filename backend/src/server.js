require("dotenv").config();
const express = require("express");
const cors = require("cors");
const wopiRoutes = require("./routes/wopi");
const openDocumentRoutes = require("./routes/openDocument");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: true,
  })
);

app.use("/wopi", wopiRoutes);
app.use("/api", openDocumentRoutes);

app.get("/health", (req, res) => res.json({ status: "OK" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Backend running on port ${PORT}`));
