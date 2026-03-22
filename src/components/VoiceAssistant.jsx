import { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { backend } from '../store/store';
import { useNavigate } from 'react-router-dom';

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  const triggerVoiceSOS = useCallback((location) => {
    backend.triggerSOS(location);
    alert(`🤖 AI: Emergency SOS successfully activated with ${location}! Please remain where you are. Assistance is being dispatched from the Command Center.`);
  }, []);

  const handleVoiceCommand = useCallback((command) => {
    console.log("Voice Command:", command);
    
    // AI NLP Simulation
    if (command.includes('emergency') || command.includes('help') || command.includes('sos')) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => triggerVoiceSOS(`${pos.coords.latitude.toFixed(4)}° N, ${pos.coords.longitude.toFixed(4)}° E (Voice Live GPS)`),
          () => triggerVoiceSOS("Live GPS Unavailable")
        );
      } else {
        triggerVoiceSOS("Fallback GPS Coordinates");
      }
    } else if (command.includes('water') && (command.includes('leak') || command.includes('issue'))) {
      backend.reportIssue("Water Leakage", "Reported via AI Voice Command");
      alert("🤖 AI: Water issue reported successfully to the relevant department.");
    } else if (command.includes('safety') || command.includes('secure')) {
      alert("🤖 AI: Your current area looks completely secure. No active incidents reported nearby.");
    } else if (command.includes('admin') || command.includes('dashboard')) {
      navigate('/admin');
    } else {
      alert(`🤖 AI Heard: "${command}".\nTry saying "Emergency SOS", "Report Water Leak", or "Safety Status".`);
    }
  }, [navigate, triggerVoiceSOS]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        handleVoiceCommand(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    } else {
      console.warn("Speech Recognition API not supported in this browser.");
    }
  }, [handleVoiceCommand]);

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
      }
    }
  };

  if (!('webkitSpeechRecognition' in window)) {
    return null; // Don't show if not supported
  }

  return (
    <button 
      className={`voice-assistant ${isListening ? 'listening' : ''}`} 
      onClick={toggleListen}
      title={isListening ? "Listening..." : "Tap to Speak (Try: 'Emergency')"}
    >
      {isListening ? <Mic size={24} /> : <MicOff size={24} />}
    </button>
  );
}
