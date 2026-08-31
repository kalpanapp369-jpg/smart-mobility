import api from './client';

export function createTripLog(payload) {
  return api.post('/logs', payload);
}

export function listTripLogs(tripId) {
  return api.get(`/logs/trip/${tripId}`);
}

export function getLogStats(days = 7) {
  return api.get('/logs/stats', { params: { days } });
}
