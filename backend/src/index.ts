import express, { Application, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/db";

// Load environment variables from .env file
dotenv.config();

// Initialize Express app
const app: Application = express();

// ─── Middleware ───────────────────────────────────────────────────────────────

// Allow requests from the frontend URL defined in .env
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true, // Required for HTTP-only cookies to work
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));

// Parse cookies from incoming requests (needed for JWT in HTTP-only cookies)
app.use(cookieParser());

// ─── Health Check Route ───────────────────────────────────────────────────────

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "CLINIQ API is running 🚀",
  });
});

// ─── Start Server ─────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // First connect to MongoDB, then start the HTTP server
  await connectDB();

  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
};

startServer();
