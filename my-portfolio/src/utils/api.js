// src/utils/api.js
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:1337';

// Appel JSON avec gestion d'erreur lisible
export async function fetchJSON(path, init) {
  const res = await fetch(`${API_URL}${path}`, init);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} on ${path}${text ? `: ${text}` : ''}`);
  }
  return res.json();
}

// Helpers Strapi v5 (réponses "aplatis")
export function listFrom(resp) {
  return resp?.data ?? [];
}
export function oneFrom(resp) {
  return Array.isArray(resp?.data) ? resp.data[0] ?? null : resp?.data ?? null;
}
