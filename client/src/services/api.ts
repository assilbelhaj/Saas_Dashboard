import axios from 'axios'
import type {
  ActivityResponse,
  InsightsResponse,
  MonthlyActiveUsersResponse,
  NotificationsResponse,
  RevenuePointsResponse,
  SummaryResponse,
  TrafficSourcesResponse,
  User,
  UserGrowthResponse,
} from '../types'

const baseURL =
  import.meta.env.VITE_API_URL ?? (import.meta.env.PROD ? '/api' : 'http://localhost:4000/api')

export const api = axios.create({
  baseURL,
  timeout: 12_000,
})

export function setAuthToken(token: string | null) {
  if (token) api.defaults.headers.common.authorization = `Bearer ${token}`
  else delete api.defaults.headers.common.authorization
}

export async function apiRegister(payload: {
  name: string
  email: string
  password: string
  role: 'admin' | 'user'
}) {
  const { data } = await api.post<{ token: string; user: User }>('/auth/register', payload)
  return data
}

export async function apiLogin(payload: { email: string; password: string }) {
  const { data } = await api.post<{ token: string; user: User }>('/auth/login', payload)
  return data
}

export async function apiMe() {
  const { data } = await api.get<{ user: User }>('/auth/me')
  return data
}

export async function apiSummary() {
  const { data } = await api.get<SummaryResponse>('/analytics/summary')
  return data
}

export async function apiRevenueOverTime() {
  const { data } = await api.get<RevenuePointsResponse>('/analytics/revenue')
  return data
}

export async function apiTrafficSources() {
  const { data } = await api.get<TrafficSourcesResponse>('/analytics/traffic-sources')
  return data
}

export async function apiMonthlyActiveUsers() {
  const { data } = await api.get<MonthlyActiveUsersResponse>('/analytics/monthly-active-users')
  return data
}

export async function apiUserGrowth() {
  const { data } = await api.get<UserGrowthResponse>('/analytics/user-growth')
  return data
}

export async function apiActivity() {
  const { data } = await api.get<ActivityResponse>('/analytics/activity')
  return data
}

export async function apiInsights() {
  const { data } = await api.get<InsightsResponse>('/insights')
  return data
}

export async function apiNotifications() {
  const { data } = await api.get<NotificationsResponse>('/notifications')
  return data
}

export async function apiMarkAllRead() {
  const { data } = await api.post<{ ok: true }>('/notifications/mark-all-read')
  return data
}
