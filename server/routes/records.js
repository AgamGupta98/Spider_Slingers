import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from '../database.js';

const router = express.Router();
const db = () => getDatabase();

// ==================== EMERGENCY CALLS ====================

// Record a new emergency/SOS call
router.post('/emergencies', async (req, res) => {
  try {
    const {
      userId,
      userName,
      userRole = 'citizen',
      type = 'SOS',
      severity = 'high',
      latitude,
      longitude,
      location,
      description
    } = req.body;

    const id = uuidv4();
    const now = new Date().toISOString();

    await db().run(
      `INSERT INTO emergencies (id, userId, userName, userRole, type, severity, latitude, longitude, location, description, status, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, userName, userRole, type, severity, latitude, longitude, location, description, 'active', now, now]
    );

    // Also log GPS data
    await db().run(
      `INSERT INTO gpsLogs (id, userId, latitude, longitude, location, activityType, timestamp, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [uuidv4(), userId, latitude, longitude, location, 'emergency', now, 'emergency_triggered']
    );

    // Create system event
    await db().run(
      `INSERT INTO systemEvents (id, type, severity, title, description, affectedUsers, latitude, longitude, location, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [uuidv4(), 'EMERGENCY', severity, `${type} Call from ${userName}`, description, 1, latitude, longitude, location, now]
    );

    res.json({
      success: true,
      emergencyId: id,
      message: 'Emergency recorded successfully',
      timestamp: now
    });
  } catch (error) {
    console.error('Error recording emergency:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all emergencies (admin view)
router.get('/emergencies', async (req, res) => {
  try {
    const { status, limit = 100, offset = 0 } = req.query;
    
    let query = 'SELECT * FROM emergencies';
    let params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY createdAt DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const emergencies = await db().all(query, params);

    const totalQuery = status 
      ? 'SELECT COUNT(*) as count FROM emergencies WHERE status = ?'
      : 'SELECT COUNT(*) as count FROM emergencies';
    const { count } = await db().get(totalQuery, status ? [status] : []);

    res.json({
      emergencies,
      pagination: {
        total: count,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: (parseInt(offset) + parseInt(limit)) < count
      }
    });
  } catch (error) {
    console.error('Error fetching emergencies:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get emergency details
router.get('/emergencies/:id', async (req, res) => {
  try {
    const emergency = await db().get(
      'SELECT * FROM emergencies WHERE id = ?',
      [req.params.id]
    );

    if (!emergency) {
      return res.status(404).json({ error: 'Emergency not found' });
    }

    // Get responses
    const responses = await db().all(
      'SELECT * FROM responses WHERE emergencyId = ? ORDER BY createdAt DESC',
      [req.params.id]
    );

    // Get GPS trail
    const gpsTrail = await db().all(
      'SELECT * FROM gpsLogs WHERE userId = ? AND timestamp >= ? ORDER BY timestamp DESC LIMIT 20',
      [emergency.userId, emergency.createdAt]
    );

    res.json({
      emergency,
      responses,
      gpsTrail
    });
  } catch (error) {
    console.error('Error fetching emergency:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update emergency status
router.put('/emergencies/:id', async (req, res) => {
  try {
    const { status, notes } = req.body;
    const now = new Date().toISOString();

    const updateData = { updatedAt: now };
    if (status) {
      updateData.status = status;
      if (status === 'resolved') {
        updateData.resolvedAt = now;
      }
    }
    if (notes) {
      updateData.notes = notes;
    }

    const updates = Object.keys(updateData).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updateData);
    values.push(req.params.id);

    await db().run(
      `UPDATE emergencies SET ${updates} WHERE id = ?`,
      values
    );

    res.json({ success: true, message: 'Emergency updated' });
  } catch (error) {
    console.error('Error updating emergency:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== GPS LOGGING ====================

// Log GPS data
router.post('/gps-logs', async (req, res) => {
  try {
    const {
      userId,
      latitude,
      longitude,
      accuracy,
      speed,
      altitude,
      location,
      activityType = 'movement',
      source = 'device'
    } = req.body;

    const id = uuidv4();
    const timestamp = new Date().toISOString();

    await db().run(
      `INSERT INTO gpsLogs (id, userId, latitude, longitude, accuracy, speed, altitude, location, activityType, timestamp, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, latitude, longitude, accuracy, speed, altitude, location, activityType, timestamp, source]
    );

    res.json({
      success: true,
      logId: id,
      timestamp
    });
  } catch (error) {
    console.error('Error logging GPS data:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get GPS trail for a user
router.get('/gps-logs/:userId', async (req, res) => {
  try {
    const { limit = 50, startDate, endDate } = req.query;
    
    let query = 'SELECT * FROM gpsLogs WHERE userId = ?';
    let params = [req.params.userId];

    if (startDate) {
      query += ' AND timestamp >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND timestamp <= ?';
      params.push(endDate);
    }

    query += ' ORDER BY timestamp DESC LIMIT ?';
    params.push(parseInt(limit));

    const logs = await db().all(query, params);

    res.json({ gpsLogs: logs });
  } catch (error) {
    console.error('Error fetching GPS logs:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== ISSUES/COMPLAINTS ====================

// Record a new issue
router.post('/issues', async (req, res) => {
  try {
    const {
      userId,
      userName,
      category,
      description,
      latitude,
      longitude,
      location,
      priority = 'medium'
    } = req.body;

    const id = uuidv4();
    const now = new Date().toISOString();

    await db().run(
      `INSERT INTO issues (id, userId, userName, category, description, latitude, longitude, location, priority, status, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, userId, userName, category, description, latitude, longitude, location, priority, 'open', now, now]
    );

    res.json({
      success: true,
      issueId: id,
      timestamp: now
    });
  } catch (error) {
    console.error('Error recording issue:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get all issues (admin view)
router.get('/issues', async (req, res) => {
  try {
    const { status, category, limit = 100, offset = 0 } = req.query;
    
    let query = 'SELECT * FROM issues WHERE 1=1';
    let params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY createdAt DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const issues = await db().all(query, params);
    const { count } = await db().get('SELECT COUNT(*) as count FROM issues');

    res.json({
      issues,
      pagination: { total: count, limit: parseInt(limit), offset: parseInt(offset) }
    });
  } catch (error) {
    console.error('Error fetching issues:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== SYSTEM ANALYTICS ====================

// Get emergency statistics
router.get('/analytics/emergencies', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Total emergencies
    const totalEmergencies = await db().get(
      'SELECT COUNT(*) as count FROM emergencies'
    );

    // By status
    const byStatus = await db().all(
      'SELECT status, COUNT(*) as count FROM emergencies GROUP BY status'
    );

    // By severity
    const bySeverity = await db().all(
      'SELECT severity, COUNT(*) as count FROM emergencies GROUP BY severity'
    );

    // Average response time (if available)
    const avgResponseTime = await db().get(
      `SELECT AVG(julianday(resolvedAt) - julianday(createdAt)) * 24 * 60 as avgMinutes 
       FROM emergencies WHERE resolvedAt IS NOT NULL`
    );

    res.json({
      totalEmergencies: totalEmergencies.count,
      byStatus,
      bySeverity,
      averageResolutionTimeMinutes: avgResponseTime.avgMinutes ? Math.round(avgResponseTime.avgMinutes) : null
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get activity metrics
router.get('/analytics/activity', async (req, res) => {
  try {
    const activeCitizens = await db().get(
      'SELECT COUNT(DISTINCT userId) as count FROM gpsLogs WHERE timestamp >= datetime("now", "-1 hour")'
    );

    const totalGPSLocations = await db().get(
      'SELECT COUNT(*) as count FROM gpsLogs'
    );

    const issuesCount = await db().get(
      'SELECT COUNT(*) as count FROM issues WHERE status = "open"'
    );

    res.json({
      activeUsersLastHour: activeCitizens.count,
      totalGPSRecords: totalGPSLocations.count,
      openIssues: issuesCount.count
    });
  } catch (error) {
    console.error('Error fetching activity metrics:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
