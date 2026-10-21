import mongoose from 'mongoose';

const personalitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Personality name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    stateSlug: {
      type: String,
      required: true,
      index: true,
    },
    stateName: {
      type: String,
      required: true,
    },
    field: {
      type: String,
      required: true,
      enum: ['science', 'literature', 'arts', 'freedom_fighter', 'sports', 'governance', 'social_reform'],
      index: true,
    },
    era: {
      type: String,
      default: '',
    },
    shortBio: {
      type: String,
      required: true,
    },
    achievements: [{ type: String }],
    imageUrl: {
      type: String,
      default: '',
    },
    sources: [
      {
        title: { type: String, required: true },
        url: { type: String, default: '' },
      },
    ],
  },
  {
    timestamps: true,
  }
);

personalitySchema.index({ name: 'text', shortBio: 'text' });

export const Personality = mongoose.model('Personality', personalitySchema);
