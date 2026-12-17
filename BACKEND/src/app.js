import express from "express";
import cors from "cors";

import chatRoutes from "./routes/chatRoutes.js";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json({
    limit: "64kb"
}));

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BLUEWHALE backend is operational."
    });
});

// Chat API
app.use("/api", chatRoutes);

export default app;