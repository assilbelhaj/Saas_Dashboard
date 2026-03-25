import mongoose, { type InferSchemaType } from 'mongoose'

const ActivitySchema = new mongoose.Schema(
  {
    actorName: { type: String, required: true },
    actorEmail: { type: String, required: true },
    actorAvatarSeed: { type: String, required: true },
    action: { type: String, required: true },
    createdAt: { type: Date, required: true },
  },
  { timestamps: false },
)

ActivitySchema.index({ createdAt: -1 })

export type ActivityDoc = InferSchemaType<typeof ActivitySchema> & { _id: mongoose.Types.ObjectId }

export const ActivityModel = mongoose.model('Activity', ActivitySchema)

