require("dotenv").config();

const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "clinic-queue-board",
    timestamp: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`Clinic Queue Board is running on port ${port}`);
});