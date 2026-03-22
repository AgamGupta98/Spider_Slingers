import { useEffect, useState } from 'react';
import { backend } from '../store/store';
import { Siren, AlertTriangle, CheckCircle, Activity, Droplet, ShieldAlert, Mic } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const energyData = [
  { time: '10:00', kw: 4000 },
  { time: '10:15', kw: 4100 },
  { time: '10:30', kw: 4250 },
  { time: '10:45', kw: 4400 },
  { time: '11:00', kw: 4200 },
];

export default function AdminDashboard() {
  const [data, setData] = useState(backend.data);

  useEffect(() => {
    return backend.subscribe(setData);
  }, []);

  const handleResolve = (id, type) => {
    if (type === 'sos') backend.resolveEmergency(id);
    else backend.resolveEmergency(id); // Using the same mock for now
  };

  const activeEmergencies = data.emergencies.filter(e => e.status === 'active');
  
  return (
    <div className="container p-4">
      {/* Live Alerts Section */}
      <h2 className="mb-4 flex-center" style={{justifyContent: 'flex-start'}}><ShieldAlert className="text-danger" /> City Command Feed</h2>
      
      {activeEmergencies.length > 0 && (
        <div className="card mb-4" style={{ borderColor: 'var(--danger)', background: 'rgba(239, 68, 68, 0.05)' }}>
          <h3 className="text-danger mb-2">CRITICAL SOS ALERTS ({activeEmergencies.length})</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activeEmergencies.map(e => (
              <div key={e.id} className="p-4" style={{ background: 'var(--bg-dark)', borderRadius: '8px', borderLeft: '4px solid var(--danger)' }}>
                <div className="flex-between">
                  <h4 className="text-danger flex-center"><Siren size={18} /> {e.type}</h4>
                  <span className="text-muted text-sm">{e.time}</span>
                </div>
                <p className="mt-2 text-muted">Location: <strong>{e.location}</strong></p>
                <div className="flex-between mt-4">
                  <button className="btn btn-danger" style={{ padding: '0.25rem 1rem' }}>Dispatch Units</button>
                  <button className="btn btn-primary" style={{ padding: '0.25rem 1rem', background: 'var(--success)' }} onClick={() => handleResolve(e.id, 'sos')}>Mark Resolved</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="dashboard-grid">
        {/* AI Machine Learning Module */}
        <div className="card" style={{ gridColumn: '1 / -1', background: 'linear-gradient(145deg, var(--bg-card), rgba(34, 211, 238, 0.1))', borderColor: 'var(--accent)' }}>
          <h3 className="flex-center mb-4"><Activity className="text-accent"/> AI Predictive Insights</h3>
          <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            <div className="p-2">
              <span className="text-muted text-sm">Next 24hr Water Demand</span>
              <h4 className="text-accent mt-1">+14% Expected</h4>
              <p className="text-muted text-xs">AI predicts spike due to temperature increase.</p>
            </div>
            <div className="p-2" style={{ borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
              <span className="text-muted text-sm">Crime Hotspot Prediction</span>
              <h4 className="text-danger mt-1">Sector 7 (Elevated Risk)</h4>
              <p className="text-muted text-xs">Based on historical spatial pattern analysis.</p>
            </div>
            <div className="p-2" style={{ borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
              <span className="text-muted text-sm">Traffic Rerouting</span>
              <h4 className="text-success mt-1">Active Optimization</h4>
              <p className="text-muted text-xs">AI currently diverting 400 vehicles from Downtown.</p>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="card">
          <h3 className="flex-center mb-4"><Activity className="text-primary"/> AI Energy Monitor</h3>
          <div style={{ width: '100%', height: 250, minHeight: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={energyData}>
                <XAxis dataKey="time" stroke="var(--text-muted)" />
                <Tooltip contentStyle={{ background: 'var(--bg-dark)', border: 'none', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="kw" stroke="var(--warning)" strokeWidth={3} dot={{ fill: 'var(--warning)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Complaints List */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 className="flex-center mb-4"><AlertTriangle className="text-warning"/> Citizen Reports</h3>
          
          {data.complaints.length === 0 ? (
            <p className="text-muted text-center mt-4">No active complaints.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto' }}>
              {data.complaints.map(c => (
                <div key={c.id} className="p-2" style={{ borderBottom: '1px solid var(--border)' }}>
                  <div className="flex-between">
                    <span style={{ fontWeight: 600 }}>{c.type}</span>
                    <span className="text-muted" style={{ fontSize: '0.8rem' }}>{c.time}</span>
                  </div>
                  <p className="text-muted mt-1">{c.desc}</p>
                  {c.audioUrl && (
                    <div className="mt-2">
                      <span className="text-accent text-xs mb-1 block flex-center" style={{justifyContent: 'flex-start'}}><Mic size={12}/> Audio Attached:</span>
                      <audio controls src={c.audioUrl} style={{ width: '100%', height: '32px' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
