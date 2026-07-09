import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from './config/db.js'
import userRouter from "./routes/userRoute.js";
import interviewRoute from "./routes/interviewRoute.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

const PORT = process.env.PORT;

//api

app.use("/api", userRouter);
app.use("/api", interviewRoute);

app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});