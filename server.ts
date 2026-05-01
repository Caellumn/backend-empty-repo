import express from "express";
import cors from "cors";
import "dotenv/config";
import { notFound } from "./controllers/notFoundController";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// routs
app.use("/api/transport", transportRoutes);
app.all("*", notFound);

//database connection
try {
  if (!process.env.MONGO_URI) {
    throw new Error("Missing MONGO_URI environment variable in .env file");
  }
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Database connection OK");
} catch (err) {
  console.error(err);
  process.exit(1);
}

// Server Listening
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}! 🚀`);
});
