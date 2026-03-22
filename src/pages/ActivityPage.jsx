import { useState, useEffect } from 'react';
import { backend } from '../store/store';
import { Activity, Play } from 'lucide-react';

export default function ActivityPage() {
  const [data, setData] = useState(backend.data);

  useEffect(() => {
    return backend.subscribe(setData);
  }, []);

  return (
    <div className="container p-4">
      <h3 className="flex-center mb-4"><Activity className="text-accent"/> Your Activity Log</h3>
      
      <div className="card">
        {data.complaints.length === 0 ? (
          <p className="text-muted text-center padding-4">No recent activity detected.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 className="text-muted text-sm mb-2">Past Interactions</h4>
            {data.complaints.map(complaint => (
              <div key={complaint.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                <div className="flex-between">
                  <strong>{complaint.type}</strong>
                  <span className="badge badge-warning">{complaint.status.toUpperCase()}</span>
                </div>
                <p className="text-muted text-sm mt-1">{complaint.desc}</p>
                <div className="text-muted mt-2" style={{ fontSize: '0.75rem' }}>{complaint.time}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
