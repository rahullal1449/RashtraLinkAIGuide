import mongoose from 'mongoose';
import { State } from '../models/State.js';
import { Destination } from '../models/Destination.js';
import { Festival } from '../models/Festival.js';
import { Personality } from '../models/Personality.js';
import { statesData } from '../data/statesData.js';
import { destinationsData } from '../data/destinationsData.js';
import { festivalsData } from '../data/festivalsData.js';
import { personalitiesData } from '../data/personalitiesData.js';
import { sendSuccess, sendError } from '../utils/response.js';

// Helper to check if MongoDB is active
const isDBConnected = () => mongoose.connection.readyState === 1;

export const getAllStates = async (req, res, next) => {
  try {
    const { type, region, search, sort = 'name' } = req.query;

    if (!isDBConnected()) {
      // Memory fallback when MongoDB is not connected
      let results = [...statesData];
      if (type) results = results.filter((s) => s.type === type);
      if (region) results = results.filter((s) => s.region.toLowerCase() === region.toLowerCase());
      if (search) {
        const q = search.toLowerCase();
        results = results.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.capital.toLowerCase().includes(q) ||
            (s.overview && s.overview.toLowerCase().includes(q))
        );
      }
      if (sort === 'area') results.sort((a, b) => (b.areaKm2 || 0) - (a.areaKm2 || 0));
      else if (sort === 'population') results.sort((a, b) => (b.population || 0) - (a.population || 0));
      else if (sort === 'literacy') results.sort((a, b) => (b.literacyRate || 0) - (a.literacyRate || 0));
      else results.sort((a, b) => a.name.localeCompare(b.name));

      return sendSuccess(res, results, 'States retrieved successfully (In-memory fallback)', 200, {
        total: results.length,
        filteredBy: { type, region, search },
      });
    }

    const query = { isPublished: true };

    if (type) {
      query.type = type;
    }

    if (region) {
      query.region = region;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { capital: { $regex: search, $options: 'i' } },
        { overview: { $regex: search, $options: 'i' } },
      ];
    }

    const sortOptions = {};
    if (sort === 'name') sortOptions.name = 1;
    else if (sort === 'area') sortOptions.areaKm2 = -1;
    else if (sort === 'population') sortOptions.population = -1;
    else if (sort === 'literacy') sortOptions.literacyRate = -1;
    else sortOptions.name = 1;

    const states = await State.find(query)
      .select('name slug type capital region areaKm2 population literacyRate bannerImage officialLanguages overview formationDate')
      .sort(sortOptions);

    // If database is connected but empty, serve from seeded data
    if (states.length === 0 && statesData.length > 0) {
      return sendSuccess(res, statesData, 'States retrieved successfully (Dataset fallback)', 200, {
        total: statesData.length,
      });
    }

    return sendSuccess(res, states, 'States retrieved successfully', 200, {
      total: states.length,
      filteredBy: { type, region, search },
    });
  } catch (err) {
    next(err);
  }
};

export const getStateBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const targetSlug = slug.toLowerCase();

    if (!isDBConnected()) {
      const state = statesData.find((s) => s.slug === targetSlug);
      if (!state) {
        return sendError(res, `State or Union Territory '${slug}' not found`, 404);
      }
      const destinations = destinationsData.filter((d) => d.stateSlug === targetSlug);
      const personalities = personalitiesData.filter((p) => p.stateSlug === targetSlug);
      const festivals = festivalsData.filter((f) => f.stateSlugs && f.stateSlugs.includes(targetSlug));

      return sendSuccess(res, {
        state,
        destinations,
        personalities,
        festivals,
      });
    }

    let state = await State.findOne({ slug: targetSlug });
    if (!state) {
      // Check fallback data
      state = statesData.find((s) => s.slug === targetSlug);
      if (!state) {
        return sendError(res, `State or Union Territory '${slug}' not found`, 404);
      }
    }

    const [destinations, personalities, festivals] = await Promise.all([
      Destination.find({ stateSlug: state.slug }).limit(10),
      Personality.find({ stateSlug: state.slug }).limit(8),
      Festival.find({ stateSlugs: state.slug }).limit(8),
    ]);

    return sendSuccess(res, {
      state,
      destinations: destinations.length > 0 ? destinations : destinationsData.filter((d) => d.stateSlug === targetSlug),
      personalities: personalities.length > 0 ? personalities : personalitiesData.filter((p) => p.stateSlug === targetSlug),
      festivals: festivals.length > 0 ? festivals : festivalsData.filter((f) => f.stateSlugs && f.stateSlugs.includes(targetSlug)),
    });
  } catch (err) {
    next(err);
  }
};

export const getRegions = async (req, res, next) => {
  try {
    const regions = ['North', 'South', 'East', 'West', 'Central', 'Northeast'];

    if (!isDBConnected()) {
      const summary = regions.map((reg) => {
        const inRegion = statesData.filter((s) => s.region.toLowerCase() === reg.toLowerCase());
        return {
          region: reg,
          count: inRegion.length,
          states: inRegion,
        };
      });
      return sendSuccess(res, summary, 'Regions aggregated successfully');
    }

    const summary = await Promise.all(
      regions.map(async (reg) => {
        const statesInRegion = await State.find({ region: reg, isPublished: true }).select('name slug type capital bannerImage');
        return {
          region: reg,
          count: statesInRegion.length,
          states: statesInRegion,
        };
      })
    );

    return sendSuccess(res, summary, 'Regions aggregated successfully');
  } catch (err) {
    next(err);
  }
};

export const compareStates = async (req, res, next) => {
  try {
    const { slugs } = req.query;
    if (!slugs) {
      return sendError(res, 'Please provide state slugs to compare (e.g., slugs=rajasthan,kerala)', 400);
    }

    const slugArray = slugs
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 4);

    if (slugArray.length < 2) {
      return sendError(res, 'Please provide at least 2 state slugs to compare', 400);
    }

    let states = [];
    if (isDBConnected()) {
      states = await State.find({ slug: { $in: slugArray } });
    }

    if (states.length < 2) {
      states = statesData.filter((s) => slugArray.includes(s.slug));
    }

    if (states.length < 2) {
      return sendError(res, 'Could not find enough matching states to perform comparison', 404);
    }

    const comparison = states.map((st) => ({
      name: st.name,
      slug: st.slug,
      type: st.type,
      capital: st.capital,
      region: st.region,
      areaKm2: { value: st.areaKm2, unit: 'sq km', formatted: `${(st.areaKm2 || 0).toLocaleString('en-IN')} km²` },
      population: { value: st.population, formatted: (st.population || 0).toLocaleString('en-IN') },
      literacyRate: { value: st.literacyRate, unit: '%', formatted: `${st.literacyRate || 0}%` },
      officialLanguages: st.officialLanguages || [],
      terrain: st.geography?.terrain || 'Diverse',
      climate: st.geography?.climate || 'Varied',
      forestCoverKm2: st.geography?.forestCoverKm2 || 0,
      majorIndustries: st.economy?.majorIndustries || [],
      agriculturalProducts: st.economy?.agriculturalProducts || [],
      signatureDishes: st.foodSummary?.signatureDishes || [],
      danceForms: st.culture?.danceForms || [],
      bannerImage: st.bannerImage,
      officialWebsite: st.officialWebsite,
    }));

    return sendSuccess(res, comparison, 'Comparison generated successfully');
  } catch (err) {
    next(err);
  }
};
