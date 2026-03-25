import bcrypt from 'bcrypt'
import { ActivityModel } from '../models/Activity.js'
import { AnalyticsDayModel } from '../models/AnalyticsDay.js'
import { NotificationModel } from '../models/Notification.js'
import { UserModel } from '../models/User.js'

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function int(min: number, max: number) {
  return Math.round(rand(min, max))
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function startOfDay(d: Date) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

export async function ensureSeedData() {
  const userCount = await UserModel.countDocuments()
  const dayCount = await AnalyticsDayModel.countDocuments()
  if (userCount > 0 && dayCount > 0) return

  await Promise.all([
    UserModel.deleteMany({}),
    AnalyticsDayModel.deleteMany({}),
    ActivityModel.deleteMany({}),
    NotificationModel.deleteMany({}),
  ])

  const adminPasswordHash = await bcrypt.hash('Tounes123!', 12)
  const userPasswordHash = await bcrypt.hash('Tounes123!', 12)

  await UserModel.create([
    { name: 'Amina Ben Salah', email: 'admin@demo.tn', passwordHash: adminPasswordHash, role: 'admin' },
    { name: 'Yassine Trabelsi', email: 'user@demo.tn', passwordHash: userPasswordHash, role: 'user' },
  ])

  const today = startOfDay(new Date())
  const days: Array<{
    date: Date
    revenue: number
    activeUsers: number
    conversionRate: number
    trafficSources: { direct: number; organic: number; referral: number; social: number }
    newUsers: number
    returningUsers: number
    churnedUsers: number
  }> = []

  let revenueBase = 42000
  let usersBase = 12800
  let churnBase = 42

  for (let i = 29; i >= 0; i--) {
    const date = startOfDay(new Date(today.getTime() - i * 24 * 60 * 60 * 1000))

    const trend = (29 - i) / 29
    const season = Math.sin((29 - i) / 4) * 0.06

    revenueBase *= 1 + rand(-0.01, 0.018)
    usersBase *= 1 + rand(-0.006, 0.012)
    churnBase *= 1 + rand(-0.05, 0.07)

    const revenue = Math.round(revenueBase * (1 + trend * 0.12 + season) + rand(-1800, 2100))
    const activeUsers = Math.round(usersBase * (1 + trend * 0.1) + rand(-260, 340))
    const conversionRate = clamp(0.021 + trend * 0.009 + rand(-0.002, 0.002), 0.012, 0.045)

    const direct = int(1800, 3600)
    const organic = int(2400, 4200)
    const referral = int(800, 1700)
    const social = int(600, 1900)

    const newUsers = int(120, 380)
    const returningUsers = int(420, 980)
    const churnedUsers = Math.max(0, Math.round(churnBase + rand(-10, 12)))

    days.push({
      date,
      revenue,
      activeUsers,
      conversionRate,
      trafficSources: { direct, organic, referral, social },
      newUsers,
      returningUsers,
      churnedUsers,
    })
  }

  await AnalyticsDayModel.insertMany(days)

  await ActivityModel.insertMany(
    [
      {
        actorName: 'Amina Ben Salah',
        actorEmail: 'admin@demo.tn',
        actorAvatarSeed: 'amina',
        action: 'Updated notification settings',
        createdAt: new Date(),
      },
      {
        actorName: 'Yassine Trabelsi',
        actorEmail: 'user@demo.tn',
        actorAvatarSeed: 'yassine',
        action: 'Viewed AI insights panel',
        createdAt: new Date(Date.now() - 1000 * 60 * 18),
      },
      {
        actorName: 'Mariem',
        actorEmail: 'mariem@company.tn',
        actorAvatarSeed: 'mariem',
        action: 'Created a new dashboard filter',
        createdAt: new Date(Date.now() - 1000 * 60 * 52),
      },
      {
        actorName: 'Ahmed',
        actorEmail: 'ahmed@company.tn',
        actorAvatarSeed: 'ahmed',
        action: 'Invited a teammate',
        createdAt: new Date(Date.now() - 1000 * 60 * 73),
      },
      {
        actorName: 'Ines',
        actorEmail: 'ines@company.tn',
        actorAvatarSeed: 'ines',
        action: 'Exported analytics report',
        createdAt: new Date(Date.now() - 1000 * 60 * 130),
      },
    ],
    { ordered: false },
  )

  await NotificationModel.insertMany([
    {
      category: 'system',
      title: 'Welcome',
      message: 'Your workspace is ready.',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
      readBy: [],
    },
    {
      category: 'ai',
      title: 'AI Alert',
      message: 'Potential churn increase detected in a recent cohort.',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      readBy: [],
    },
    {
      category: 'activity',
      title: 'User Activity',
      message: 'A new user signed up from Organic traffic.',
      createdAt: new Date(Date.now() - 1000 * 60 * 40),
      readBy: [],
    },
  ])
}
