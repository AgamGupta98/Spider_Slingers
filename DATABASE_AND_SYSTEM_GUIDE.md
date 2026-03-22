# One Smart v2.0.0 - Complete Database & Real-time System Setup

This document provides complete setup and usage instructions for the new real-time data collection and database system for One Smart Emergency Management Application.

## 🎯 What's New in v2.0.0

### Real-time Data Collection
- **GPS Tracking**: Continuous location tracking stored in database
- **Emergency Recording**: All SOS calls automatically recorded with coordinates
- **Activity Logging**: Complete history of user activities and locations
- **System Analytics**: Real-time statistics and emergency response metrics

### Database System
- **SQLite Backend**: Local SQLite database for data persistence
- **6 Table Structure**: Emergencies, GPS logs, Issues, System events, Responses, Chat records
- **Indexed Queries**: Fast retrieval with optimized database indexes
- **RESTful API**: Complete API for data access and management

### Admin Dashboard
- **Emergency Records Page**: View all recorded emergencies with filtering and search
- **Real-time Metrics**: Active users, GPS records, open issues
- **Response Analytics**: Average resolution times and severity breakdown
- **Emergency Details**: GPS trail, responder info, and historical data

---

## 🚀 Running the System

### Prerequisites
- Node.js 16+ (already installed)
- npm (comes with Node.js)

### Start Backend Server (Terminal 1)

```bash
cd server
npm start

# Output should show:
# 🚀 One Smart Server running on http://localhost:5000
# 📊 Real-time data collection active
# 📍 GPS tracking enabled
# 🚨 Emergency recording system operational
```

**Development mode with auto-reload:**
```bash
npm run dev
```

### Start Frontend App (Terminal 2)

```bash
npm run dev

# Output should show:
# ➜  Local:   http://localhost:5176/
```

### Access the Application

**Citizen App:**
- URL: http://localhost:5176
- Login as Citizen
- GPS tracking auto-starts
- SOS button records emergencies to database

**Admin Dashboard:**
- URL: http://localhost:5176/admin
- Access Emergency Records: http://localhost:5176/admin/records
- View real-time analytics and emergency data

---

## 📊 Database Structure

### Table: `emergencies`
Stores all SOS calls and emergency reports.

```
Column          | Type    | Description
----------------+---------+----------------------------
id              | TEXT    | Unique UUID
userId          | TEXT    | Caller's user ID
userName        | TEXT    | Caller's name
userRole        | TEXT    | citizen|admin|responder
type            | TEXT    | SOS|Alert|Distress
severity        | TEXT    | critical|high|medium|low
latitude        | REAL    | GPS latitude
longitude       | REAL    | GPS longitude
location        | TEXT    | Address/location name
description     | TEXT    | Emergency details
status          | TEXT    | active|responding|resolved
responders      | INTEGER | Number assigned
createdAt       | TEXT    | ISO8601 timestamp
updatedAt       | TEXT    | Last update time
resolvedAt      | TEXT    | Resolution time (null if active)
notes           | TEXT    | Admin notes
```

### Table: `gpsLogs`
Tracks all user location data for activity tracking.

```
Column        | Type    | Description
--------------+---------+----------------------------
id            | TEXT    | Unique UUID
userId        | TEXT    | User ID
latitude      | REAL    | GPS latitude
longitude     | REAL    | GPS longitude
accuracy      | REAL    | GPS accuracy in meters
speed         | REAL    | User speed (km/h)
altitude      | REAL    | Height above sea level
location      | TEXT    | Location name
activityType  | TEXT    | movement|emergency|issue_report
timestamp     | TEXT    | When recorded
source        | TEXT    | device|emergency_triggered|etc
```

### Table: `issues`
Stores citizen complaints and problem reports.

```
Column      | Type    | Description
------------+---------+----------------------------
id          | TEXT    | Unique UUID
userId      | TEXT    | Reporter ID
userName    | TEXT    | Reporter name
category    | TEXT    | Issue type
description | TEXT    | Problem description
latitude    | REAL    | GPS latitude
longitude   | REAL    | GPS longitude
location    | TEXT    | Location name
status      | TEXT    | open|in-progress|resolved
priority    | TEXT    | low|medium|high
createdAt   | TEXT    | Report time
updatedAt   | TEXT    | Last update
resolvedAt  | TEXT    | Resolution time
```

