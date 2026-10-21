import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  sources: [
    {
      title: { type: String },
      url: { type: String },
      stateSlug: { type: String },
    },
  ],
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const chatConversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    title: {
      type: String,
      default: 'New Exploration',
    },
    messages: [messageSchema],
  },
  {
    timestamps: true,
  }
);

export const ChatConversation = mongoose.model('ChatConversation', chatConversationSchema);
