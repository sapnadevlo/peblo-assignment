require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const uploadRoutes = require("./src/routes/uploadRoutes");

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api", uploadRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Peblo AI Backend is running 🚀");
});

// MongoDB connection
mongoose.connect(
  process.env.MONGO_URI || "mongodb://localhost:27017/quizDB"
)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});