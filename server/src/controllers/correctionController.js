import { CorrectionSubmission } from '../models/CorrectionSubmission.js';
import { correctionSubmissionValidator } from '../validators/contentValidators.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const submitCorrection = async (req, res, next) => {
  try {
    const validated = correctionSubmissionValidator.parse(req.body);

    const submission = await CorrectionSubmission.create({
      ...validated,
      userId: req.user ? req.user.id : null,
      status: 'pending',
    });

    return sendSuccess(
      res,
      submission,
      'Thank you! Your correction suggestion has been submitted for editorial review.',
      201
    );
  } catch (err) {
    next(err);
  }
};

export const getMyCorrections = async (req, res, next) => {
  try {
    const submissions = await CorrectionSubmission.find({
      $or: [{ userId: req.user.id }, { userEmail: req.user.email }],
    }).sort({ createdAt: -1 });

    return sendSuccess(res, submissions, 'User submissions retrieved');
  } catch (err) {
    next(err);
  }
};
