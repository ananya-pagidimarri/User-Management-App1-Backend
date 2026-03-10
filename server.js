import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { UserApp } from './APIs/UserAPI.js';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ✅ Correct CORS
app.use(cors({
  origin: 'http://localhost:5173'
}));

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', UserApp);

// Connect DB
mongoose.connect(process.env.DB_URL)
  .then(() => {
    console.log("DB connection successful");

    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });

  })
  .catch(err => {
    console.log("DB connection error:", err.message);
  });

// Global Error Middleware
app.use((err, req, res, next) => {

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format"
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: "Email already exists"
    });
  }

  res.status(500).json({
    message: "Internal Server Error"
  });

});