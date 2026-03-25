import { io, type Socket } from 'socket.io-client'

function inferSocketUrl(apiUrl: string) {
  if (apiUrl.startsWith('/')) return window.location.origin
  try {
    const u = new URL(apiUrl)
    u.pathname = ''
    u.search = ''
    u.hash = ''
    return u.toString().replace(/\/$/, '')
  } catch {
    return 'http://localhost:4000'
  }
}

export function createSocket() {
  const apiUrl =
    import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? '/api' : 'http://localhost:4000/api')
  const socketUrl = inferSocketUrl(apiUrl)

  const socket: Socket = io(socketUrl, {
    transports: ['websocket'],
    autoConnect: false,
  })

  return socket
}
