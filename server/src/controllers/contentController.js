import mongoose from 'mongoose';
import { Destination } from '../models/Destination.js';
import { Personality } from '../models/Personality.js';
import { Festival } from '../models/Festival.js';
import { Article } from '../models/Article.js';
import { State } from '../models/State.js';
import { destinationsData } from '../data/destinationsData.js';
import { personalitiesData } from '../data/personalitiesData.js';
import { festivalsData } from '../data/festivalsData.js';
import { statesData } from '../data/statesData.js';
import { sendSuccess, sendError } from '../utils/response.js';

const isDBConnected = () => mongoose.connection.readyState === 1;

export const getDestinations = async (req, res, next) => {
  try {
    const { stateSlug, category, search, featured, limit = 50, page = 1 } = req.query;

    if (!isDBConnected()) {
      let results = [...destinationsData];
      if (stateSlug) results = results.filter((d) => d.stateSlug === stateSlug.toLowerCase());
      if (category) results = results.filter((d) => d.category === category);
      if (featured === 'true') results = results.filter((d) => d.isFeatured);
      if (search) {
        const q = search.toLowerCase();
        results = results.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            (d.city && d.city.toLowerCase().includes(q)) ||
            (d.description && d.description.toLowerCase().includes(q))
        );
      }
      return sendSuccess(res, results, 'Destinations fetched (In-memory fallback)', 200, {
        total: results.length,
        page: 1,
        totalPages: 1,
      });
    }

    const query = {};
    if (stateSlug) query.stateSlug = stateSlug.toLowerCase();
    if (category) query.category = category;
    if (featured === 'true') query.isFeatured = true;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [destinations, total] = await Promise.all([
      Destination.find(query).skip(skip).limit(parseInt(limit)).sort({ isFeatured: -1, name: 1 }),
      Destination.countDocuments(query),
    ]);

    if (destinations.length === 0 && destinationsData.length > 0 && !search && !stateSlug) {
      return sendSuccess(res, destinationsData, 'Destinations fetched (Dataset fallback)', 200, {
        total: destinationsData.length,
        page: 1,
        totalPages: 1,
      });
    }

    return sendSuccess(res, destinations, 'Destinations fetched', 200, {
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (err) {
    next(err);
  }
};

export const getDestinationBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const target = slug.toLowerCase();

    if (!isDBConnected()) {
      const dest = destinationsData.find((d) => d.slug === target);
      if (!dest) return sendError(res, 'Destination not found', 404);
      return sendSuccess(res, dest);
    }

    let destination = await Destination.findOne({ slug: target });
    if (!destination) {
      destination = destinationsData.find((d) => d.slug === target);
      if (!destination) return sendError(res, 'Destination not found', 404);
    }
    return sendSuccess(res, destination);
  } catch (err) {
    next(err);
  }
};

export const getPersonalities = async (req, res, next) => {
  try {
    const { stateSlug, field, search } = req.query;

    if (!isDBConnected()) {
      let results = [...personalitiesData];
      if (stateSlug) results = results.filter((p) => p.stateSlug === stateSlug.toLowerCase());
      if (field) results = results.filter((p) => p.field === field);
      if (search) {
        const q = search.toLowerCase();
        results = results.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            (p.shortBio && p.shortBio.toLowerCase().includes(q))
        );
      }
      return sendSuccess(res, results, 'Personalities fetched (In-memory fallback)', 200, { total: results.length });
    }

    const query = {};
    if (stateSlug) query.stateSlug = stateSlug.toLowerCase();
    if (field) query.field = field;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { shortBio: { $regex: search, $options: 'i' } },
      ];
    }

    let personalities = await Personality.find(query).sort({ name: 1 });
    if (personalities.length === 0 && personalitiesData.length > 0 && !search && !stateSlug) {
      personalities = personalitiesData;
    }

    return sendSuccess(res, personalities, 'Personalities fetched', 200, { total: personalities.length });
  } catch (err) {
    next(err);
  }
};

export const getFestivals = async (req, res, next) => {
  try {
    const { stateSlug, region, search } = req.query;

    if (!isDBConnected()) {
      let results = [...festivalsData];
      if (stateSlug) results = results.filter((f) => f.stateSlugs && f.stateSlugs.includes(stateSlug.toLowerCase()));
      if (region) results = results.filter((f) => f.region && f.region.toLowerCase() === region.toLowerCase());
      if (search) {
        const q = search.toLowerCase();
        results = results.filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            (f.description && f.description.toLowerCase().includes(q))
        );
      }
      return sendSuccess(res, results, 'Festivals fetched (In-memory fallback)', 200, { total: results.length });
    }

    const query = {};
    if (stateSlug) query.stateSlugs = stateSlug.toLowerCase();
    if (region) query.region = region;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    let festivals = await Festival.find(query).sort({ celebrationMonth: 1, name: 1 });
    if (festivals.length === 0 && festivalsData.length > 0 && !search && !stateSlug) {
      festivals = festivalsData;
    }

    return sendSuccess(res, festivals, 'Festivals fetched', 200, { total: festivals.length });
  } catch (err) {
    next(err);
  }
};

