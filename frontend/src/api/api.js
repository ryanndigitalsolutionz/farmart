import { mockApiFetch } from './mockApi'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')
export const DEMO_MODE = !API_BASE_URL

export async function apiFetch(url, options = {}) {
  if (DEMO_MODE) {
    return mockApiFetch(url, options)
  }

  const requestUrl =
    typeof url === 'string' && url.startsWith('/')
      ? `${API_BASE_URL}${url}`
      : url

  return fetch(requestUrl, options)
}

export { API_BASE_URL }

export default API_BASE_URL
