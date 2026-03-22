// Real-time GPS and Emergency Data Collection Service
// Handles all data collection and sends to backend

const API_BASE = 'http://localhost:5000/api';

export class DataCollectionService {
  static watchId = null;
  static isTracking = false;

  // ==================== GPS TRACKING ====================

  /**
   * Start continuous GPS tracking
   * @param {string} userId - User ID
   * @param {number} interval - Polling interval in seconds (default: 30s)
   */
  static startGPSTracking(userId, interval = 30000) {
    if (this.isTracking) {
      console.log('GPS tracking already active');
      return;
    }

    this.isTracking = true;
    console.log('🎯 Starting GPS tracking...');

    // Initial location
    this.captureLocation(userId, 'user_movement');

    // Continuous tracking using watchPosition
    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy, altitude, heading, speed } = position.coords;
        this.logGPSData(userId, {
          latitude,
          longitude,
          accuracy,
          speed,
          altitude,
          activityType: 'movement',
          source: 'device'
        });
      },
      (error) => {
        console.warn('GPS tracking error:', error.message);
        // Try again in 10 seconds
        setTimeout(() => this.captureLocation(userId), 10000);
      },
      {
        enableHighAccuracy: true,
        timeout: interval,
        maximumAge: 0
      }
    );

    console.log('✅ GPS tracking started');
  }

  /**
   * Stop GPS tracking
   */
  static stopGPSTracking() {
    if (this.watchId !== null) {
      navigator.geolocation.clearWatch(this.watchId);
      this.isTracking = false;
      console.log('⏹️ GPS tracking stopped');
    }
  }

  /**
   * Capture single location
   * @param {string} userId - User ID
   * @param {string} activityType - Type of activity
   */
  static async captureLocation(userId, activityType = 'manual_check') {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude, accuracy, altitude } = position.coords;
          this.logGPSData(userId, {
            latitude,
            longitude,
            accuracy,
            altitude,
            activityType,
            source: 'device'
          }).then(resolve).catch(reject);
        },
        (error) => {
          console.error('Location capture error:', error);
          reject(error);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  /**
   * Log GPS data to backend
   */
  static async logGPSData(userId, data) {
    try {
      const response = await fetch(`${API_BASE}/gps-logs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          ...data,
          location: await this.getLocationName(data.latitude, data.longitude)
        })
      });

      if (!response.ok) {
        throw new Error(`GPS log failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('📍 GPS data logged:', result.logId);
      return result;
    } catch (error) {
      console.error('Error logging GPS data:', error);
      throw error;
    }
  }

  // ==================== EMERGENCY RECORDING ====================

  /**
   * Record an emergency/SOS call
   * @param {object} emergencyData - Emergency details
   */
  static async recordEmergency(emergencyData) {
    try {
      // Get current location first
      const location = await this.captureLocation(emergencyData.userId, 'emergency');
      
      const response = await fetch(`${API_BASE}/emergencies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...emergencyData,
          latitude: location.latitude,
          longitude: location.longitude,
          location: await this.getLocationName(location.latitude, location.longitude)
        })
      });

      if (!response.ok) {
        throw new Error(`Emergency recording failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('🚨 Emergency recorded:', result.emergencyId);
      return result;
    } catch (error) {
      console.error('Error recording emergency:', error);
      throw error;
    }
  }

  /**
   * Update emergency status
   */
  static async updateEmergencyStatus(emergencyId, status, notes = '') {
    try {
      const response = await fetch(`${API_BASE}/emergencies/${emergencyId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, notes })
      });

      if (!response.ok) {
        throw new Error(`Update failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('✅ Emergency status updated:', status);
      return result;
    } catch (error) {
      console.error('Error updating emergency:', error);
      throw error;
    }
  }

  /**
   * Get emergency details with GPS trail
   */
  static async getEmergencyDetails(emergencyId) {
    try {
      const response = await fetch(`${API_BASE}/emergencies/${emergencyId}`);

      if (!response.ok) {
        throw new Error(`Fetch failed: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching emergency:', error);
      throw error;
    }
  }

  // ==================== ISSUE REPORTING ====================

  /**
   * Record a citizen issue/complaint
   */
  static async reportIssue(issueData) {
    try {
      const location = await this.captureLocation(issueData.userId, 'issue_report');

      const response = await fetch(`${API_BASE}/issues`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...issueData,
          latitude: location.latitude,
          longitude: location.longitude,
          location: await this.getLocationName(location.latitude, location.longitude)
        })
      });

      if (!response.ok) {
        throw new Error(`Issue report failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('📢 Issue reported:', result.issueId);
      return result;
    } catch (error) {
      console.error('Error reporting issue:', error);
      throw error;
    }
  }

  // ==================== ADMIN ANALYTICS ====================

  /**
   * Get emergency statistics
   */
  static async getEmergencyAnalytics() {
    try {
      const response = await fetch(`${API_BASE}/analytics/emergencies`);
      if (!response.ok) throw new Error('Analytics fetch failed');
      return await response.json();
    } catch (error) {
      console.error('Error fetching analytics:', error);
      throw error;
    }
  }

  /**
   * Get activity metrics
   */
  static async getActivityMetrics() {
    try {
      const response = await fetch(`${API_BASE}/analytics/activity`);
      if (!response.ok) throw new Error('Metrics fetch failed');
      return await response.json();
    } catch (error) {
      console.error('Error fetching metrics:', error);
      throw error;
    }
  }

  /**
   * Get all emergencies (paginated)
   */
  static async getAllEmergencies(status = null, limit = 50, offset = 0) {
    try {
      let url = `${API_BASE}/emergencies?limit=${limit}&offset=${offset}`;
      if (status) url += `&status=${status}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Fetch failed');
      return await response.json();
    } catch (error) {
      console.error('Error fetching emergencies:', error);
      throw error;
    }
  }

  /**
   * Get GPS trail for a user
   */
  static async getUserGPSTrail(userId, limit = 50, startDate = null) {
    try {
      let url = `${API_BASE}/gps-logs/${userId}?limit=${limit}`;
      if (startDate) url += `&startDate=${startDate}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Fetch failed');
      return await response.json();
    } catch (error) {
      console.error('Error fetching GPS trail:', error);
      throw error;
    }
  }

  // ==================== UTILITY FUNCTIONS ====================

  /**
   * Get location name from coordinates (mock - can be enhanced with geocoding API)
   */
  static async getLocationName(latitude, longitude) {
    // Mock location names for common areas
    const locations = {
      '28.6139': 'New Delhi',
      '28.7041': 'North Delhi',
      '28.5721': 'South Delhi',
      '28.6330': 'Central Delhi'
    };

    const latKey = latitude.toFixed(2);
    return locations[latKey] || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
  }

  /**
   * Calculate distance between two coordinates (Haversine formula)
   */
  static calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
  }

  /**
   * Format emergency data for display
   */
  static formatEmergencyData(emergency) {
    return {
      ...emergency,
      createdAtFormatted: new Date(emergency.createdAt).toLocaleString(),
      updatedAtFormatted: new Date(emergency.updatedAt).toLocaleString(),
      distanceFromOrigin: emergency.latitude && emergency.longitude ? 'Tracked' : 'N/A'
    };
  }
}

// Export for use in components
export default DataCollectionService;
