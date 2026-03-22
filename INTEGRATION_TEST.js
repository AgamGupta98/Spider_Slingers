/**
 * Quick Integration Test
 * Run this in browser console to verify One Smart chat bot is working
 */

// Test 1: Check if backend exists and has chat methods
console.log('Test 1: Backend Chat Methods');
console.log('sendMessage exists:', typeof window.__backend?.sendMessage === 'function');
console.log('subscribeToMessages exists:', typeof window.__backend?.subscribeToMessages === 'function');
console.log('getMessages exists:', typeof window.__backend?.getMessages === 'function');

// Test 2: Verify conversations structure
console.log('\nTest 2: Conversations Data');
console.log('Admin conversations:', window.__backend?.getMessages('admin'));
console.log('AI conversations:', window.__backend?.getMessages('ai'));
console.log('Community conversations:', window.__backend?.getMessages('community'));

// Test 3: Send test message
console.log('\nTest 3: Sending Test Message');
const testMsg = window.__backend?.sendMessage('ai', 'Hello AI, are you working?', 'Test User');
console.log('Message sent:', testMsg);

// Test 4: Check unread counts
console.log('\nTest 4: Unread Message Counts');
console.log('Admin unread:', window.__backend?.getUnreadCount('admin'));
console.log('AI unread:', window.__backend?.getUnreadCount('ai'));
console.log('Community unread:', window.__backend?.getUnreadCount('community'));

// Test 5: Verify Web Speech API
console.log('\nTest 5: Web Speech API Support');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
console.log('Web Speech API available:', !!SpeechRecognition);

console.log('\n✅ Integration test complete. Check console for results.');
