import axios from 'axios';

// Use Replit domain for backend API in production, localhost for local development
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? `https://${process.env.REPLIT_DEV_DOMAIN?.replace(':5000', ':3001')}/api`
  : window.location.hostname === 'localhost' 
    ? 'http://localhost:3001/api'
    : `https://${window.location.hostname.replace('5000', '3001')}/api`;

export const api = axios.create({ baseURL: API_BASE_URL });