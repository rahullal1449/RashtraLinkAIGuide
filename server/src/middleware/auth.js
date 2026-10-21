import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { ENV } from '../config/env.js';
import { User } from '../models/User.js';
import { sendError } from '../utils/response.js';

export const protect = async (req, res, next) => {
  let token = null;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return sendError(res, 'Not authorized, please log in to access this resource', 401);
  }

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET);

    if (mongoose.connection.readyState !== 1) {
      req.user = {
        _id: decoded.id,
        id: decoded.id,
        name: 'Local User',
        email: decoded.id.includes('admin') ? ENV.ADMIN_EMAIL : 'local@rashtralink.in',
        role: decoded.id.includes('admin') ? 'admin' : 'user',
        preferences: { interests: [] },
      };
      return next();
    }

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return sendError(res, 'User no longer exists', 401);
    }
    req.user = user;
    next();
  } catch (error) {
    return sendError(res, 'Not authorized, invalid or expired token', 401);
  }
};

export const optionalAuth = async (req, res, next) => {
  let token = null;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
  } catch (err) {
    req.user = null;
  }
  next();
};

export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendError(res, 'Not authorized, please log in', 401);
    }
    if (!roles.includes(req.user.role)) {
      return sendError(res, `Forbidden: role '${req.user.role}' does not have permission for this resource`, 403);
    }
    next();
  };
};
