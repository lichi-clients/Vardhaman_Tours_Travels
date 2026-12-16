
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import inquiryRoutes from "./src/routes/inquiryRoutes.js";
import packageRoutes from "./src/routes/packageRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import businessSettingsRoutes from "./src/routes/businessSettingsRoutes.js";
import destinationRoutes from "./src/routes/destinationRoutes.js";
import serviceRoutes from "./src/routes/serviceRoutes.js";
import bookingRoutes from "./src/routes/bookingRoutes.js";
import customerActivityRoutes from "./src/routes/customerActivityRoutes.js";
dotenv.config();

const app = express();

// Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());


// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Vardhaman Tours & Travels API is running!",
  });
});
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/settings", businessSettingsRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/customer-activity", customerActivityRoutes);
// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