### Table: `systemEvents`
Tracks all critical system alerts and events.

```
Column       | Type    | Description
-------------+---------+----------------------------
id           | TEXT    | Unique UUID
type         | TEXT    | EMERGENCY|ALERT|SYSTEM_EVENT
severity     | TEXT    | info|warning|critical
title        | TEXT    | Event title
description  | TEXT    | Event details
affectedUsers| INTEGER | Number of users impacted
location     | TEXT    | Location
latitude     | REAL    | GPS latitude
longitude    | REAL    | GPS longitude
createdAt    | TEXT    | When it happened
resolved     | BOOLEAN | 0=open, 1=resolved
```

### Table: `responses`
Tracks emergency responder actions and timelines.

```
Column        | Type    | Description
--------------+---------+----------------------------
id            | TEXT    | Unique UUID
emergencyId   | TEXT    | Emergency ID (foreign key)
responderId   | TEXT    | Responder's ID
responderName | TEXT    | Responder's name
responderType | TEXT    | ambulance|fire|police
arrivalTime   | TEXT    | When responder arrived
resolvedTime  | TEXT    | When issue resolved
notes         | TEXT    | Responder notes
createdAt     | TEXT    | When record created
```

### Table: `chatMessages`
Stores all chat and emergency communication records.

```
Column        | Type    | Description
--------------+---------+----------------------------
id            | TEXT    | Unique UUID
conversationId| TEXT    | Conversation group
senderId      | TEXT    | Message sender ID
senderName    | TEXT    | Sender's name
mode          | TEXT    | admin|ai|community
message       | TEXT    | Message content
voiceInput    | BOOLEAN | 0=text, 1=voice
attachments   | TEXT    | File attachments
createdAt     | TEXT    | When sent
readAt        | TEXT    | When read (null if unread)
```

---

## 🔌 API Endpoints Guide

### Emergency Management

**Record New Emergency**
```
POST http://localhost:5000/api/emergencies

{
  "userId": "citizen_Luv",
  "userName": "Luv",
  "userRole": "citizen",
  "type": "SOS",
  "severity": "high",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "location": "New Delhi",
  "description": "Medical emergency - critical condition"
}

Response:
{
  "success": true,
  "emergencyId": "uuid-here",
  "timestamp": "2025-03-22T10:30:00.000Z"
}
```

**Get All Emergencies**
```
GET http://localhost:5000/api/emergencies?status=active&limit=50&offset=0

Response:
{
  "emergencies": [...list of emergency objects...],
  "pagination": {
    "total": 150,
    "limit": 50,
    "offset": 0,
    "hasMore": true
  }
}
```

**Get Emergency Details with GPS Trail**
```
GET http://localhost:5000/api/emergencies/{emergencyId}

Response:
{
  "emergency": {...emergency object...},
  "responses": [...responder actions...],
  "gpsTrail": [...location history...]
}
```

**Update Emergency Status**
```
PUT http://localhost:5000/api/emergencies/{emergencyId}

{
  "status": "resolved",
  "notes": "Patient transported to hospital"
}
```

### GPS Logging

**Log GPS Location**
```
POST http://localhost:5000/api/gps-logs

{
  "userId": "citizen_Luv",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "accuracy": 45,
  "speed": 0,
  "altitude": 215,
  "location": "New Delhi",
  "activityType": "movement",
  "source": "device"
}
```

**Get User GPS Trail**
```
GET http://localhost:5000/api/gps-logs/{userId}?limit=50

Returns last 50 GPS locations for the user
```

### Analytics & Metrics

**Get Emergency Statistics**
```
GET http://localhost:5000/api/analytics/emergencies

Response:
{
  "totalEmergencies": 150,
  "byStatus": [
    { "status": "resolved", "count": 120 },
    { "status": "active", "count": 25 },
    { "status": "responding", "count": 5 }
  ],
  "bySeverity": [
    { "severity": "high", "count": 80 },
    { "severity": "medium", "count": 50 }
  ],
  "averageResolutionTimeMinutes": 45
}
```

