# One Smart Backend - Real-time Data Collection System

A comprehensive backend system for collecting, storing, and analyzing real-time emergency and GPS data for the One Smart city management application.

## 🚀 Features

- **Real-time GPS Tracking**: Continuous location tracking with database storage
- **Emergency Call Recording**: Record and manage emergency SOS calls with GPS coordinates
- **Issue/Complaint Logging**: Track citizen-reported problems and issues
- **System Event Monitoring**: Log and track all critical system events
- **Response Management**: Track emergency responder actions and timelines
- **Analytics Dashboard**: Real-time statistics and metrics
- **Database Persistence**: SQLite database with indexed queries for fast retrieval

## 📋 Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
cd server
npm install
```

### Running the Backend

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## 📊 Database Schema

### Emergencies Table
Stores all SOS calls and emergency reports with GPS location data.

```sql
CREATE TABLE emergencies (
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
);
```

**Fields:**
- `id`: Unique emergency ID (UUID)
- `userId`: ID of person reporting emergency
- `userName`: Name of person reporting
- `severity`: critical|high|medium|low
- `latitude/longitude`: GPS coordinates at time of emergency
- `location`: Address or location name
- `status`: active|responding|resolved
- `responders`: Number of responders assigned
- `resolvedAt`: When emergency was resolved (null if still active)

### GPS Logs Table
Records all GPS location tracking data for users.

```sql
CREATE TABLE gpsLogs (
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
);
```

**Activity Types:**
- `movement`: Regular user movement
- `emergency`: GPS captured during emergency
- `user_movement`: Manual GPS check
- `issue_report`: Location when reporting issue

### Issues Table
Stores citizen-reported problems and complaints.

```sql
CREATE TABLE issues (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  userName TEXT,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  latitude REAL,
  longitude REAL,
  location TEXT,
  status TEXT DEFAULT 'open',
  priority TEXT DEFAULT 'medium',
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  resolvedAt TEXT
);
```

### System Events Table
Tracks all critical system events and alerts.

```sql
CREATE TABLE systemEvents (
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
  resolved BOOLEAN DEFAULT 0
);
```

### Responses Table
Tracks emergency responder actions and timelines.

```sql
CREATE TABLE responses (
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
);
```

## 🔌 API Endpoints

### Health Check
```
GET /api/health
```
Returns server status and timestamp.

### Emergency Management

**Record Emergency**
```
POST /api/emergencies

Body:
{
  userId: "citizen_123",
  userName: "John Doe",
  userRole: "citizen",
  type: "SOS",
  severity: "high",
  latitude: 28.6139,
  longitude: 77.2090,
  location: "New Delhi",
  description: "Medical Emergency"
}
```

**Get All Emergencies**
```
GET /api/emergencies?status=active&limit=50&offset=0
```

Query parameters:
- `status`: Filter by status (active|responding|resolved)
- `limit`: Number of records (default: 100)
- `offset`: Pagination offset (default: 0)

**Get Emergency Details**
```
GET /api/emergencies/{id}
```
Returns emergency with GPS trail and responses.

**Update Emergency Status**
```
PUT /api/emergencies/{id}

Body:
{
  status: "resolved",
  notes: "Treated and discharged successfully"
}
```

### GPS Logging

**Log GPS Data**
```
POST /api/gps-logs

Body:
{
  userId: "citizen_123",
  latitude: 28.6139,
  longitude: 77.2090,
  accuracy: 50,
  speed: 20,
  altitude: 200,
  location: "New Delhi",
  activityType: "movement",
  source: "device"
}
```

**Get User GPS Trail**
```
GET /api/gps-logs/{userId}?limit=50&startDate=2024-03-20
```

### Issues/Complaints

**Report Issue**
```
POST /api/issues

