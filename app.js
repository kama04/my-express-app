const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://mongo:27017/mydb";

app.use(express.json());

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

app.get("/", (req, res) => {
  res.send("Привіт! Express-додаток працює у Docker з MongoDB.");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
app.get("/db", (req, res) => {
  res.send("Mongo connected");
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});