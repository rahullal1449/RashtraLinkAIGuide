import mongoose from 'mongoose';
import { Bookmark } from '../models/Bookmark.js';
import { sendSuccess, sendError } from '../utils/response.js';

let inMemoryBookmarks = [];

export const getBookmarks = async (req, res, next) => {
  try {
    const { itemType } = req.query;
    if (mongoose.connection.readyState !== 1) {
      let filtered = inMemoryBookmarks.filter((b) => b.userId === (req.user?.id || req.user?._id));
      if (itemType) filtered = filtered.filter((b) => b.itemType === itemType);
      return sendSuccess(res, filtered, 'Bookmarks fetched (Memory mode)', 200, { total: filtered.length });
    }

    const query = { userId: req.user.id };
    if (itemType) query.itemType = itemType;

    const bookmarks = await Bookmark.find(query).sort({ createdAt: -1 });
    return sendSuccess(res, bookmarks, 'Bookmarks fetched', 200, { total: bookmarks.length });
  } catch (err) {
    next(err);
  }
};

export const addBookmark = async (req, res, next) => {
  try {
    const { itemType, itemId, title, slug, subtitle, imageUrl } = req.body;

    if (!itemType || !itemId || !title || !slug) {
      return sendError(res, 'itemType, itemId, title, and slug are required to bookmark', 400);
    }

    const userId = req.user?.id || req.user?._id || 'local-user';

    if (mongoose.connection.readyState !== 1) {
      const existing = inMemoryBookmarks.find((b) => b.userId === userId && b.itemId === itemId);
      if (existing) return sendSuccess(res, existing, 'Item is already bookmarked');
      const newBm = {
        _id: 'bm-' + Date.now(),
        userId,
        itemType,
        itemId,
        title,
        slug,
        subtitle: subtitle || '',
        imageUrl: imageUrl || '',
        createdAt: new Date(),
      };
      inMemoryBookmarks.push(newBm);
      return sendSuccess(res, newBm, 'Bookmark added successfully', 201);
    }

    const existing = await Bookmark.findOne({
      userId,
      itemType,
      itemId,
    });

    if (existing) {
      return sendSuccess(res, existing, 'Item is already bookmarked');
    }

    const bookmark = await Bookmark.create({
      userId,
      itemType,
      itemId,
      title,
      slug,
      subtitle: subtitle || '',
      imageUrl: imageUrl || '',
    });

    return sendSuccess(res, bookmark, 'Bookmark added successfully', 201);
  } catch (err) {
    next(err);
  }
};

export const removeBookmark = async (req, res, next) => {
  try {
    const { id } = req.params;

    const bookmark = await Bookmark.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!bookmark) {
      return sendError(res, 'Bookmark not found or unauthorized', 404);
    }

    return sendSuccess(res, null, 'Bookmark removed successfully');
  } catch (err) {
    next(err);
  }
};
