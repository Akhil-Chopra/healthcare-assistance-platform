const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const chatbotRoutes = require("./routes/chatbotRoutes");
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("Healthcare Assistance Backend is running");
});
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
