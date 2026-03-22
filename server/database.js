import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let db = null;

export async function initDatabase() {
  try {
    db = await open({
      filename: path.join(__dirname, '../data/one-smart.db'),
      driver: sqlite3.Database
    });

    // Enable foreign keys
    await db.exec('PRAGMA foreign_keys = ON');

    // Create tables
    await createTables();
    
    console.log('✅ Database initialized successfully');
    return db;
  } catch (error) {
    console.error('❌ Database initialization error:', error);
    throw error;
  }
}

async function createTables() {
  // Emergency/SOS Calls Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS emergencies (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      userName TEXT,
      userRole TEXT DEFAULT 'citizen',
      type TEXT DEFAULT 'SOS',
      severity TEXT DEFAULT 'high',
      latitude REAL,
      longitude REAL,
      location TEXT,
      description TEXT,
      status TEXT DEFAULT 'active',
      responders INTEGER DEFAULT 0,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      resolvedAt TEXT,
      notes TEXT
    )
  `);

  // GPS Activity Logs Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS gpsLogs (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      accuracy REAL,
      speed REAL,
      altitude REAL,
      location TEXT,
      activityType TEXT DEFAULT 'movement',
      timestamp TEXT NOT NULL,
      source TEXT DEFAULT 'device'
    )
  `);

  // Citizen Issues/Complaints Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS issues (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      userName TEXT,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      latitude REAL,
      longitude REAL,
      location TEXT,
      imageUrl TEXT,
      status TEXT DEFAULT 'open',
      priority TEXT DEFAULT 'medium',
      attachments TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      resolvedAt TEXT
    )
  `);

  // System Events/Alerts Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS systemEvents (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      severity TEXT DEFAULT 'info',
      title TEXT NOT NULL,
      description TEXT,
      affectedUsers INTEGER,
      location TEXT,
      latitude REAL,
      longitude REAL,
      createdAt TEXT NOT NULL,
      resolved BOOLEAN DEFAULT 0,
      resolvedAt TEXT
    )
  `);

  // Response Records Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS responses (
      id TEXT PRIMARY KEY,
      emergencyId TEXT NOT NULL,
      responderId TEXT NOT NULL,
      responderName TEXT,
      responderType TEXT,
      arrivalTime TEXT,
      resolvedTime TEXT,
      notes TEXT,
      createdAt TEXT NOT NULL,
      FOREIGN KEY (emergencyId) REFERENCES emergencies(id)
    )
  `);

  // Chat/Message Records Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS chatMessages (
      id TEXT PRIMARY KEY,
      conversationId TEXT NOT NULL,
      senderId TEXT,
      senderName TEXT,
      mode TEXT DEFAULT 'ai',
      message TEXT NOT NULL,
      voiceInput BOOLEAN DEFAULT 0,
      attachments TEXT,
      createdAt TEXT NOT NULL,
      readAt TEXT
    )
  `);

  // Dashboard Metrics Table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS metrics (
      id TEXT PRIMARY KEY,
      metricType TEXT NOT NULL,
      value REAL,
      label TEXT,
      timestamp TEXT NOT NULL,
      location TEXT
    )
  `);

  // Create indexes for faster queries
  await db.exec(`
    CREATE INDEX IF NOT EXISTS idx_emergencies_userId ON emergencies(userId);
    CREATE INDEX IF NOT EXISTS idx_emergencies_status ON emergencies(status);
    CREATE INDEX IF NOT EXISTS idx_emergencies_createdAt ON emergencies(createdAt);
    CREATE INDEX IF NOT EXISTS idx_gpsLogs_userId ON gpsLogs(userId);
    CREATE INDEX IF NOT EXISTS idx_gpsLogs_timestamp ON gpsLogs(timestamp);
    CREATE INDEX IF NOT EXISTS idx_issues_userId ON issues(userId);
    CREATE INDEX IF NOT EXISTS idx_issues_status ON issues(status);
    CREATE INDEX IF NOT EXISTS idx_systemEvents_type ON systemEvents(type);
  `);

  console.log('✅ All tables created successfully');
}

export function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

export async function closeDatabase() {
  if (db) {
    await db.close();
    console.log('✅ Database connection closed');
  }
}
