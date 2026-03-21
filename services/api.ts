import axios from 'axios';
import Constants from 'expo-constants';

const extra = (Constants.expoConfig?.extra ?? {}) as { apiBaseUrl?: string };

// Falls back to localhost for emulator usage during MVP development.
const API_BASE_URL = extra.apiBaseUrl ?? 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function getApiBaseUrl() {
  return API_BASE_URL;
}
