import { useState, useEffect } from 'react';
import { MapPin, ZoomIn, ZoomOut } from 'lucide-react';
import './EmergencyMap.css';

export default function EmergencyMap({ emergencies }) {
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState({ lat: 28.6139, lng: 77.2090 });

  if (!emergencies || emergencies.length === 0) {
    return (
      <div className="map-container empty">
        <div className="map-placeholder">
          <MapPin size={48} />
          <p>No emergency locations to display</p>
        </div>
      </div>
    );
  }

  // Calculate bounds
  const lats = emergencies.map(e => e.latitude).filter(l => l);
  const lngs = emergencies.map(e => e.longitude).filter(l => l);
  
  if (lats.length === 0) {
    return (
      <div className="map-container empty">
        <div className="map-placeholder">
          <MapPin size={48} />
          <p>No GPS data available for display</p>
        </div>
      </div>
    );
  }

  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  // Map coordinates to screen position
  const mapToScreen = (lat, lng) => {
    const latRange = maxLat - minLat || 0.01;
    const lngRange = maxLng - minLng || 0.01;
    
    const x = ((lng - minLng) / lngRange) * 100;
    const y = ((lat - minLat) / latRange) * 100;
    
    return { x, y };
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#ff0000';
      case 'high': return '#ff6600';
      case 'medium': return '#ffaa00';
      default: return '#00aa00';
    }
  };

  return (
    <div className="map-section">
      <div className="map-header">
        <h3>🗺️ Emergency Locations</h3>
        <div className="zoom-controls">
          <button 
            className="zoom-btn"
            onClick={() => setZoom(z => Math.min(z + 0.2, 3))}
            title="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <span className="zoom-level">{(zoom * 100).toFixed(0)}%</span>
          <button 
            className="zoom-btn"
            onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))}
            title="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
        </div>
      </div>

      <div className="map-container">
        <svg className="map-grid" viewBox="0 0 100 100">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="var(--border)" strokeWidth="0.1"/>
            </pattern>
          </defs>
          <rect width="100" height="100" fill="var(--bg-card)" />
          <rect width="100" height="100" fill="url(#grid)" />

          {/* Emergency markers */}
          {emergencies.map((emergency, idx) => {
            if (!emergency.latitude || !emergency.longitude) return null;
            
            const pos = mapToScreen(emergency.latitude, emergency.longitude);
            const severity = emergency.severity || 'high';
            const color = getSeverityColor(severity);

            return (
              <g key={emergency.id || idx}>
                {/* Glow effect */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="2"
                  fill={color}
                  opacity="0.3"
                />
                
                {/* Main marker */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="1.2"
                  fill={color}
                  stroke="white"
                  strokeWidth="0.2"
                />

                {/* Label on hover (visible via CSS) */}
                <title>{`${emergency.userName} - ${emergency.severity} - ${emergency.location}`}</title>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="map-legend">
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ff0000' }}></span>
            <span>Critical</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ff6600' }}></span>
            <span>High</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ffaa00' }}></span>
            <span>Medium</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#00aa00' }}></span>
            <span>Low</span>
          </div>
        </div>

        {/* Information */}
        <div className="map-info">
          <p>
            <strong>{emergencies.length}</strong> emergencies • 
            <strong>{emergencies.filter(e => e.status === 'active').length}</strong> active
          </p>
        </div>
      </div>
    </div>
  );
}
