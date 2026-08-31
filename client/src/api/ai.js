import api from './client';

const AI_TIMEOUT = 60000;

export function getRecommendations() {
  return api.get('/ai/recommendations', { timeout: AI_TIMEOUT });
}

export function optimizeRoute(payload) {
  return api.post('/ai/optimize-route', payload, { timeout: AI_TIMEOUT });
}

export function predictDisruption(payload) {
  return api.post('/ai/predict-disruption', payload, { timeout: AI_TIMEOUT });
}

export function getChatHistory(limit = 30) {
  return api.get('/ai/chat/history', { params: { limit } });
}

export function sendChatMessage(message) {
  return api.post('/ai/chat', { message }, { timeout: AI_TIMEOUT });
}

export function getFleetSummary() {
  return api.get('/ai/fleet-summary', { timeout: AI_TIMEOUT });
}
