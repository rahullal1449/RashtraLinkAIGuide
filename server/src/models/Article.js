import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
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
    category: {
      type: String,
      required: true,
      enum: ['history', 'geography', 'culture', 'heritage', 'wildlife', 'food', 'education'],
      index: true,
    },
    excerpt: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    stateSlug: {
      type: String,
      default: '',
    },
    tags: [{ type: String }],
    imageUrl: {
      type: String,
      default: '',
    },
    author: {
      type: String,
      default: 'RashtraLink Editorial Team',
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'published',
      index: true,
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

articleSchema.index({ title: 'text', content: 'text', excerpt: 'text' });

export const Article = mongoose.model('Article', articleSchema);
