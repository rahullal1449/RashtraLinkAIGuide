import mongoose from 'mongoose';

const flashcardDeckSchema = new mongoose.Schema(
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
    },
    category: {
      type: String,
      required: true,
      enum: ['capitals', 'languages', 'festivals', 'personalities', 'geography', 'heritage'],
    },
    description: {
      type: String,
      default: '',
    },
    cardCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const flashcardSchema = new mongoose.Schema(
  {
    deckId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FlashcardDeck',
      required: true,
      index: true,
    },
    front: {
      type: String,
      required: true,
    },
    back: {
      type: String,
      required: true,
    },
    hint: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

export const FlashcardDeck = mongoose.model('FlashcardDeck', flashcardDeckSchema);
export const Flashcard = mongoose.model('Flashcard', flashcardSchema);
