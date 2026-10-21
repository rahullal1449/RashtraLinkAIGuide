import mongoose from 'mongoose';

const tripPlanSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    stateSlug: {
      type: String,
      required: true,
    },
    stateName: {
      type: String,
      required: true,
    },
    durationDays: {
      type: Number,
      required: true,
      min: 1,
      max: 30,
    },
    budgetLevel: {
      type: String,
      enum: ['Budget', 'Moderate', 'Comfortable', 'Luxury'],
      default: 'Moderate',
    },
    interests: [{ type: String }],
    stops: [
      {
        day: { type: Number, required: true },
        destinationName: { type: String, required: true },
        city: { type: String, default: '' },
        notes: { type: String, default: '' },
        coordinates: {
          lat: Number,
          lng: Number,
        },
      },
    ],
    isPublic: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export const TripPlan = mongoose.model('TripPlan', tripPlanSchema);
