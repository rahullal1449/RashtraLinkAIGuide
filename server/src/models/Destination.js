import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    stateSlug: {
      type: String,
      required: [true, 'State slug is required'],
      index: true,
    },
    stateName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['heritage', 'nature', 'spiritual', 'adventure', 'cultural'],
      index: true,
    },
    city: {
      type: String,
      default: '',
    },
    coordinates: {
      lat: { type: Number, default: 0 },
      lng: { type: Number, default: 0 },
    },
    description: {
      type: String,
      required: true,
    },
    highlights: [{ type: String }],
    bestTimeToVisit: {
      type: String,
      default: '',
    },
    imageUrl: {
      type: String,
      default: '',
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    sources: [
      {
        title: { type: String, required: true },
        url: { type: String, default: '' },
        publisher: { type: String, default: '' },
      },
    ],
  },
  {
    timestamps: true,
  }
);

destinationSchema.index({ name: 'text', city: 'text', description: 'text' });

export const Destination = mongoose.model('Destination', destinationSchema);
