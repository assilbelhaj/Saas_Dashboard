export type Role = 'admin' | 'user'

export type User = {
  id: string
  name: string
  email: string
  role: Role
}

export type KPI = {
  value: number
  change: number
}

export type SummaryResponse = {
  kpis: {
    totalRevenue: KPI
    activeUsers: KPI
    conversionRate: KPI
    aiAccuracy: KPI
  }
  sparklines: { activeUsers: number[] }
  latestDate: string | null
}

export type RevenuePointsResponse = {
  points: Array<{ label: string; value: number }>
}

export type TrafficSourcesResponse = {
  totals: { direct: number; organic: number; referral: number; social: number }
}

export type MonthlyActiveUsersResponse = {
  thisYear: Array<{ label: string; value: number }>
  lastYear: Array<{ label: string; value: number }>
}

export type UserGrowthResponse = {
  labels: string[]
  series: {
    newUsers: number[]
    returningUsers: number[]
    churnedUsers: number[]
  }
}

export type ActivityItem = {
  id: string
  actorName: string
  actorEmail: string
  actorAvatarSeed: string
  action: string
  createdAt: string
}

export type ActivityResponse = { items: ActivityItem[] }

export type InsightType = 'prediction' | 'opportunity' | 'warning' | 'alert'

export type Insight = {
  id: string
  type: InsightType
  title: string
  description: string
  confidence: number
}

export type InsightsResponse = {
  accuracy: number
  insights: Insight[]
}

export type NotificationCategory = 'system' | 'ai' | 'activity'

export type NotificationItem = {
  id: string
  category: NotificationCategory
  title: string
  message: string
  createdAt: string
  isRead: boolean
}

export type NotificationsResponse = {
  items: NotificationItem[]
  unreadCount: number
}

