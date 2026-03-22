import { Settings, Bell, Shield, Smartphone } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="container p-4">
      <h3 className="flex-center mb-4"><Settings className="text-primary"/> Application Settings</h3>
      
      <div className="card mb-4">
        <div className="flex-between mb-4">
          <div className="flex-center">
            <Bell size={20} className="text-warning"/>
            <span>AI Smart Notifications</span>
          </div>
          <input type="checkbox" defaultChecked style={{ scale: '1.5', accentColor: 'var(--primary)' }} />
        </div>
        
        <div className="flex-between mb-4">
          <div className="flex-center">
            <Shield size={20} className="text-success"/>
            <span>Share Anonymous GPS</span>
          </div>
          <input type="checkbox" defaultChecked style={{ scale: '1.5', accentColor: 'var(--primary)' }} />
        </div>
        
        <div className="flex-between">
          <div className="flex-center">
            <Smartphone size={20} className="text-accent"/>
            <span>Voice Assistant Wake Word</span>
          </div>
          <input type="checkbox" defaultChecked style={{ scale: '1.5', accentColor: 'var(--primary)' }} />
        </div>
      </div>

      <button className="btn btn-danger" style={{ width: '100%' }}>Clear App Cache</button>
    </div>
  );
}
