import mongoose from 'mongoose'

const workoutSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: ['cardio', 'strength', 'mobility', 'recovery'] },
    difficulty: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
    durationMinutes: { type: Number, required: true, min: 1 },
    description: { type: String, required: true },
  },
  { timestamps: true },
)

export const Workout = mongoose.model('Workout', workoutSchema)
