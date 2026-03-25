import mongoose, { type InferSchemaType } from 'mongoose'

const TrafficSourcesSchema = new mongoose.Schema(
  {
    direct: { type: Number, required: true },
    organic: { type: Number, required: true },
    referral: { type: Number, required: true },
    social: { type: Number, required: true },
  },
  { _id: false },
)

const AnalyticsDaySchema = new mongoose.Schema(
  {
    date: { type: Date, required: true, unique: true },
    revenue: { type: Number, required: true },
    activeUsers: { type: Number, required: true },
    conversionRate: { type: Number, required: true },
    trafficSources: { type: TrafficSourcesSchema, required: true },
    newUsers: { type: Number, required: true },
    returningUsers: { type: Number, required: true },
    churnedUsers: { type: Number, required: true },
  },
  { timestamps: true },
)

export type AnalyticsDayDoc = InferSchemaType<typeof AnalyticsDaySchema> & {
  _id: mongoose.Types.ObjectId
}

export const AnalyticsDayModel = mongoose.model('AnalyticsDay', AnalyticsDaySchema)
