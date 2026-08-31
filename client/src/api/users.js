import api from './client';

export function listUsers(params) {
  return api.get('/users', { params });
}

export function listDrivers(params) {
  return api.get('/users/drivers', { params });
}
