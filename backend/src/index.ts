import dotenv from "dotenv";
dotenv.config();

// ==============================
// IMPORT MODULES
// ==============================
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import os from "os";

// Routes Import
import studentRoutes from "./routes/studentRoutes";
import teacherRoutes from "./routes/teacherRoutes";
import authRoutes from "./routes/authRoutes"; // 👈 Di dalamnya ada rute Profil kita
import kitabRoutes from "./routes/kitabRoutes";
import articleRoutes from "./routes/articleRoutes"; 

import { requestLogger } from "./middleware/logger";
import { requireAuth } from "./middleware/auth";
import { initializeDatabase } from "./config/initDB";

// ==============================
// APP INIT
// ==============================
const app = express();
const PORT: number = parseInt(process.env.PORT ?? "3001", 10);

// ==============================
// GET LOCAL NETWORK IP (IPv4)
// ==============================
const ip =
  Object.values(os.networkInterfaces())
    .flat()
    .find(
      (net: any) => net && net.family === "IPv4" && !net.internal
    )?.address || "0.0.0.0";

// ==============================
// MIDDLEWARE
// ==============================
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  `http://${ip}:5173`,
  `http://${ip}:5174`,
  "http://172.16.16.108:5173",
  "http://172.16.16.108:5174",
  "http://172.16.16.108:3000",
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log(`🚫 DITOLAK MENTAH-MENTAH! Origin tidak dikenal: ${origin}`);
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(requestLogger);

// Folder untuk file upload public (Foto Santri/Guru)
app.use("/uploads", express.static("public/uploads"));

// ==============================
// ROUTES
// ==============================

/**
 * 🔐 AUTH & PROFILE ROUTES
 * Rute ini menangani /api/login (Public) 
 * dan /api/profile/me (Protected - butuh token)
 */
app.use("/api", authRoutes);

/**
 * 📚 DATA ROUTES (Protected)
 * Semua rute di bawah ini wajib bawa Token (Surat Jalan)
 */
app.use("/api/students", requireAuth, studentRoutes);
app.use("/api/teachers", requireAuth, teacherRoutes);
app.use("/api/kitabs", requireAuth, kitabRoutes);
app.use("/api/articles", requireAuth, articleRoutes); 

// ==============================
// GLOBAL ERROR HANDLER
// ==============================
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("🔥 SERVER ERROR:", err.stack);
  res.status(500).json({ 
    success: false,
    message: "Something went wrong inside the server",
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// ==============================
// START SERVER AFTER DB INIT
// ==============================
initializeDatabase()
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log("\n===============================================");
      console.log("🚀 SERVER STARTED SUCCESSFULLY (SIAP DIGENJOT)");
      console.log(`🔌 PORT           : ${PORT}`);
      console.log(`🏠 USER APP       : http://localhost:5173`);
      console.log(`👑 ADMIN APP      : http://localhost:5174`);
      console.log(`📱 LAN ACCESS     : http://${ip}:${PORT}`);
      console.log("===============================================\n");
      console.log("💡 Tips: Pastikan user_id di MySQL sudah di-link ya, Sayang!");
    });
  })
  .catch((err) => {
    console.error("❌ Failed to initialize database:", err);
    process.exit(1);
  });