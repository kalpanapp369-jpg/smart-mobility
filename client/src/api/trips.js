import api from './client';

export function listTrips(params) {
  return api.get('/trips', { params });
}

export function getTrip(id) {
  return api.get(`/trips/${id}`);
}

export function createTrip(payload) {
  return api.post('/trips', payload);
}

export function updateTripStatus(id, payload) {
  return api.patch(`/trips/${id}/status`, payload);
}

export function assignDriver(id, driverId) {
  return api.patch(`/trips/${id}/assign-driver`, { driverId });
}

export function getTripStats() {
  return api.get('/trips/stats');
}

