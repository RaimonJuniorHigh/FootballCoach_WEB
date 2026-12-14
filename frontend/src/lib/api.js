import { useEffect, useState } from 'react'

export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = {}

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (auth) {
    const token = sessionStorage.getItem('token')
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`/api${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const payload = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(payload.message || 'Verzoek mislukt')
    error.status = response.status
    throw error
  }

  return payload.data
}

export function useClub() {
  const [club, setClub] = useState({ name: '', initials: '' })

  useEffect(() => {
    let active = true

    api('/club', { auth: false })
      .then((data) => {
        if (active) setClub(data)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  return club
}
