import mongoose, { type InferSchemaType } from 'mongoose'

const AlertRuleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    metric: { type: String, required: true, enum: ['revenue', 'activeUsers', 'conversionRate', 'churnedUsers'] },
    condition: { type: String, required: true, enum: ['gt', 'lt'] },
    threshold: { type: Number, required: true },
    enabled: { type: Boolean, required: true, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, required: false },
    createdAt: { type: Date, required: true, default: () => new Date() },
  },
  { timestamps: false },
)

export type AlertRuleDoc = InferSchemaType<typeof AlertRuleSchema> & { _id: mongoose.Types.ObjectId }

export const AlertRuleModel = mongoose.model('AlertRule', AlertRuleSchema)

