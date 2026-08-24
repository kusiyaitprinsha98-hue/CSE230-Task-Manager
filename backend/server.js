const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));

// Database Connection & Server Start
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/taskmanager';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('[Database]: Connected successfully to MongoDB');
    app.listen(PORT, () => {
      console.log(`[Server]: Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('[Database Error]:', err.message);
  });