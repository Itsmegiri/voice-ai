/**
 * Backend API client.
 * In dev, use relative URLs so Vite proxies /api to the backend.
 */

const getBaseUrl = () => {
  if (import.meta.env.DEV) {
    return '' // proxy handles /api -> http://localhost:8000
  }
  return import.meta.env.VITE_API_URL || ''
}

export async function checkHealth() {
  const res = await fetch(`${getBaseUrl()}/api/health`)
  if (!res.ok) throw new Error(`Backend returned ${res.status}`)
  return res.json()
}

export async function getConfig() {
  const res = await fetch(`${getBaseUrl()}/api/config`)
  if (!res.ok) throw new Error(`Backend returned ${res.status}`)
  return res.json()
}
