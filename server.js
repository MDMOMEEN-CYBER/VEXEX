const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const transactionRoutes = require('./routes/transactions');
const veinRoutes = require('./routes/vein');

const app = express();
app.use(cors());
app.use(express.json());

// API Request Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Connect strictly to MongoDB
connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/vein', veinRoutes);

app.get('/', (req, res) => {
  res.json({
    status: "success",
    message: "VEXEX API Running"
  });
});

// Global Error Handler to prevent crashes
app.use((err, req, res, next) => {
  console.error(`[Unhandled Error] ${err.message}`, err.stack);
  res.status(500).json({ error: 'Internal server error occurred.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`VEXEX Backend running on port ${PORT}`));