**Get Activity Metrics**
```
GET http://localhost:5000/api/analytics/activity

Response:
{
  "activeUsersLastHour": 234,
  "totalGPSRecords": 15000,
  "openIssues": 42
}
```

---

## 💻 Frontend Integration

### Auto-Starting GPS Tracking

When a citizen logs in:
```javascript
// In CitizenDashboard.jsx
import DataCollectionService from '../services/DataCollectionService';

useEffect(() => {
  // GPS automatically starts tracking
  DataCollectionService.startGPSTracking('citizen_Luv', 30000);
  // Updates location every 30 seconds
}, []);
```

**GPS Status Indicator:**
```
📍 Real-time GPS tracking active - Data syncing to database
```

### Recording emergencies

When SOS button is pressed:
```javascript
// Automatically:
// 1. Captures current GPS location
// 2. Records emergency to backend
// 3. Stores in database with timestamp
// 4. Associates GPS trail with emergency

await DataCollectionService.recordEmergency({
  userId: 'citizen_Luv',
  userName: 'Luv',
  type: 'SOS',
  severity: 'high',
  description: 'Emergency SOS Alert'
});
```

### Admin Dashboard Features

**Emergency Records Page** (`/admin/records`)
- View all emergencies in real-time
- Filter by status (active/responding/resolved)
- Search by name, location, or description
- View statistics and metrics
- Click emergency to see:
  - Complete caller information
  - GPS coordinates where call came from
  - Timeline of events
  - Responder assignments
  - Associated GPS trail

---

## 📈 Data Flow Diagram

```
┌─────────────────┐
│   Citizen App   │
└────────┬────────┘
         │ SOS Button Pressed
         ▼
    ┌──────────────────┐
    │ CitizenDashboard │
    │ - Gets GPS coords │
    │ - Records SOS     │
    └────────┬─────────┘
             │
    ┌────────▼──────────┐
    │ DataCollection    │
    │ Service           │
    │ - Calls API       │
    │ - Sends data      │
    └────────┬──────────┘
             │ HTTP POST
             ▼
    ┌──────────────────────┐
    │  Express Backend     │
    │  (localhost:5000)    │
    │  Server Routes       │
    └────────┬─────────────┘
             │ Saves to DB
    ┌────────▼──────────┐
    │   SQLite DB       │
    │ (one-smart.db)    │
    │ - Emergencies     │
    │ - GPS Logs        │
    │ - Issues          │
    │ - System Events   │
    └───────────────────┘

└─────────────────┐
│   Admin App     │
└────────┬────────┘
         │ Clicks "Emergency Records"
         ▼
    ┌──────────────────────┐
    │ EmergencyRecords.jsx │
    │ Component            │
    └────────┬─────────────┘
             │
    ┌────────▼──────────┐
    │ DataCollection    │
    │ Service           │
    │ - Calls API       │
    │ - Fetch data      │
    └────────┬──────────┘
             │ HTTP GET
             ▼
    ┌──────────────────────┐
    │  Express Backend     │
    │  (localhost:5000)    │
    │  Analytics Routes    │
    └────────┬─────────────┘
             │ Query DB
    ┌────────▼──────────┐
    │   SQLite DB       │
    │ Returns records   │
    │ Returns metrics   │
    └───────────────────┘
             │
    ┌────────▼──────────┐
    │ Display on Admin  │
    │ Dashboard         │
    │ - Emergency List  │
    │ - Analytics       │
    │ - GPS Trail Map   │
    └───────────────────┘
```

---

## 🔑 Key Features Implemented

### ✅ Real-time GPS Tracking
- Automatically starts when citizen logs in
- Updates every 30 seconds
- Stores all locations in database
- Associated with activities

### ✅ Emergency Recording
- One-tap SOS button
- Captures GPS coordinates
- Records to database with timestamp
- Tracks response status

### ✅ Database Persistence
- SQLite for local development
- 6 tables with relationships
- Indexed queries for performance
- Automatic schema creation

### ✅ Admin Analytics
- Real-time emergency statistics
- Activity metrics (active users, GPS records)
- Emergency status breakdown
- Average response times

### ✅ Emergency Records Management
- View all recorded emergencies
- Filter and search capabilities
- Detailed emergency information
- GPS trail visualization
- Response history

---

## 📊 Sample Database Queries

