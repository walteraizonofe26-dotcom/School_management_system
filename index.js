import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import studentRoutes from "./routes/student.routes.js"

dotenv.config();
const app = express();
app.use(express.json());

app.use("/api-endpoint/students/", studentRoutes)

connectDB();
const PORT = process.env.PORT || 6000;
app.listen(PORT, console.log(`Server running on http://localhost:${PORT}`))