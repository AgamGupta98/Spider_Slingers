import { MapPin } from 'lucide-react';

export default function MapPage() {
  return (
    <div className="container p-4">
      <div className="flex-between mb-4">
        <h3 className="flex-center"><MapPin className="text-primary"/> City Map Overview</h3>
        <span className="badge badge-success">Live Track</span>
      </div>
      
      <div className="card" style={{ padding: 0, overflow: 'hidden', height: '400px', position: 'relative', background: 'var(--bg-dark)' }}>
        {/* Mock Map Background Grid */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          opacity: 0.2
        }}></div>
        
        {/* Mock GPS Nodes */}
        <div style={{ position: 'absolute', top: '30%', left: '40%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--danger)', animation: 'pulse-ring 2s infinite' }}></div>
          <span className="text-danger text-xs mt-1" style={{ fontWeight: 'bold' }}>Active SOS - Sector 7</span>
        </div>

        <div style={{ position: 'absolute', top: '70%', left: '60%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--primary)' }}></div>
          <span className="text-primary text-xs mt-1" style={{ fontWeight: 'bold' }}>Water Unit Deployed</span>
        </div>

        <div style={{ position: 'absolute', top: '40%', left: '70%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--warning)' }}></div>
          <span className="text-warning text-xs mt-1" style={{ fontWeight: 'bold' }}>High Traffic Zone</span>
        </div>
      </div>
      
      <p className="text-muted text-sm mt-4 text-center">AI Location tracking active. Connecting to Live City GPS API...</p>
    </div>
  );
}