### Get all emergencies in last 24 hours
```sql
SELECT * FROM emergencies 
WHERE datetime(createdAt) > datetime('now', '-1 day')
ORDER BY createdAt DESC;
```

### Get active emergencies sorted by severity
```sql
SELECT * FROM emergencies 
WHERE status = 'active' 
ORDER BY 
  CASE severity 
    WHEN 'critical' THEN 1
    WHEN 'high' THEN 2
    WHEN 'medium' THEN 3
    ELSE 4
  END;
```

### Get average resolution time
```sql
SELECT 
  AVG((julianday(resolvedAt) - julianday(createdAt)) * 24 * 60) as avg_minutes
FROM emergencies 
WHERE resolvedAt IS NOT NULL;
```

### Get GPS trail for user
```sql
SELECT * FROM gpsLogs 
WHERE userId = 'citizen_Luv' 
ORDER BY timestamp DESC 
LIMIT 50;
```

### Get emergency with all related data
```sql
SELECT 
  e.id, e.userName, e.location, e.latitude, e.longitude,
  e.createdAt, e.status, e.severity,
  COUNT(DISTINCT r.id) as responders,
  JSON_GROUP_ARRAY(r.responderName) as responder_names
FROM emergencies e
LEFT JOIN responses r ON e.id = r.emergencyId
WHERE e.id = 'emergency-uuid'
GROUP BY e.id;
```

---

## 🧪 Testing the System

### Test 1: Emergency Recording
1. Start both servers (backend on 5000, frontend on 5176)
2. Login as Citizen
3. Click SOS button
4. Check that emergency appears in `/admin/records`

### Test 2: GPS Tracking
1. Open browser dev console
2. Look for: "✅ GPS tracking started"
3. Allow location access
4. Check that location data is being logged

### Test 3: Analytics
1. Go to `/admin/records`
2. Check metric cards at top
3. Should show: active emergencies, active users, GPS records
4. View emergency details to see GPS trail

---

## 🔧 Troubleshooting

### Server won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill process if needed
taskkill /PID <pid> /F

# Try different port
PORT=5001 npm start
```

### GPS not working
- Check browser permissions for location access
- Allow notification pop-up appears
- Location services must be enabled on device

### Cannot connect to backend
- Ensure backend is running on port 5000
- Check firewall settings
- Verify no CORS errors in browser console

### Database locked error
- Usually means two servers are running
- Kill extra node processes
- Only run one server instance at a time

---

## 📱 File Structure

```
agmmmmmm/
├── server/                          # Backend
│   ├── server.js                   # Express app
│   ├── database.js                 # SQLite setup
│   ├── routes/
│   │   └── records.js              # API endpoints
│   ├── data/
│   │   └── one-smart.db            # Database file (auto-created)
│   ├── package.json
│   ├── .env
│   └── README.md
│
├── src/                             # Frontend
│   ├── services/
│   │   └── DataCollectionService.js # GPS & data API
│   ├── pages/
│   │   ├── CitizenDashboard.jsx    # With GPS tracking
│   │   ├── EmergencyRecords.jsx    # Admin emergency viewer
│   │   ├── AdminDashboard.jsx
│   │   └── ...
│   ├── components/
│   ├── App.jsx                     # Routes including /admin/records
│   └── ...
│
├── package.json                    # Frontend dependencies
├── vite.config.js                 # Frontend build config
└── ...
```

---

## 🎓 Learning Resources

For more information:
- SQLite Documentation: https://www.sqlite.org/docs.html
- Express.js Guide: https://expressjs.com/
- React Documentation: https://react.dev/
- Geolocation API: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API

---

## ✅ Checklist for Deployment

- [ ] Backend dependencies installed (`npm install` in server/)
- [ ] Frontend dependencies updated
- [ ] Environment variables set in `.env`
- [ ] Database schema created (automatic on first run)
- [ ] Both servers can start without errors
- [ ] GPS tracking starts automatically for citizens
- [ ] SOS button records to database
- [ ] Admin records page loads and shows emergencies
- [ ] Analytics metrics display correctly
- [ ] All API endpoints responding

---

**Version**: 2.0.0  
**Last Updated**: March 22, 2025  
**System Status**: ✅ Operational and Ready for Testing
