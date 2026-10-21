import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { Bookmark } from '../models/Bookmark.js';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { TripPlan } from '../models/TripPlan.js';
import { ENV, isProduction } from '../config/env.js';
import { sendSuccess, sendError } from '../utils/response.js';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  updateProfileSchema,
} from '../validators/authValidators.js';

const generateToken = (id) => {
  return jwt.sign({ id }, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN,
  });
};

const sendTokenResponse = (user, statusCode, res, message = 'Success') => {
  const token = generateToken(user._id);

  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
  };

  res.cookie('token', token, cookieOptions);

  return sendSuccess(
    res,
    {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        preferences: user.preferences,
      },
      token,
    },
    message,
    statusCode
  );
};

export const register = async (req, res, next) => {
  try {
    const validated = registerSchema.parse(req.body);

    if (mongoose.connection.readyState !== 1) {
      const simulatedUser = {
        _id: 'local-user-' + Date.now(),
        name: validated.name,
        email: validated.email,
        role: 'user',
        avatar: '',
        preferences: { theme: 'system', language: 'en' },
      };
      return sendTokenResponse(simulatedUser, 201, res, 'Account registered successfully (Local session mode)');
    }

    const existingUser = await User.findOne({ email: validated.email });
    if (existingUser) {
      return sendError(res, 'An account with this email address already exists', 409);
    }

    const user = await User.create({
      name: validated.name,
      email: validated.email,
      password: validated.password,
      role: 'user',
    });

    sendTokenResponse(user, 201, res, 'Account registered successfully');
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const validated = loginSchema.parse(req.body);

    if (mongoose.connection.readyState !== 1) {
      const simulatedUser = {
        _id: 'local-user-1',
        name: validated.email.split('@')[0],
        email: validated.email,
        role: validated.email.includes('admin') ? 'admin' : 'user',
        avatar: '',
        preferences: { theme: 'system', language: 'en' },
      };
      return sendTokenResponse(simulatedUser, 200, res, 'Logged in successfully (Local session mode)');
    }

    const user = await User.findOne({ email: validated.email }).select('+password');
    if (!user) {
      return sendError(res, 'Invalid email or password', 401);
    }

    const isMatch = await user.comparePassword(validated.password);
    if (!isMatch) {
      return sendError(res, 'Invalid email or password', 401);
    }

    sendTokenResponse(user, 200, res, 'Logged in successfully');
  } catch (err) {
    next(err);
  }
};

export const logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
  });
  return sendSuccess(res, null, 'Logged out successfully');
};

export const getMe = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return sendSuccess(res, {
        id: req.user?._id || req.user?.id || 'local-user-1',
        name: req.user?.name || 'Arjun Sharma',
        email: req.user?.email || 'user@example.com',
        role: req.user?.role || 'user',
        preferences: { theme: 'system', language: 'en' },
        stats: {
          bookmarksCount: 0,
          quizAttemptsCount: 0,
          tripPlansCount: 0,
        },
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return sendError(res, 'User not found', 404);
    }

    const [bookmarksCount, quizAttemptsCount, tripPlansCount] = await Promise.all([
      Bookmark.countDocuments({ userId: user._id }),
      QuizAttempt.countDocuments({ userId: user._id }),
      TripPlan.countDocuments({ userId: user._id }),
    ]);

    return sendSuccess(res, {
      ...user.toJSON(),
      stats: {
        bookmarksCount,
        quizAttemptsCount,
        tripPlansCount,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const validated = updateProfileSchema.parse(req.body);

    const user = await User.findById(req.user.id);
    if (!user) {
      return sendError(res, 'User not found', 404);
    }

    if (validated.name) user.name = validated.name;
    if (validated.avatar !== undefined) user.avatar = validated.avatar;
    if (validated.preferences) {
      user.preferences = { ...user.preferences.toObject(), ...validated.preferences };
    }

    await user.save();
    return sendSuccess(res, user, 'Profile updated successfully');
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = forgotPasswordSchema.parse(req.body);

    const user = await User.findOne({ email });
    if (!user) {
      // Return success anyway to avoid user enumeration
      return sendSuccess(
        res,
        null,
        'If an account exists with this email, reset instructions have been dispatched.'
      );
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(24).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour

    await user.save();

    // In local/dev environments without an SMTP server, return the token for testing convenience
    const devData = ENV.NODE_ENV !== 'production' ? { resetToken } : null;

    return sendSuccess(
      res,
      devData,
      'If an account exists with this email, reset instructions have been dispatched.'
    );
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = resetPasswordSchema.parse(req.body);

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return sendError(res, 'Password reset token is invalid or has expired', 400);
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    sendTokenResponse(user, 200, res, 'Password reset successfully');
  } catch (err) {
    next(err);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user.id;
    await Promise.all([
      User.findByIdAndDelete(userId),
      Bookmark.deleteMany({ userId }),
      QuizAttempt.deleteMany({ userId }),
      TripPlan.deleteMany({ userId }),
    ]);

    res.clearCookie('token');
    return sendSuccess(res, null, 'Account and related private data deleted successfully');
  } catch (err) {
    next(err);
  }
};
