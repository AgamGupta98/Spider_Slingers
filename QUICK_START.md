# 🚀 One Smart v2.0.0 - Quick Start Guide

Complete guide to start using the new Real-time Data Collection and Database System.

## ⚡ 5-Minute Quick Setup

### Step 1: Install Backend Dependencies (2 min)
```bash
cd server
npm install
```

### Step 2: Start Backend Server (Terminal 1)
```bash
npm start
```

Expected output:
```
🚀 One Smart Server running on http://localhost:5000
📊 Real-time data collection active
📍 GPS tracking enabled
🚨 Emergency recording system operational
```

### Step 3: Start Frontend Dev Server (Terminal 2)
```bash
npm run dev
```

Expected output:
```
➜  Local:   http://localhost:5176/
```

### Step 4: Access the Application
- **Citizen App**: http://localhost:5176
- **Admin Dashboard**: http://localhost:5176/admin
- **Emergency Records**: http://localhost:5176/admin/records

Done! ✅ The system is now running.

---

## 🎯 Core Features Overview

### For Citizens
✅ **Automatic GPS Tracking**
- Starts when you login
- Updates every 30 seconds
- Shows green indicator: "📍 Real-time GPS tracking active"

✅ **One-Tap Emergency (SOS)**
- Click the large red SOS button
- Captures your GPS location automatically
- Records to database with your location
- Sends alert to admin

### For Admins
✅ **View All Emergencies**
- Go to `/admin/records`
- See real-time statistics
- Filter by status (active/resolved)
- Search by name or location

✅ **View Emergency Map**
- Visual map of all emergency locations
- Color-coded by severity (red=critical, orange=high)
- Zoom controls to see details

✅ **Detailed Emergency Info**
- Click any emergency
- View caller information
- See GPS coordinates
- View location history
- Check responder status

---

## 📊 What's Stored in Database

### When you press SOS:
1. ✅ Your name and ID
2. ✅ Your exact GPS coordinates
3. ✅ Your location address
4. ✅ Time of emergency
5. ✅ Severity level
6. ✅ Status tracking (active/responding/resolved)

### GPS Tracking Every 30 Seconds:
1. ✅ Your current location
2. ✅ Accuracy of GPS
3. ✅ Your speed
4. ✅ Altitude
5. ✅ Activity type (movement, emergency, etc)

### Access from Admin Dashboard:
1. ✅ View all recorded emergencies
2. ✅ See real-time statistics
3. ✅ View emergency location map
4. ✅ Track response times
5. ✅ View GPS trail history

---

## 🔑 Key Endpoints

All running on backend at `http://localhost:5000/api`:

```
GET  /health                        # Check server status
GET  /emergencies                   # Get all emergencies
POST /emergencies                   # Record new emergency
GET  /emergencies/{id}              # Get details
PUT  /emergencies/{id}              # Update status

POST /gps-logs                      # Log GPS location
GET  /gps-logs/{userId}             # Get user location history

POST /issues                        # Report problem
GET  /issues                        # Get all reports

GET  /analytics/emergencies         # Get statistics
GET  /analytics/activity            # Get metrics
```

---

## 📊 Database Structure (SQLite)

Located at: `server/data/one-smart.db`

**6 Main Tables:**

1. **emergencies** - SOS calls and emergencies
   - ID, User, Location, GPS, Status, Severity, Responders

2. **gpsLogs** - Location history
   - User ID, Latitude, Longitude, Accuracy, Timestamp

3. **issues** - Citizen complaints
   - ID, User, Category, Location, Status, Priority

4. **systemEvents** - System alerts
   - Type, Severity, Title, Location, Timestamp

5. **responses** - Responder actions
   - Emergency ID, Responder, Arrival Time, Notes

6. **chatMessages** - Communication history
   - Conversation ID, Sender, Message, Timestamp

---

## 🧪 Test the System

