import mongoose from 'mongoose';

const festivalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Festival name is required'],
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
    stateSlugs: [{ type: String, trim: true }],
    region: {
      type: String,
      enum: ['Pan-India', 'North', 'South', 'East', 'West', 'Central', 'Northeast'],
      default: 'Pan-India',
    },
    typicalMonthOrSeason: {
      type: String,
      required: true,
    },
    isLunarCalendar: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      required: true,
    },
    culturalSignificance: {
      type: String,
      default: '',
    },
    traditions: [{ type: String }],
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

festivalSchema.index({ name: 'text', description: 'text' });

export const Festival = mongoose.model('Festival', festivalSchema);
