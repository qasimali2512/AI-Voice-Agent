import api from "./api";

export async function fetchCalls() {
  const { data } = await api.get("/api/calls/");
  return data;
}

export async function fetchAnalytics() {
  const { data } = await api.get("/api/calls/analytics");
  return data;
}

export async function fetchSettings() {
  const { data } = await api.get("/api/settings/");
  return data;
}

export async function createCall(title = "Voice Call") {
  const { data } = await api.post("/api/calls/", { title });
  return data;
}

export async function saveTranscript(callId, text, role = "user") {
  const { data } = await api.post(`/api/calls/${callId}/transcript`, { text, role });
  return data;
}

export async function endCallRecord(callId) {
  const { data } = await api.post(`/api/calls/${callId}/end`);
  return data;
}

export function formatDuration(seconds) {
  if (!seconds) return "0s";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

export function formatTimeAgo(isoDate) {
  if (!isoDate) return "";
  const diff = Date.now() - new Date(isoDate).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return `${days} day ago`;
}

export function formatDate(isoDate) {
  if (!isoDate) return "-";
  return new Date(isoDate).toLocaleString();
}
