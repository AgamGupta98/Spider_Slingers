import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { ShieldAlert, Map, Activity, LogIn, LayoutDashboard, Settings, User, Database, FileText, Bell } from 'lucide-react';
import CitizenDashboard from './pages/CitizenDashboard';
import AdminDashboard from './pages/AdminDashboard';
import EmergencyRecords from './pages/EmergencyRecords';
import MapPage from './pages/MapPage';
import ActivityPage from './pages/ActivityPage';
import SettingsPage from './pages/SettingsPage';
import ReportPage from './pages/ReportPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import VoiceAssistant from './components/VoiceAssistant';
import ChatBot from './components/ChatBot';
import './index.css';

function App() {
  return (
    <Router>
      <div className="mobile-frame">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/citizen" element={<CitizenLayout><CitizenDashboard /></CitizenLayout>} />
          <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/records" element={<AdminLayout><EmergencyRecords /></AdminLayout>} />
          <Route path="/map" element={<CitizenLayout><MapPage /></CitizenLayout>} />
          <Route path="/activity" element={<CitizenLayout><ActivityPage /></CitizenLayout>} />
          <Route path="/report" element={<CitizenLayout><ReportPage /></CitizenLayout>} />
          <Route path="/notifications" element={<CitizenLayout><NotificationsPage /></CitizenLayout>} />
          <Route path="/profile" element={<CitizenLayout><ProfilePage /></CitizenLayout>} />
          <Route path="/settings" element={<CitizenLayout><SettingsPage /></CitizenLayout>} />
        </Routes>
      </div>
    </Router>
  );
}

function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('citizen');

  const handleLogin = (e) => {
    e.preventDefault();
    if (activeTab === 'admin') navigate('/admin');
    else navigate('/citizen');
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', justifyContent: 'center', alignItems: 'center' }}>
      <ShieldAlert size={64} className="text-primary mb-4" />
      <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>One Smart</h1>
      <p className="text-muted mb-4 text-center">Unified Urban Intelligence System</p>
      
      <div className="card" style={{ width: '100%', maxWidth: '360px', padding: '1.5rem', background: 'var(--bg-dark)' }}>
        {/* Toggle Tabs */}
        <div style={{ display: 'flex', background: 'var(--bg-card)', borderRadius: '8px', padding: '0.25rem', marginBottom: '1.5rem' }}>
          <button 
            type="button"
            onClick={() => setActiveTab('citizen')}
            style={{ flex: 1, padding: '0.5rem', background: activeTab === 'citizen' ? 'var(--primary)' : 'transparent', color: activeTab === 'citizen' ? 'white' : 'var(--text-muted)', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            <User size={16} /> Citizens
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab('admin')}
            style={{ flex: 1, padding: '0.5rem', background: activeTab === 'admin' ? 'var(--danger)' : 'transparent', color: activeTab === 'admin' ? 'white' : 'var(--text-muted)', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
          >
            <LayoutDashboard size={16} /> Admin
          </button>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="text-muted text-sm block mb-1">{activeTab === 'citizen' ? 'Citizen ID / Email' : 'Admin Access ID'}</label>
            <input type="text" required defaultValue={activeTab === 'citizen' ? 'citizen_Luv' : 'admin_HQ'} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: 'white', border: '1px solid var(--border)' }} />
          </div>
          <div>
            <label className="text-muted text-sm block mb-1">Passcode</label>
            <input type="password" required defaultValue="password123" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-card)', color: 'white', border: '1px solid var(--border)' }} />
          </div>
          
          <button type="submit" className={`btn ${activeTab === 'admin' ? 'btn-danger' : 'btn-primary'}`} style={{ width: '100%', marginTop: '0.5rem' }}>
            Secure Login to {activeTab === 'admin' ? 'Command Center' : 'User App'}
          </button>
        </form>
      </div>
    </div>
  );
}

function CitizenLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <>
      <div className="top-bar">
        <div>
          <h2 style={{ fontSize: '1.25rem' }}>Luv</h2>
          <span className="text-muted" style={{ fontSize: '0.8rem' }}>📍 New Delhi, IN</span>
        </div>
        <button className="nav-item" onClick={() => navigate('/')}>Logout</button>
      </div>
      
      <div style={{ paddingBottom: '80px' }}>
        {children}
      </div>

      <VoiceAssistant />
      <ChatBot />

      <div className="bottom-nav" style={{ overflowX: 'auto', justifyContent: 'flex-start' }}>
        <button className={`nav-item ${location.pathname === '/citizen' ? 'active' : ''}`} onClick={() => navigate('/citizen')}>
          <LayoutDashboard size={24} />
          Home
        </button>
        <button className={`nav-item ${location.pathname === '/map' ? 'active' : ''}`} onClick={() => navigate('/map')}>
          <Map size={24} />
          Map
        </button>
        <button className={`nav-item ${location.pathname === '/report' ? 'active' : ''}`} onClick={() => navigate('/report')}>
          <FileText size={24} />
          Report
        </button>
        <button className={`nav-item ${location.pathname === '/notifications' ? 'active' : ''}`} onClick={() => navigate('/notifications')}>
          <Bell size={24} />
          Alerts
        </button>
        <button className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`} onClick={() => navigate('/profile')}>
          <User size={24} />
          Profile
        </button>
        <button className={`nav-item ${location.pathname === '/activity' ? 'active' : ''}`} onClick={() => navigate('/activity')}>
          <Activity size={24} />
          Activity
        </button>
        <button className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`} onClick={() => navigate('/settings')}>
          <Settings size={24} />
          Settings
        </button>
      </div>
    </>
  );
}

function AdminLayout({ children }) {
  const navigate = useNavigate();
  return (
    <>
      <div className="top-bar" style={{ background: 'rgba(239, 68, 68, 0.1)', borderBottomColor: 'var(--danger)' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem' }} className="text-danger">Command Center</h2>
          <span className="text-muted" style={{ fontSize: '0.8rem' }}>Live City Monitoring</span>
        </div>
        <button className="nav-item text-danger" onClick={() => navigate('/')}>Exit</button>
      </div>
      
      <div style={{ paddingBottom: '80px' }}>
        {children}
      </div>

      <ChatBot />
    </>
  );
}

export default App;
