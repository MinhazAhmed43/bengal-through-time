// Phase 6 — Stage 1: Centralized & Environment-Aware API Configuration
// লোকাল ডেভেলপমেন্টে http://127.0.0.1:8000 এবং প্রোডাকশনে VITE_API_BASE_URL ব্যবহার করবে

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export function buildApiUrl(path) {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${cleanPath}`;
}