import { State } from '../models/State.js';
import { Destination } from '../models/Destination.js';
import { Personality } from '../models/Personality.js';
import { Festival } from '../models/Festival.js';
import { Article } from '../models/Article.js';
import { Quiz } from '../models/Quiz.js';
import { QuizQuestion } from '../models/QuizQuestion.js';
import { User } from '../models/User.js';
import { CorrectionSubmission } from '../models/CorrectionSubmission.js';
import { AuditLog } from '../models/AuditLog.js';
import { sendSuccess, sendError } from '../utils/response.js';

// Helper to log admin actions
const logAction = async (admin, action, targetType, targetId, details = {}) => {
  try {
    await AuditLog.create({
      adminId: admin.id,
      adminEmail: admin.email,
      action,
      targetType,
      targetId: String(targetId),
      details,
    });
  } catch (err) {
    console.warn('[AuditLog] Failed to record admin log:', err.message);
  }
};

import mongoose from 'mongoose';
import { destinationsData } from '../data/destinationsData.js';
import { festivalsData } from '../data/festivalsData.js';
import { personalitiesData } from '../data/personalitiesData.js';

export const getDashboardStats = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return sendSuccess(res, {
        coverage: {
          statesCount: 28,
          utsCount: 8,
          totalTerritories: 36,
          isCompleteTerritoryCoverage: true,
          destinationsCount: destinationsData.length,
          festivalsCount: festivalsData.length,
          personalitiesCount: personalitiesData.length,
          articlesCount: 6,
          quizzesCount: 3,
        },
        community: {
          usersCount: 1,
          pendingCorrectionsCount: 0,
          totalCorrectionsCount: 0,
        },
        recentCorrections: [],
        recentLogs: [],
      });
    }
    const [
      statesCount,
      utsCount,
      destinationsCount,
      festivalsCount,
      personalitiesCount,
      articlesCount,
      usersCount,
      quizzesCount,
      pendingCorrectionsCount,
      totalCorrectionsCount,
      recentCorrections,
      recentLogs,
    ] = await Promise.all([
      State.countDocuments({ type: 'state' }),
      State.countDocuments({ type: 'union_territory' }),
      Destination.countDocuments(),
      Festival.countDocuments(),
      Personality.countDocuments(),
      Article.countDocuments(),
      User.countDocuments(),
      Quiz.countDocuments(),
      CorrectionSubmission.countDocuments({ status: 'pending' }),
      CorrectionSubmission.countDocuments(),
      CorrectionSubmission.find().sort({ createdAt: -1 }).limit(5),
      AuditLog.find().sort({ createdAt: -1 }).limit(8),
    ]);

    return sendSuccess(res, {
      coverage: {
        statesCount,
        utsCount,
        totalTerritories: statesCount + utsCount,
        isCompleteTerritoryCoverage: statesCount === 28 && utsCount === 8,
      },
      counts: {
        destinationsCount,
        festivalsCount,
        personalitiesCount,
        articlesCount,
        usersCount,
        quizzesCount,
        totalCorrectionsCount,
        pendingCorrectionsCount,
      },
      recentCorrections,
      recentLogs,
    }, 'Live administrative statistics retrieved');
  } catch (err) {
    next(err);
  }
};

// --- STATES CMS ---
export const createState = async (req, res, next) => {
  try {
    const state = await State.create(req.body);
    await logAction(req.user, 'CREATE_STATE', 'State', state._id, { name: state.name, slug: state.slug });
    return sendSuccess(res, state, 'State created successfully', 201);
  } catch (err) {
    next(err);
  }
};

export const updateState = async (req, res, next) => {
  try {
    const { id } = req.params;
    const state = await State.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!state) return sendError(res, 'State not found', 404);

    await logAction(req.user, 'UPDATE_STATE', 'State', state._id, { name: state.name });
    return sendSuccess(res, state, 'State updated successfully');
  } catch (err) {
    next(err);
  }
};

export const deleteState = async (req, res, next) => {
  try {
    const { id } = req.params;
    const state = await State.findByIdAndDelete(id);
    if (!state) return sendError(res, 'State not found', 404);

    await logAction(req.user, 'DELETE_STATE', 'State', id, { name: state.name });
    return sendSuccess(res, null, 'State deleted successfully');
  } catch (err) {
    next(err);
  }
};

// --- DESTINATIONS CMS ---
export const createDestination = async (req, res, next) => {
  try {
    const destination = await Destination.create(req.body);
    await logAction(req.user, 'CREATE_DESTINATION', 'Destination', destination._id, { name: destination.name });
    return sendSuccess(res, destination, 'Destination created', 201);
  } catch (err) {
    next(err);
  }
};

export const updateDestination = async (req, res, next) => {
  try {
    const { id } = req.params;
    const destination = await Destination.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!destination) return sendError(res, 'Destination not found', 404);

    await logAction(req.user, 'UPDATE_DESTINATION', 'Destination', destination._id, { name: destination.name });
    return sendSuccess(res, destination, 'Destination updated');
  } catch (err) {
    next(err);
  }
};

