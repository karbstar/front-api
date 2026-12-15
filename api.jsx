const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
  throw new Error('Missing VITE_API_URL: check client/.env, then restart npm run dev.')
}


async function request(path, method = 'GET', body) {
  try {
    const res = await fetch(API_URL + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    })
    const text = await res.text()
    const data = text.trim() ? JSON.parse(text) : null
    if (!res.ok) {
      return { data: null, error: data?.error?.message || data?.message || `Error ${res.status}` }
    }
    return { data, error: null }
  } catch {
    return { data: null, error: 'Cannot reach the API.' }
  }
}

export function getEvents() {
  return request('/api/events')
}

export function addEvent(Item) {
  return request('/api/events', 'POST', Item)
}

export function updateEvent(id, Item) {
  return request(`/api/events/${id}`, 'PUT', Item)
}

export function deleteEvent(id) {
  return request(`/api/events/${id}`, 'DELETE')
}
