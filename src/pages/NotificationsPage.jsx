import { useState } from 'react';
import { Bell, AlertTriangle, MessageSquare, Trash2 } from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'emergency',
      title: 'Emergency Alert',
      message: 'Major accident on Main Street. Heavy traffic expected.',
      timestamp: '5 minutes ago',
      read: false,
      icon: '🚨'
    },
    {
      id: 2,
      type: 'traffic',
      title: 'Traffic Alert',
      message: 'Heavy traffic on Ring Road. Suggested alternate route available.',
      timestamp: '15 minutes ago',
      read: false,
      icon: '🚗'
    },
    {
      id: 3,
      type: 'admin',
      title: 'Admin Message',
      message: 'Your report #RPT-2025022910 has been resolved. Thank you for reporting!',
      timestamp: '1 hour ago',
      read: true,
      icon: '💬'
    },
    {
      id: 4,
      type: 'water',
      title: 'Water Supply Update',
      message: 'Scheduled maintenance on Water Main Street. Water supply will be affected.',
      timestamp: '2 hours ago',
      read: true,
      icon: '💧'
    },
    {
      id: 5,
      type: 'emergency',
      title: 'Medical Emergency',
      message: 'Ambulance dispatched. Nearest hospital is 2.5 km away.',
      timestamp: '3 hours ago',
      read: true,
      icon: '🚑'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter);

  const unreadCount = notifications.filter(n => !n.read).length;

  const notificationTypes = [
    { value: 'all', label: 'All', count: notifications.length },
    { value: 'emergency', label: 'Emergencies', count: notifications.filter(n => n.type === 'emergency').length },
    { value: 'traffic', label: 'Traffic', count: notifications.filter(n => n.type === 'traffic').length },
    { value: 'admin', label: 'Admin', count: notifications.filter(n => n.type === 'admin').length }
  ];

  return (
    <div style={{ padding: '1rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <Bell size={24} /> Notifications
          {unreadCount > 0 && (
            <span style={{
              background: '#ef4444',
              color: 'white',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 'bold'
            }}>
              {unreadCount}
            </span>
          )}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Stay updated with alerts and messages
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1.5rem',
        overflowX: 'auto',
        paddingBottom: '0.5rem'
      }}>
        {notificationTypes.map(type => (
          <button
            key={type.value}
            onClick={() => setFilter(type.value)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              background: filter === type.value ? 'var(--primary)' : 'var(--bg-card)',
              color: filter === type.value ? 'white' : 'var(--text-default)',
              border: filter === type.value ? '2px solid var(--primary)' : '1px solid var(--border)',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.875rem',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s'
            }}
          >
            {type.label} ({type.count})
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filteredNotifications.length === 0 ? (
          <div style={{
            padding: '2rem',
            textAlign: 'center',
            background: 'var(--bg-card)',
            borderRadius: '8px'
          }}>
            <Bell size={32} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
            <p style={{ color: 'var(--text-muted)' }}>No notifications</p>
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <div
              key={notification.id}
              onClick={() => !notification.read && markAsRead(notification.id)}
              style={{
                padding: '1rem',
                borderRadius: '8px',
                background: notification.read ? 'var(--bg-card)' : 'var(--bg-card)',
                border: notification.read ? '1px solid var(--border)' : '2px solid var(--primary)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                opacity: notification.read ? 0.8 : 1,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start'
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>{notification.icon}</span>
                  <h3 style={{ 
                    margin: 0, 
                    fontWeight: 600,
                    color: notification.read ? 'var(--text-muted)' : 'var(--text-default)'
                  }}>
                    {notification.title}
                  </h3>
                  {!notification.read && (
                    <span style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--primary)',
                      marginLeft: 'auto'
                    }} />
                  )}
                </div>
                <p style={{
                  margin: 0,
                  color: 'var(--text-muted)',
                  fontSize: '0.875rem',
                  marginBottom: '0.5rem'
                }}>
                  {notification.message}
                </p>
                <p style={{
                  margin: 0,
                  color: 'var(--text-muted)',
                  fontSize: '0.75rem'
                }}>
                  {notification.timestamp}
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNotification(notification.id);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.25rem',
                  marginLeft: '1rem'
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
