import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export const endpoints = {
  kpi: () => api.get("/kpi").then((r) => r.data),
  boxes: (params = {}) => api.get("/boxes", { params }).then((r) => r.data),
  box: (id) => api.get(`/boxes/${id}`).then((r) => r.data),
  boxesSummary: () => api.get("/boxes-summary").then((r) => r.data),
  lines: () => api.get("/lines").then((r) => r.data),
  defects: (params = {}) => api.get("/defects", { params }).then((r) => r.data),
  recentDefects: (limit = 3) =>
    api.get("/defects/recent", { params: { limit } }).then((r) => r.data),
  topDefects: () => api.get("/defects/top").then((r) => r.data),
  trend: (days = 7) =>
    api.get("/trend", { params: { days } }).then((r) => r.data),
  byType: () => api.get("/analytics/by-type").then((r) => r.data),
  byLine: () => api.get("/analytics/by-line").then((r) => r.data),
  hourly: () => api.get("/analytics/hourly").then((r) => r.data),
  trace: (productId) =>
    api.get(`/traceability/${productId}`).then((r) => r.data),
  alerts: () => api.get("/alerts").then((r) => r.data),
  unreadAlerts: () => api.get("/alerts/unread-count").then((r) => r.data),
  markAlertRead: (id) => api.post(`/alerts/${id}/read`).then((r) => r.data),
  reports: () => api.get("/reports").then((r) => r.data),
};