### Test 1: Record an Emergency
1. Go to http://localhost:5176
2. Login as Citizen
3. See GPS indicator: "📍 Real-time GPS tracking active"
4. Click big red SOS button
5. Allow browser location access
6. Go to http://localhost:5176/admin/records
7. **Result**: Your emergency appears in the list! ✅

### Test 2: View Emergency Map
1. On Emergency Records page
2. Scroll to "🗺️ Emergency Locations" section
3. See visual map with red pins
4. Use zoom buttons to see details
5. **Result**: Locations are plotted on map! ✅

### Test 3: Check Analytics
1. On Emergency Records page
2. Look at top cards: "Active Emergencies", "Active Users (1h)", "GPS Records"
3. **Result**: Real stats are displayed! ✅

### Test 4: Search and Filter
1. On Emergency Records page
2. Type name in search box
3. Click filter buttons (All/Active/Resolved)
4. **Result**: List updates in real-time! ✅

---

## ✅ System Checklist

- [ ] Backend installed and running on port 5000
- [ ] Frontend running on port 5176
- [ ] GPS tracking active (green indicator visible)
- [ ] SOS button works
- [ ] Emergency appears in admin records
- [ ] Analytics metrics display correctly
- [ ] Emergency map shows pins
- [ ] Search and filter work

---

**Version**: 2.0.0  
**Status**: ✅ Ready to Use  
**Last Updated**: March 22, 2025

🎉 **Enjoy using One Smart v2.0.0 with Real-time Data Collection!**
```bash
npm run dev
```
The app will be available at: **http://localhost:5173**

### 3. Log In
Choose one of the following:

**Citizen Account:**
- ID: `citizen_Luv`
- Password: `password123`

**Admin Account:**
- ID: `admin_HQ`
- Password: `password123`

### 4. Try the Chat Bot

Once logged in, you'll see a **chat button** in the bottom-right corner (floating message icon).

#### How to Use Chat:
1. **Click the chat button** - The chat panel will expand
2. **Select a chat mode:**
   - 👨‍💼 **Admin Support** - Chat with our support team
   - ⚡ **AI Assistant** - Get instant responses from our AI
   - 👥 **Community** - Connect with other citizens

3. **Send a message:**
   - Type in the text field and press Send, or
   - Click the microphone button for voice input

4. **View responses:**
   - Messages appear instantly
   - Replies come automatically
   - Check timestamps for message timing

### 5. Features to Explore

**Voice Input:**
- Click the microphone button in the chat
- Speak your message
- The text will be transcribed into the input field

**Admin Mode:**
- Type: "Thank you for helping"
- The admin will respond to your message

**AI Mode:**
- Try these keywords: emergency, water leak, traffic, power, safety, status
- The AI will provide contextual responses

**Community Mode:**
- Post your concerns and other citizens will respond

**Unread Badges:**
- When you switch chat modes, new messages appear as unread
- The count shows in red badges

### 6. Build for Production

To create a production build:
```bash
npm run build
```

This generates optimized files in the `dist/` folder.

## Troubleshooting

**Chat not appearing?**
- Make sure you've logged in successfully
- Check that the browser console has no errors (F12 → Console)
- Try refreshing the page

**Voice input not working?**
- Check that your browser supports Web Speech API (Chrome, Edge, Safari)
- Make sure microphone permissions are granted
- Try Firefox or another Chromium-based browser

**Messages not sending?**
- Ensure the text field has content
- Check that you've selected a chat mode
- Verify the dev server is still running

**Style issues?**
- Clear browser cache (Ctrl+Shift+Delete / Cmd+Shift+Delete)
- Try a different browser

## Additional Resources

- **Implementation Summary:** See `IMPLEMENTATION_SUMMARY.md`
- **Code Documentation:** Comments in component files
- **Integration Test:** Run `INTEGRATION_TEST.js` in browser console

## Support

For questions or issues:
1. Check the `IMPLEMENTATION_SUMMARY.md` for detailed technical information
2. Review component source code comments
3. Check browser console for error messages

---

**Version:** 2.0.0  
**Last Updated:** March 22, 2026