export const getArticles = async (req, res, next) => {
  try {
    const { category, tag, limit = 20, page = 1 } = req.query;
    if (!isDBConnected()) {
      return sendSuccess(res, [], 'Articles fetched', 200, { total: 0, page: 1, totalPages: 0 });
    }

    const query = { status: 'published' };
    if (category) query.category = category;
    if (tag) query.tags = tag;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [articles, total] = await Promise.all([
      Article.find(query).skip(skip).limit(parseInt(limit)).sort({ publishedAt: -1 }),
      Article.countDocuments(query),
    ]);

    return sendSuccess(res, articles, 'Articles fetched', 200, {
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (err) {
    next(err);
  }
};

export const getArticleBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    if (!isDBConnected()) {
      return sendError(res, 'Article not found', 404);
    }
    const article = await Article.findOne({ slug: slug.toLowerCase(), status: 'published' });
    if (!article) {
      return sendError(res, 'Article not found', 404);
    }
    return sendSuccess(res, article);
  } catch (err) {
    next(err);
  }
};

export const globalSearch = async (req, res, next) => {
  try {
    const { q, category } = req.query;
    if (!q || q.trim().length === 0) {
      return sendSuccess(res, { states: [], destinations: [], festivals: [], personalities: [], combined: [] }, 'Empty search query');
    }

    const queryLower = q.trim().toLowerCase();

    // In-memory search if DB not connected
    if (!isDBConnected()) {
      const states = statesData
        .filter(
          (s) =>
            s.name.toLowerCase().includes(queryLower) ||
            s.capital.toLowerCase().includes(queryLower) ||
            (s.overview && s.overview.toLowerCase().includes(queryLower))
        )
        .slice(0, 8)
        .map((s) => ({ ...s, resultType: 'state' }));

      const destinations = destinationsData
        .filter(
          (d) =>
            d.name.toLowerCase().includes(queryLower) ||
            (d.city && d.city.toLowerCase().includes(queryLower)) ||
            (d.description && d.description.toLowerCase().includes(queryLower))
        )
        .slice(0, 8)
        .map((d) => ({ ...d, resultType: 'destination' }));

      const festivals = festivalsData
        .filter(
          (f) =>
            f.name.toLowerCase().includes(queryLower) ||
            (f.description && f.description.toLowerCase().includes(queryLower))
        )
        .slice(0, 6)
        .map((f) => ({ ...f, resultType: 'festival' }));

      const personalities = personalitiesData
        .filter(
          (p) =>
            p.name.toLowerCase().includes(queryLower) ||
            (p.shortBio && p.shortBio.toLowerCase().includes(queryLower))
        )
        .slice(0, 6)
        .map((p) => ({ ...p, resultType: 'personality' }));

      const combined = [...states, ...destinations, ...festivals, ...personalities];
      return sendSuccess(res, { states, destinations, festivals, personalities, combined }, 'Search results retrieved', 200, {
        query: q,
        totalResults: combined.length,
      });
    }

    const searchRegex = { $regex: q.trim(), $options: 'i' };
    const promises = [];

    // Search States
    if (!category || category === 'states') {
      promises.push(
        State.find({
          isPublished: true,
          $or: [{ name: searchRegex }, { capital: searchRegex }, { overview: searchRegex }],
        })
          .select('name slug type capital region bannerImage')
          .limit(6)
          .then((items) => items.map((item) => ({ ...item.toObject(), resultType: 'state' })))
      );
    } else {
      promises.push(Promise.resolve([]));
    }

    // Search Destinations
    if (!category || category === 'destinations') {
      promises.push(
        Destination.find({
          $or: [{ name: searchRegex }, { city: searchRegex }, { description: searchRegex }],
        })
          .select('name slug category city stateName imageUrl')
          .limit(6)
          .then((items) => items.map((item) => ({ ...item.toObject(), resultType: 'destination' })))
      );
    } else {
      promises.push(Promise.resolve([]));
    }

    // Search Festivals
    if (!category || category === 'festivals') {
      promises.push(
        Festival.find({
          $or: [{ name: searchRegex }, { description: searchRegex }],
        })
          .select('name slug region typicalMonthOrSeason description imageUrl')
          .limit(6)
          .then((items) => items.map((item) => ({ ...item.toObject(), resultType: 'festival' })))
      );
    } else {
      promises.push(Promise.resolve([]));
    }

    // Search Personalities
    if (!category || category === 'personalities') {
      promises.push(
        Personality.find({
          $or: [{ name: searchRegex }, { shortBio: searchRegex }, { stateName: searchRegex }],
        })
          .select('name slug field stateName stateSlug imageUrl')
          .limit(6)
          .then((items) => items.map((item) => ({ ...item.toObject(), resultType: 'personality' })))
      );
    } else {
      promises.push(Promise.resolve([]));
    }

    promises.push(Promise.resolve([]));

    const [states, destinations, festivals, personalities, articles] = await Promise.all(promises);
    const combined = [...states, ...destinations, ...festivals, ...personalities, ...articles];

    return sendSuccess(
      res,
      {
        states,
        destinations,
        festivals,
        personalities,
        articles,
        combined,
      },
      'Search results retrieved',
      200,
      { query: q, totalResults: combined.length }
    );
  } catch (err) {
    next(err);
  }
};
