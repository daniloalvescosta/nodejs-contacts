import { reactive } from 'vue';
import axios from 'axios';

const state = reactive({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token') || null
});

export function isAuthenticated() {
  return !!state.token;
}

export function getToken() {
  return state.token;
}

export async function login(username, password) {
  const { data } = await axios.post('/auth/login', { username, password });
  state.token = data.token;
  state.user = data.user;
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
}

export function logout() {
  state.token = null;
  state.user = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function useAuth() {
  return { state, isAuthenticated, getToken, login, logout };
}
