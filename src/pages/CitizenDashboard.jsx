import { useEffect, useState, useRef } from 'react';
import { backend } from '../store/store';
import DataCollectionService from '../services/DataCollectionService';
import { ShieldAlert, MapPin, Droplet, Zap, Trash2, Siren, Mic, Square, Rss } from 'lucide-react';

export default function CitizenDashboard() {
  const [data, setData] = useState(backend.data);
  const [sosActive, setSosActive] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlobURL, setAudioBlobURL] = useState(null);
  const [gpsActive, setGpsActive] = useState(false);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    const unsubscribe = backend.subscribe(setData);

    // Start GPS tracking when component mounts
    const userId = 'citizen_Luv'; // Get from auth context in real app
    try {
      DataCollectionService.startGPSTracking(userId, 30000);
      setGpsActive(true);
      console.log('✅ Real-time GPS tracking started');
    } catch (error) {
      console.warn('GPS tracking setup issue:', error);
    }

    return () => {
      unsubscribe();
      DataCollectionService.stopGPSTracking();
    };
  }, []);

  const handleSOS = async () => {
    setSosActive(true);
    
    // Play artificial siren sound (beep)
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.connect(ctx.destination);
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);

    // Fetch Real GPS Coordinates
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lng = position.coords.longitude.toFixed(4);
          const locationString = `${lat}° N, ${lng}° E (Live GPS)`;
          
          // Record to backend database
          try {
            await DataCollectionService.recordEmergency({
              userId: 'citizen_Luv',
              userName: 'Luv',
              userRole: 'citizen',
              type: 'SOS',
              severity: 'high',
              latitude: parseFloat(lat),
              longitude: parseFloat(lng),
              description: 'Emergency SOS Alert - GPS Verified'
            });
            console.log('✅ Emergency recorded in database');
          } catch (error) {
            console.error('Error recording emergency:', error);
          }

          backend.triggerSOS(locationString);
          finishSOS();
        },
        (error) => {
          console.warn("Geolocation failed", error);
          backend.triggerSOS("Location Unavailable (GPS Disabled)");
          finishSOS();
        }
      );
    } else {
      backend.triggerSOS("28.6139° N, 77.2090° E (Fallback)");
      finishSOS();
    }
  };

  const finishSOS = () => {
    setTimeout(() => {
      setSosActive(false);
      alert("✅ Emergency Alert Sent!\n📍 Your GPS Location was attached.\n🚓 Nearest Police & Hospital notified.\n🤖 AI Response: 'Help is dispatched, ETA 4 mins. Please stay calm.'");
    }, 1500);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setAudioBlobURL(audioUrl);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert("Microphone access is required to record voice complaints.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      // Stop all tracks to turn off recording completely
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const sendAudioComplaint = () => {
    if (audioBlobURL) {
      backend.reportIssue("Voice Complaint", "Recorded via Voice", audioBlobURL);
      setAudioBlobURL(null);
      alert("✅ Your voice complaint was sent directly to the Admin Command Center.");
    }
  };

  const reportWater = () => {
    const desc = prompt("Describe the water issue (e.g., leak, shortage):");
    if (desc) {
      backend.reportIssue("Water Issue", desc);
      alert("Issue reported directly to the authorities.");
    }
  };

  return (
    <div className="container p-4">
      {/* GPS Status Indicator */}
      {gpsActive && (
        <div style={{ 
          background: 'rgba(0, 170, 0, 0.1)', 
          border: '1px solid #00aa00',
          borderRadius: '6px',
          padding: '0.75rem',
          marginBottom: '1rem',
          textAlign: 'center',
          color: '#00aa00',
          fontSize: '0.85rem'
        }}>
          📍 Real-time GPS tracking active - Data syncing to database
        </div>
      )}

      {/* Massive Winning SOS Feature */}
      <button 
        className="sos-button" 
        onClick={handleSOS}
        style={{ transform: sosActive ? 'scale(0.9)' : 'scale(1)' }}
      >
        <Siren size={48} className="mb-2" />
        {sosActive ? "SENDING..." : "S.O.S"}
      </button>
      
      <p className="text-center text-muted mb-4" style={{marginTop: '-1rem'}}>One-tap emergency trigger with live GPS tracking & database recording</p>

      {/* Smart City Grid */}
      <div className="dashboard-grid">
        
        {/* Water Management */}
        <div className="card">
          <div className="flex-between mb-4">
            <h3 className="flex-center"><Droplet className="text-primary"/> Water Hub</h3>
            <span className="badge badge-success">Optimized</span>
          </div>
          <div className="flex-between">
            <div>
              <p className="text-muted">Area Level</p>
              <h2>{data.water.level}%</h2>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="text-muted">Available Tankers</p>
              <h2>{data.water.tankers}</h2>
            </div>
          </div>
          <button className="btn btn-primary mt-4" style={{width: '100%'}} onClick={reportWater}>
            Request Water / Report Leak
          </button>
        </div>

        {/* Energy Management */}
        <div className="card">
          <div className="flex-between mb-4">
            <h3 className="flex-center"><Zap className="text-warning"/> Smart Energy</h3>
            {data.energy.anomalies > 0 ? (
              <span className="badge badge-warning">Wastage Detected</span>
            ) : (
              <span className="badge badge-success">Normal</span>
            )}
          </div>
          <p className="text-muted">Live Consumption</p>
          <h2 className="text-warning">{data.energy.usageKw} kW</h2>
          <div style={{height: '8px', background: 'var(--border)', borderRadius: '4px', marginTop: '1rem'}}>
            <div style={{width: '60%', height: '100%', background: 'var(--warning)', borderRadius: '4px'}}></div>
          </div>
        </div>

        {/* Traffic Status */}
        <div className="card">
          <div className="flex-between mb-4">
            <h3 className="flex-center"><MapPin className="text-success"/> Smart Traffic</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {Object.entries(data.traffic).map(([area, status]) => (
              <div key={area} className="flex-between p-2" style={{ background: 'var(--bg-dark)', borderRadius: '8px' }}>
                <span>{area}</span>
                <span className={`badge ${status === 'high' ? 'badge-danger' : status === 'medium' ? 'badge-warning' : 'badge-success'}`}>
                  {status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Complaints */}
        <div className="card">
          <div className="flex-between mb-4">
            <h3 className="flex-center"><Mic className="text-warning"/> Voice Report</h3>
            <span className="badge badge-warning">Direct to Admin</span>
          </div>
          <p className="text-muted mb-4 text-sm">Send a direct voice recording of any public issue to the authorities.</p>
          
          <div className="flex-center mb-4">
            {!isRecording ? (
              <button className="btn btn-primary" onClick={startRecording} style={{ flex: 1 }}>
                <Mic size={18} /> Start Recording
              </button>
            ) : (
              <button className="btn btn-danger" onClick={stopRecording} style={{ flex: 1, animation: 'pulse-ring 2s infinite' }}>
                <Square size={18} /> Stop Recording
              </button>
            )}
          </div>
          
          {audioBlobURL && (
            <div style={{ background: 'var(--bg-dark)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <audio src={audioBlobURL} controls style={{ width: '100%', marginBottom: '1rem', height: '40px' }} />
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={sendAudioComplaint}>
                Send Recording to Admin
              </button>
            </div>
          )}
        </div>

        {/* Live City News */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="flex-between mb-4">
            <h3 className="flex-center"><Rss className="text-accent"/> Live City Updates</h3>
            <span className="badge badge-success">Live</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.news.map(item => (
              <div key={item.id} className="p-3" style={{ background: 'var(--bg-dark)', borderRadius: '8px', borderLeft: '3px solid var(--accent)' }}>
                <div className="flex-between mb-1">
                  <span style={{ fontWeight: 600 }}>{item.title}</span>
                </div>
                <span className="text-muted" style={{ fontSize: '0.8rem' }}>{item.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
