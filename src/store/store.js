// Simulated Firebase/Backend Store
class MockBackend {
  constructor() {
    this.data = {
      complaints: [],
      emergencies: [],
      traffic: {
        'Downtown': 'high',
        'North Side': 'medium',
        'West End': 'low'
      },
      water: {
        level: 63,
        tankers: 5
      },
      energy: {
        usageKw: 4250,
        anomalies: 1
      },
      news: [
        { id: 1, title: 'Heavy Traffic on Downtown Expressway due to accident.', time: '10 mins ago' },
        { id: 2, title: 'Water Supply restored in Sector 4.', time: '1 hr ago' },
        { id: 3, title: 'City-wide AI optimization reducing power load by 5%.', time: '2 hrs ago' }
      ],
      // Chat feature - Phase 2
      conversations: {
        admin: [],
        ai: [],
        community: []
      }
    };
    this.listeners = new Set();
    this.chatListeners = new Map();
    this.unreadCount = { admin: 0, ai: 0, community: 0 };
    this.mockAdminUsers = ['Operator Sarah', 'Officer James', 'Support Team'];
    this.mockCommunityUsers = ['Citizen Alex', 'Resident Mike', 'Local Helper'];
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(listener => listener(this.data));
  }

  triggerSOS(location) {
    const sos = {
      id: Date.now(),
      type: 'SOS Emergency',
      location: location,
      time: new Date().toLocaleTimeString(),
      status: 'active'
    };
    this.data.emergencies.unshift(sos);
    this.notify();
  }

  resolveEmergency(id) {
    this.data.emergencies = this.data.emergencies.map(e => 
      e.id === id ? { ...e, status: 'resolved' } : e
    );
    this.notify();
  }

  reportIssue(type, desc, audioUrl = null) {
    this.data.complaints.unshift({
      id: Date.now(),
      type,
      desc,
      audioUrl,
      time: new Date().toLocaleTimeString(),
      status: 'pending'
    });
    this.notify();
  }

  // ===== Chat Features (Phase 2) =====
  
  sendMessage(conversationId, message, sender, userRole = 'citizen') {
    const timestamp = new Date().toLocaleTimeString();
    const newMessage = {
      id: Date.now(),
      conversationId,
      sender,
      text: message,
      timestamp,
      userRole,
      read: false
    };

    this.data.conversations[conversationId] = this.data.conversations[conversationId] || [];
    this.data.conversations[conversationId].push(newMessage);

    // Auto-reply based on conversation type
    if (conversationId === 'admin') {
      setTimeout(() => this.addAdminReply(message), 500);
    } else if (conversationId === 'ai') {
      setTimeout(() => this.generateAIResponse(message), 800);
    } else if (conversationId === 'community') {
      setTimeout(() => this.addCommunityReply(message), 600);
    }

    this.notifyChat(conversationId);
    return newMessage;
  }

  addAdminReply() {
    const adminUser = this.mockAdminUsers[Math.floor(Math.random() * this.mockAdminUsers.length)];
    const responses = [
      'Thank you for reaching out. We\'re looking into this issue.',
      'Your report has been escalated to the appropriate department.',
      'Can you provide more details about the situation?',
      'Our team is actively working on this. We\'ll update you soon.',
      'Your safety is our priority. Help is on the way.'
    ];
    const reply = responses[Math.floor(Math.random() * responses.length)];
    
    const timestamp = new Date().toLocaleTimeString();
    this.data.conversations['admin'].push({
      id: Date.now(),
      conversationId: 'admin',
      sender: adminUser,
      text: reply,
      timestamp,
      userRole: 'admin',
      read: false
    });

    this.notifyChat('admin');
  }

  generateAIResponse(userMessage) {
    const lowerMsg = (userMessage || '').toLowerCase();
    let response = 'I understand. Let me help you with that.';

    if (lowerMsg.includes('emergency') || lowerMsg.includes('help')) {
      response = 'Emergency detected. Alerting local authorities. Please stay safe.';
    } else if (lowerMsg.includes('water') || lowerMsg.includes('leak')) {
      response = 'Water issue reported. Local water management team notified. Estimated response time: 15-30 minutes.';
    } else if (lowerMsg.includes('traffic') || lowerMsg.includes('accident')) {
      response = 'Traffic incident recorded. Local traffic management has been alerted to manage congestion.';
    } else if (lowerMsg.includes('power') || lowerMsg.includes('electricity')) {
      response = 'Power issue noted. Contacting electricity board. Estimated resolution: 1 hour.';
    } else if (lowerMsg.includes('thank')) {
      response = 'You\'re welcome! Is there anything else I can help with?';
    } else if (lowerMsg.includes('status') || lowerMsg.includes('update')) {
      response = 'Current city status: Traffic HIGH, Water NORMAL, Power OPTIMAL. No critical alerts.';
    } else if (lowerMsg.includes('where') || lowerMsg.includes('location')) {
      response = 'Using your GPS data. I can see you in the Downtown area. Is that where you need help?';
    } else {
      response = 'I\'ve processed your message. Is there anything specific I can assist with?';
    }

    const timestamp = new Date().toLocaleTimeString();
    this.data.conversations['ai'].push({
      id: Date.now(),
      conversationId: 'ai',
      sender: 'AI Assistant',
      text: response,
      timestamp,
      userRole: 'system',
      read: false
    });

    this.notifyChat('ai');
  }

  addCommunityReply() {
    const communityUser = this.mockCommunityUsers[Math.floor(Math.random() * this.mockCommunityUsers.length)];
    const commonReplies = [
      'Same issue here! I posted about this yesterday.',
      'Check the Updates section for official announcements.',
      'Thanks for sharing. This is helpful for the community.',
      'Anyone else experiencing this in their area?',
      'The city is working on resolving this. Stay patient!'
    ];
    const reply = commonReplies[Math.floor(Math.random() * commonReplies.length)];

    const timestamp = new Date().toLocaleTimeString();
    this.data.conversations['community'].push({
      id: Date.now(),
      conversationId: 'community',
      sender: communityUser,
      text: reply,
      timestamp,
      userRole: 'citizen',
      read: false
    });

    this.notifyChat('community');
  }

  getMessages(conversationId) {
    return this.data.conversations[conversationId] || [];
  }

  subscribeToMessages(conversationId, listener) {
    if (!this.chatListeners.has(conversationId)) {
      this.chatListeners.set(conversationId, new Set());
    }
    this.chatListeners.get(conversationId).add(listener);
    
    return () => {
      this.chatListeners.get(conversationId).delete(listener);
    };
  }

  notifyChat(conversationId) {
    if (this.chatListeners.has(conversationId)) {
      const messages = this.getMessages(conversationId);
      this.chatListeners.get(conversationId).forEach(listener => listener(messages));
    }
  }

  markAsRead(conversationId) {
    this.data.conversations[conversationId] = (this.data.conversations[conversationId] || []).map(msg => ({
      ...msg,
      read: true
    }));
    this.unreadCount[conversationId] = 0;
    this.notifyChat(conversationId);
  }

  getUnreadCount(conversationId) {
    return (this.data.conversations[conversationId] || []).filter(msg => !msg.read).length;
  }
}

export const backend = new MockBackend();
