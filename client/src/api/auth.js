import api from './client';

export function loginRequest(payload) {
  return api.post('/auth/login', payload);
}

export function registerRequest(payload) {
  return api.post('/auth/register', payload);
}

export function googleAuthRequest(payload) {
  return api.post('/auth/google', payload);
}

export function fetchMe() {
  return api.get('/auth/me');
}

export function logoutRequest() {
  return api.post('/auth/logout');
}
