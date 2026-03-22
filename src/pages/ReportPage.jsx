import { useState } from 'react';
import { AlertTriangle, FileText, MapPin, Upload, CheckCircle } from 'lucide-react';

export default function ReportPage() {
  const [formData, setFormData] = useState({
    type: 'water',
    description: '',
    location: '',
    image: null,
    priority: 'medium'
  });

  const [submitted, setSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState('');

  const reportTypes = [
    { value: 'water', label: '💧 Water Issue', icon: '💧' },
    { value: 'waste', label: '🗑️ Waste Issue', icon: '🗑️' },
    { value: 'crime', label: '🚨 Crime Report', icon: '🚨' },
    { value: 'other', label: '⚠️ Other', icon: '⚠️' }
  ];

  const priorities = [
    { value: 'low', label: '🟢 Low', color: '#22c55e' },
    { value: 'medium', label: '🟡 Medium', color: '#eab308' },
    { value: 'high', label: '🔴 High', color: '#ef4444' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file.name }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Generate tracking ID
    const id = `RPT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setTrackingId(id);
    
    // Submit to backend (when integrated)
    console.log('Report submitted:', { ...formData, id });
    
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ type: 'water', description: '', location: '', image: null, priority: 'medium' });
    }, 3000);
  };

  if (submitted) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <CheckCircle size={64} style={{ color: '#22c55e', marginBottom: '1rem' }} />
        <h2 style={{ color: '#22c55e', marginBottom: '0.5rem' }}>Report Submitted Successfully!</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Your report has been filed with the authorities.
        </p>
        <div style={{ 
          background: 'var(--bg-card)', 
          padding: '1rem', 
          borderRadius: '8px', 
          marginBottom: '1rem',
          border: '2px solid #22c55e'
        }}>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Tracking ID</p>
          <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#22c55e' }}>{trackingId}</p>
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          You can use this ID to track the status of your report.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <FileText size={24} /> Report an Issue
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Report water, waste, crime, or other city issues
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Issue Type Selection */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>
            <AlertTriangle size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
            What type of issue?
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {reportTypes.map(type => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                style={{
                  padding: '0.875rem',
                  borderRadius: '8px',
                  background: formData.type === type.value ? 'var(--primary)' : 'var(--bg-card)',
                  color: formData.type === type.value ? 'white' : 'var(--text-default)',
                  border: formData.type === type.value ? '2px solid var(--primary)' : '1px solid var(--border)',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  transition: 'all 0.2s'
                }}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Selection */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600 }}>
            Priority Level
          </label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {priorities.map(priority => (
              <button
                key={priority.value}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, priority: priority.value }))}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  borderRadius: '8px',
                  background: formData.priority === priority.value ? priority.color : 'var(--bg-card)',
                  color: formData.priority === priority.value ? 'white' : 'var(--text-default)',
                  border: formData.priority === priority.value ? '2px solid ' + priority.color : '1px solid var(--border)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.2s'
                }}
              >
                {priority.label}
              </button>
            ))}
          </div>
        </div>

        {/* Location Input */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            <MapPin size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
            Location
          </label>
          <input
            type="text"
            name="location"
            placeholder="Enter area or full address"
            value={formData.location}
            onChange={handleInputChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              color: 'white',
              border: '1px solid var(--border)',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Description */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            Description
          </label>
          <textarea
            name="description"
            placeholder="Describe the issue in detail..."
            value={formData.description}
            onChange={handleInputChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              color: 'white',
              border: '1px solid var(--border)',
              boxSizing: 'border-box',
              minHeight: '100px',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          />
        </div>

        {/* Image Upload */}
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            <Upload size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
            Upload Photo (Optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              color: 'var(--text-muted)',
              border: '1px dashed var(--border)',
              boxSizing: 'border-box',
              cursor: 'pointer'
            }}
          />
          {formData.image && (
            <p style={{ marginTop: '0.5rem', color: '#22c55e', fontSize: '0.875rem' }}>
              ✓ {formData.image} selected
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            padding: '1rem',
            borderRadius: '8px',
            background: 'var(--primary)',
            color: 'white',
            border: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'all 0.2s'
          }}
        >
          Submit Report
        </button>
      </form>
    </div>
  );
}
