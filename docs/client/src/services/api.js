import axios from 'axios';

// Base URL falls back to a relative "/api" so the same build works in
// dev (proxied by Vite) and in production (proxied by the host, or set
// VITE_API_URL explicitly if the API lives on a different domain).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const submitLead = (payload) => api.post('/leads', payload);
export const fetchLeads = (params) => api.get('/leads', { params });
export const updateLeadStatus = (id, status) => api.put(`/leads/${id}`, { status });

export default api;
