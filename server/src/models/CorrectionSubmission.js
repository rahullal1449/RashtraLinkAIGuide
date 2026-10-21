import mongoose from 'mongoose';

const correctionSubmissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    userEmail: {
      type: String,
      required: true,
      trim: true,
    },
    targetType: {
      type: String,
      required: true,
      enum: ['state', 'destination', 'personality', 'festival', 'article', 'quiz'],
    },
    targetSlug: {
      type: String,
      required: true,
    },
    targetTitle: {
      type: String,
      required: true,
    },
    issueType: {
      type: String,
      required: true,
      enum: ['factual_error', 'outdated_stat', 'broken_source', 'typo', 'missing_context'],
    },
    proposedCorrection: {
      type: String,
      required: true,
    },
    supportingSourceUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    moderationNotes: {
      type: String,
      default: '',
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export const CorrectionSubmission = mongoose.model('CorrectionSubmission', correctionSubmissionSchema);
