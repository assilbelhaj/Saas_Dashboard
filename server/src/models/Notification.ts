import mongoose, { type InferSchemaType } from 'mongoose'

const NotificationSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, enum: ['system', 'ai', 'activity'] },
    title: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: Date, required: true },
    readBy: { type: [mongoose.Schema.Types.ObjectId], required: true, default: [] },
  },
  { timestamps: false },
)

NotificationSchema.index({ createdAt: -1 })

export type NotificationDoc = InferSchemaType<typeof NotificationSchema> & {
  _id: mongoose.Types.ObjectId
}

export const NotificationModel = mongoose.model('Notification', NotificationSchema)