export const deleteDestination = async (req, res, next) => {
  try {
    const { id } = req.params;
    const destination = await Destination.findByIdAndDelete(id);
    if (!destination) return sendError(res, 'Destination not found', 404);

    await logAction(req.user, 'DELETE_DESTINATION', 'Destination', id, { name: destination.name });
    return sendSuccess(res, null, 'Destination deleted');
  } catch (err) {
    next(err);
  }
};

// --- FESTIVALS CMS ---
export const createFestival = async (req, res, next) => {
  try {
    const festival = await Festival.create(req.body);
    await logAction(req.user, 'CREATE_FESTIVAL', 'Festival', festival._id, { name: festival.name });
    return sendSuccess(res, festival, 'Festival created', 201);
  } catch (err) {
    next(err);
  }
};

export const updateFestival = async (req, res, next) => {
  try {
    const { id } = req.params;
    const festival = await Festival.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!festival) return sendError(res, 'Festival not found', 404);

    await logAction(req.user, 'UPDATE_FESTIVAL', 'Festival', festival._id, { name: festival.name });
    return sendSuccess(res, festival, 'Festival updated');
  } catch (err) {
    next(err);
  }
};

export const deleteFestival = async (req, res, next) => {
  try {
    const { id } = req.params;
    const festival = await Festival.findByIdAndDelete(id);
    if (!festival) return sendError(res, 'Festival not found', 404);

    await logAction(req.user, 'DELETE_FESTIVAL', 'Festival', id, { name: festival.name });
    return sendSuccess(res, null, 'Festival deleted');
  } catch (err) {
    next(err);
  }
};

// --- PERSONALITIES CMS ---
export const createPersonality = async (req, res, next) => {
  try {
    const personality = await Personality.create(req.body);
    await logAction(req.user, 'CREATE_PERSONALITY', 'Personality', personality._id, { name: personality.name });
    return sendSuccess(res, personality, 'Personality created', 201);
  } catch (err) {
    next(err);
  }
};

export const updatePersonality = async (req, res, next) => {
  try {
    const { id } = req.params;
    const personality = await Personality.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!personality) return sendError(res, 'Personality not found', 404);

    await logAction(req.user, 'UPDATE_PERSONALITY', 'Personality', personality._id, { name: personality.name });
    return sendSuccess(res, personality, 'Personality updated');
  } catch (err) {
    next(err);
  }
};

export const deletePersonality = async (req, res, next) => {
  try {
    const { id } = req.params;
    const personality = await Personality.findByIdAndDelete(id);
    if (!personality) return sendError(res, 'Personality not found', 404);

    await logAction(req.user, 'DELETE_PERSONALITY', 'Personality', id, { name: personality.name });
    return sendSuccess(res, null, 'Personality deleted');
  } catch (err) {
    next(err);
  }
};

// --- ARTICLES CMS ---
export const createArticle = async (req, res, next) => {
  try {
    const article = await Article.create(req.body);
    await logAction(req.user, 'CREATE_ARTICLE', 'Article', article._id, { title: article.title });
    return sendSuccess(res, article, 'Article created', 201);
  } catch (err) {
    next(err);
  }
};

export const updateArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const article = await Article.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!article) return sendError(res, 'Article not found', 404);

    await logAction(req.user, 'UPDATE_ARTICLE', 'Article', article._id, { title: article.title });
    return sendSuccess(res, article, 'Article updated');
  } catch (err) {
    next(err);
  }
};

export const deleteArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const article = await Article.findByIdAndDelete(id);
    if (!article) return sendError(res, 'Article not found', 404);

    await logAction(req.user, 'DELETE_ARTICLE', 'Article', id, { title: article.title });
    return sendSuccess(res, null, 'Article deleted');
  } catch (err) {
    next(err);
  }
};

// --- CORRECTIONS MODERATION ---
export const getCorrections = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = status ? { status } : {};
    const corrections = await CorrectionSubmission.find(query).sort({ createdAt: -1 });
    return sendSuccess(res, corrections, 'Corrections list retrieved');
  } catch (err) {
    next(err);
  }
};

export const moderateCorrection = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, moderationNotes } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return sendError(res, "Status must be 'approved' or 'rejected'", 400);
    }

    const correction = await CorrectionSubmission.findByIdAndUpdate(
      id,
      {
        status,
        moderationNotes: moderationNotes || '',
        reviewedBy: req.user.id,
      },
      { new: true }
    );

    if (!correction) return sendError(res, 'Correction record not found', 404);

    await logAction(req.user, `MODERATE_CORRECTION_${status.toUpperCase()}`, 'CorrectionSubmission', correction._id, {
      status,
    });

    return sendSuccess(res, correction, `Correction marked as ${status}`);
  } catch (err) {
    next(err);
  }
};

// --- AUDIT LOGS ---
export const getAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
    return sendSuccess(res, logs, 'Audit logs fetched');
  } catch (err) {
    next(err);
  }
};
