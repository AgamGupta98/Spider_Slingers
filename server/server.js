/* global process */
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { initDatabase, closeDatabase } from './database.js';
import recordRoutes from './routes/records.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Records API routes
app.use('/api', recordRoutes);

// Error handling middleware
app.use((err, req, res) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// Initialize database and start server
async function start() {
  try {
    await initDatabase();
    
    app.listen(PORT, () => {
      console.log(`🚀 One Smart Server running on http://localhost:${PORT}`);
      console.log(`📊 Real-time data collection active`);
      console.log(`📍 GPS tracking enabled`);
      console.log(`🚨 Emergency recording system operational`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏹️  Shutting down gracefully...');
  await closeDatabase();
  process.exit(0);
});

start();
