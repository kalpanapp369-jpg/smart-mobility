import api from './client';

export function updateDriverAvailability(driverId, isAvailable) {
  return api.patch(`/fleet/${driverId}/availability`, { isAvailable });
}

export function updateDriverLocation(driverId, point) {
  return api.patch(`/fleet/${driverId}/location`, point);
}

export function listFleet(params) {
  return api.get('/fleet', { params });
}