Body:
{
  userId: "citizen_123",
  userName: "John Doe",
  category: "pothole",
  description: "Deep pothole on Main Street",
  latitude: 28.6139,
  longitude: 77.2090,
  location: "Main Street",
  priority: "high"
}
```

**Get All Issues**
```
GET /api/issues?status=open&category=pothole&limit=50
```

### Analytics

**Get Emergency Analytics**
```
GET /api/analytics/emergencies
```

Returns:
```json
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
GET /api/analytics/activity
```

Returns:
```json
{
  "activeUsersLastHour": 234,
  "totalGPSRecords": 15000,
  "openIssues": 42
}
```

## 🔄 Real-time Integration

The frontend communicates with the backend via REST APIs. Key integration points:

### Frontend DataCollectionService
Located at: `src/services/DataCollectionService.js`

Methods:
- `startGPSTracking(userId)` - Start continuous GPS tracking
- `stopGPSTracking()` - Stop GPS tracking
- `recordEmergency(emergencyData)` - Record SOS call
- `reportIssue(issueData)` - Report citizen issue
- `getEmergencyAnalytics()` - Fetch statistics
- `getAllEmergencies(status, limit, offset)` - Fetch emergency list

### Example Usage in Components

```javascript
import DataCollectionService from '@/services/DataCollectionService';

// Start GPS tracking
DataCollectionService.startGPSTracking('user_123');

// Record emergency
await DataCollectionService.recordEmergency({
  userId: 'user_123',
  userName: 'John',
  type: 'SOS',
  severity: 'high',
  description: 'Medical emergency'
});

// Get analytics
const analytics = await DataCollectionService.getEmergencyAnalytics();
```

## 📈 Performance & Optimization

### Indexes
Database indexes are created for:
- Emergency user ID and status queries
- GPS log user ID and timestamp queries
- Issue user ID and status queries
- System event type queries

### Query Optimization
- Returned: Limited result sets with pagination
- Aggregation: Pre-calculated analytics queries
- Filtering: Indexed WHERE clauses

## 🔒 Security Considerations

For production deployment:
1. Add authentication/authorization
2. Validate all input data
3. Implement rate limiting
4. Use HTTPS for all connections
5. Add request logging and monitoring
6. Encrypt sensitive data
7. Regular database backups

## 📊 Database Location

SQLite database file:
```
./data/one-smart.db
```

This file is created automatically on first server startup.

## 🧪 Testing the API

You can test the API endpoints using cURL, Postman, or any HTTP client:

```bash
# Check server health
curl http://localhost:5000/api/health

# Get all emergencies
curl http://localhost:5000/api/emergencies

# Create new emergency
curl -X POST http://localhost:5000/api/emergencies \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user_123",
    "userName": "Test User",
    "type": "SOS",
    "severity": "high",
    "latitude": 28.6139,
    "longitude": 77.2090,
    "description": "Test emergency"
  }'
```

## 🐛 Troubleshooting

### Database Lock Issues
If you see "database is locked" errors:
1. Ensure only one server instance is running
2. Close any database explorers
3. Check for stale processes: `lsof | grep one-smart.db`

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <pid> /F
```

### GPS Data Not Logging
- Check browser geolocation permissions
- Verify frontend is calling DataCollectionService
- Check for CORS issues in browser console

## 📚 Architecture

```
server/
├── server.js                 # Express app entry point
├── database.js              # SQLite setup and schema
├── routes/
│   └── records.js           # API endpoints
├── data/
│   └── one-smart.db         # SQLite database
├── package.json
└── .env
```

## 🚀 Deployment

For production:

1. **Environment Variables**
   ```bash
   PORT=8000
   NODE_ENV=production
   DB_PATH=/var/lib/one-smart/data.db
   ```

2. **Process Manager** (PM2)
   ```bash
   pm2 start server.js --name "one-smart-api"
   ```

3. **Logging & Monitoring**
   - Add Winston or Morgan for request logging
   - Monitor database size and performance
   - Set up alerts for failures

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API error responses
3. Check server logs for detailed errors

---

**Version**: 2.0.0  
**Last Updated**: March 2025  
**Status**: Production Ready
