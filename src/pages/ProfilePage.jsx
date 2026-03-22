import { useState } from 'react';
import { User, Mail, MapPin, Phone, Award, History, LogOut, Edit2 } from 'lucide-react';

export default function ProfilePage() {
  const [userData] = useState({
    name: 'Luv Gupta',
    email: 'luv@smartcity.com',
    phone: '+91 98765 43210',
    role: 'Citizen',
    joinDate: 'January 2024',
    location: 'Bangalore, India',
    avatar: '👤',
    reportsSubmitted: 12,
    reportsResolved: 8,
    activeCalls: 2,
    totalSOS: 3,
    contributionScore: 85
  });

  const [recentReports] = useState([
    {
      id: 'RPT-2025032001',
      type: 'Water Issue',
      status: 'Resolved',
      date: 'Mar 20, 2025',
      location: 'Main Street'
    },
    {
      id: 'RPT-2025031502',
      type: 'Waste Complaint',
      status: 'In Progress',
      date: 'Mar 15, 2025',
      location: 'Park Avenue'
    },
    {
      id: 'RPT-2025031001',
      type: 'Crime Report',
      status: 'Resolved',
      date: 'Mar 10, 2025',
      location: 'Downtown'
    },
    {
      id: 'RPT-2025030501',
      type: 'Traffic Issue',
      status: 'Resolved',
      date: 'Mar 5, 2025',
      location: 'Highway 101'
    }
  ]);

  const [editMode, setEditMode] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved':
        return '#22c55e';
      case 'In Progress':
        return '#eab308';
      case 'Pending':
        return '#ef4444';
      default:
        return 'var(--text-muted)';
    }
  };

  return (
    <div style={{ padding: '1rem', paddingBottom: '5rem' }}>
      {/* Profile Header */}
      <div style={{
        padding: '1.5rem',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, var(--primary) 0%, rgba(59, 130, 246, 0.5) 100%)',
        marginBottom: '1.5rem',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '0.5rem'
        }}>
          {userData.avatar}
        </div>
        <h1 style={{ margin: '0 0 0.25rem 0', fontSize: '1.5rem' }}>{userData.name}</h1>
        <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
          {userData.role} • Joined {userData.joinDate}
        </p>
      </div>

      {/* Contact Information */}
      <div style={{
        padding: '1rem',
        borderRadius: '8px',
        background: 'var(--bg-card)',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <h2 style={{ margin: 0, fontSize: '1rem' }}>Contact Information</h2>
          <button
            onClick={() => setEditMode(!editMode)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              fontSize: '0.875rem'
            }}
          >
            <Edit2 size={14} /> {editMode ? 'Done' : 'Edit'}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <User size={16} style={{ color: 'var(--primary)' }} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Name</p>
              <p style={{ margin: 0, fontWeight: 600 }}>{userData.name}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Mail size={16} style={{ color: 'var(--primary)' }} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email</p>
              <p style={{ margin: 0, fontWeight: 600 }}>{userData.email}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Phone size={16} style={{ color: 'var(--primary)' }} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Phone</p>
              <p style={{ margin: 0, fontWeight: 600 }}>{userData.phone}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <MapPin size={16} style={{ color: 'var(--primary)' }} />
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location</p>
              <p style={{ margin: 0, fontWeight: 600 }}>{userData.location}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contribution Stats */}
      <div style={{
        padding: '1rem',
        borderRadius: '8px',
        background: 'var(--bg-card)',
        marginBottom: '1.5rem'
      }}>
        <h2 style={{ margin: '0 0 1rem 0', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award size={18} style={{ color: 'var(--primary)' }} />
          Your Contribution
        </h2>

        <div style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          textAlign: 'center'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            Contribution Score
          </p>
          <p style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
            {userData.contributionScore}%
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div style={{
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'rgba(34, 197, 94, 0.1)',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Reports</p>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#22c55e' }}>
              {userData.reportsSubmitted}
            </p>
          </div>

          <div style={{
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'rgba(34, 197, 94, 0.1)',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Resolved</p>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#22c55e' }}>
              {userData.reportsResolved}
            </p>
          </div>

          <div style={{
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'rgba(239, 68, 68, 0.1)',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Active SOS</p>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#ef4444' }}>
              {userData.activeCalls}
            </p>
          </div>

          <div style={{
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'rgba(239, 68, 68, 0.1)',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total SOS</p>
            <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#ef4444' }}>
              {userData.totalSOS}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Reports History */}
      <div style={{
        padding: '1rem',
        borderRadius: '8px',
        background: 'var(--bg-card)',
        marginBottom: '1.5rem'
      }}>
        <h2 style={{ margin: '0 0 1rem 0', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <History size={18} style={{ color: 'var(--primary)' }} />
          Recent Report History
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {recentReports.map(report => (
            <div
              key={report.id}
              style={{
                padding: '0.75rem',
                borderRadius: '6px',
                background: 'rgba(59, 130, 246, 0.05)',
                border: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: '0.875rem' }}>
                  {report.type}
                </p>
                <p style={{
                  margin: '0.25rem 0 0 0',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)'
                }}>
                  {report.location} • {report.date}
                </p>
              </div>
              <span style={{
                padding: '0.25rem 0.75rem',
                borderRadius: '4px',
                background: getStatusColor(report.status),
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>
                {report.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <button
        style={{
          width: '100%',
          padding: '0.875rem',
          borderRadius: '8px',
          background: '#ef4444',
          color: 'white',
          border: 'none',
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          fontSize: '1rem'
        }}
      >
        <LogOut size={18} /> Logout
      </button>
    </div>
  );
}
