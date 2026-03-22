import { useState, useEffect, useCallback } from 'react';
import { AlertCircle, MapPin, Clock, Users, TrendingUp, Filter, Search } from 'lucide-react';
import DataCollectionService from '../services/DataCollectionService';
import EmergencyMap from '../components/EmergencyMap';
import './EmergencyRecords.css';

export default function EmergencyRecords() {
  const [emergencies, setEmergencies] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmergency, setSelectedEmergency] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Fetch all data in parallel
      const [eData, aData, mData] = await Promise.all([
        DataCollectionService.getAllEmergencies(filter === 'all' ? null : filter),
        DataCollectionService.getEmergencyAnalytics(),
        DataCollectionService.getActivityMetrics()
      ]);

      setEmergencies(eData.emergencies || []);
      setAnalytics(aData);
      setMetrics(mData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadData();
    // Refresh data every 30 seconds for real-time updates
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, [loadData]);

  const filteredEmergencies = emergencies.filter(e => {
    const searchLower = searchTerm.toLowerCase();
    return (
      e.userName?.toLowerCase().includes(searchLower) ||
      e.location?.toLowerCase().includes(searchLower) ||
      e.description?.toLowerCase().includes(searchLower)
    );
  });

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#ff0000';
      case 'high': return '#ff6600';
      case 'medium': return '#ffaa00';
      default: return '#00aa00';
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { label: '🔴 Active', color: '#ff3333' },
      responding: { label: '🟡 Responding', color: '#ffaa00' },
      resolved: { label: '🟢 Resolved', color: '#00aa00' }
    };
    return badges[status] || badges.active;
  };

  return (
    <div className="emergency-records-container">
      {/* Header */}
      <div className="records-header">
        <div>
          <h2>Emergency Records & Analytics</h2>
          <p className="text-muted">Real-time emergency tracking and response monitoring</p>
        </div>
        <button className="btn btn-primary" onClick={loadData}>
          🔄 Refresh Data
        </button>
      </div>

      {/* Key Metrics */}
      {metrics && (
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon" style={{ background: 'rgba(255, 51, 51, 0.1)' }}>
              <AlertCircle size={24} color="#ff3333" />
            </div>
            <div>
              <p className="metric-label">Active Emergencies</p>
              <h3 className="metric-value">{emergencies.filter(e => e.status === 'active').length}</h3>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon" style={{ background: 'rgba(0, 170, 0, 0.1)' }}>
              <Users size={24} color="#00aa00" />
            </div>
            <div>
              <p className="metric-label">Active Users (1h)</p>
              <h3 className="metric-value">{metrics.activeUsersLastHour}</h3>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon" style={{ background: 'rgba(0, 170, 255, 0.1)' }}>
              <MapPin size={24} color="#00aaff" />
            </div>
            <div>
              <p className="metric-label">GPS Records</p>
              <h3 className="metric-value">{metrics.totalGPSRecords}</h3>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon" style={{ background: 'rgba(255, 170, 0, 0.1)' }}>
              <TrendingUp size={24} color="#ffaa00" />
            </div>
            <div>
              <p className="metric-label">Open Issues</p>
              <h3 className="metric-value">{metrics.openIssues}</h3>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Summary */}
      {analytics && (
        <div className="analytics-section">
          <h3>📊 Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Total Emergencies:</span>
              <span className="stat-value">{analytics.totalEmergencies}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Avg Resolution Time:</span>
              <span className="stat-value">{analytics.averageResolutionTimeMinutes || 'N/A'} min</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Most Common Severity:</span>
              <span className="stat-value">
                {analytics.bySeverity?.length > 0 
                  ? analytics.bySeverity.reduce((a, b) => a.count > b.count ? a : b).severity 
                  : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Map Visualization */}
      <EmergencyMap emergencies={emergencies} />

      {/* Filters and Search */}
      <div className="records-controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, location, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            <Filter size={16} /> All
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`}
            onClick={() => setFilter('resolved')}
          >
            Resolved
          </button>
        </div>
      </div>

      {/* Emergency Records List */}
      <div className="records-list">
        <h3>🚨 Emergency Records ({filteredEmergencies.length})</h3>
        
        {loading ? (
          <div className="loading">Loading emergencies...</div>
        ) : filteredEmergencies.length === 0 ? (
          <div className="empty-state">
            <AlertCircle size={40} />
            <p>No emergencies found</p>
          </div>
        ) : (
          <div className="emergency-items">
            {filteredEmergencies.map((emergency) => (
              <div 
                key={emergency.id} 
                className="emergency-item"
                onClick={() => setSelectedEmergency(emergency)}
              >
                <div className="emergency-header">
                  <div className="emergency-title">
                    <span 
                      className="status-indicator" 
                      style={{ background: getSeverityColor(emergency.severity) }}
                    />
                    <div>
                      <h4>{emergency.userName}</h4>
                      <p className="emergency-type">{emergency.type} - {emergency.description}</p>
                    </div>
                  </div>
                  <div className="emergency-status">
                    {getStatusBadge(emergency.status).label}
                  </div>
                </div>

                <div className="emergency-details">
                  <div className="detail">
                    <MapPin size={14} />
                    <span>{emergency.location}</span>
                  </div>
                  <div className="detail">
                    <Clock size={14} />
                    <span>{new Date(emergency.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <div className="detail">
                    <AlertCircle size={14} />
                    <span>{emergency.responders} responders</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Emergency Detail Modal */}
      {selectedEmergency && (
        <div className="modal-overlay" onClick={() => setSelectedEmergency(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Emergency Details</h3>
              <button className="close-btn" onClick={() => setSelectedEmergency(null)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="detail-section">
                <h4>Caller Information</h4>
                <p><strong>Name:</strong> {selectedEmergency.userName}</p>
                <p><strong>ID:</strong> {selectedEmergency.userId}</p>
                <p><strong>Role:</strong> {selectedEmergency.userRole}</p>
              </div>

              <div className="detail-section">
                <h4>Emergency Details</h4>
                <p><strong>Type:</strong> {selectedEmergency.type}</p>
                <p><strong>Severity:</strong> <span style={{ color: getSeverityColor(selectedEmergency.severity) }}>{selectedEmergency.severity.toUpperCase()}</span></p>
                <p><strong>Description:</strong> {selectedEmergency.description}</p>
                <p><strong>Status:</strong> {selectedEmergency.status}</p>
              </div>

              <div className="detail-section">
                <h4>Location & Timing</h4>
                <p><strong>Location:</strong> {selectedEmergency.location}</p>
                <p><strong>Coordinates:</strong> {selectedEmergency.latitude}, {selectedEmergency.longitude}</p>
                <p><strong>Reported:</strong> {new Date(selectedEmergency.createdAt).toLocaleString()}</p>
                {selectedEmergency.resolvedAt && (
                  <p><strong>Resolved:</strong> {new Date(selectedEmergency.resolvedAt).toLocaleString()}</p>
                )}
              </div>

              {selectedEmergency.notes && (
                <div className="detail-section">
                  <h4>Administrator Notes</h4>
                  <p>{selectedEmergency.notes}</p>
                </div>
              )}

              <div className="modal-actions">
                <button className="btn btn-primary">View GPS Trail</button>
                <button className="btn btn-secondary">Send Message</button>
                {selectedEmergency.status === 'active' && (
                  <button className="btn btn-success">Mark as Resolved</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
