require("dotenv").config();
const mongoose = require("mongoose");
const taskRoutes = require("./routes/tasks");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);


app.get("/", (req, res) => {
  res.json({ message: "Student Task Manager API running" });
});


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
