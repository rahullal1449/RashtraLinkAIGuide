import { TripPlan } from '../models/TripPlan.js';
import { Destination } from '../models/Destination.js';
import { State } from '../models/State.js';
import { tripPlanValidator } from '../validators/contentValidators.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const createTripPlan = async (req, res, next) => {
  try {
    const validated = tripPlanValidator.parse(req.body);

    const trip = await TripPlan.create({
      ...validated,
      userId: req.user.id,
    });

    return sendSuccess(res, trip, 'Trip itinerary created successfully', 201);
  } catch (err) {
    next(err);
  }
};

export const getUserTripPlans = async (req, res, next) => {
  try {
    const trips = await TripPlan.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return sendSuccess(res, trips, 'User trip plans retrieved');
  } catch (err) {
    next(err);
  }
};

export const getTripPlanById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const trip = await TripPlan.findById(id);
    if (!trip) {
      return sendError(res, 'Trip plan not found', 404);
    }

    // Accessible if public or owner
    if (!trip.isPublic && (!req.user || req.user.id !== trip.userId.toString())) {
      return sendError(res, 'You do not have access to view this private itinerary', 403);
    }

    return sendSuccess(res, trip);
  } catch (err) {
    next(err);
  }
};

export const updateTripPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const trip = await TripPlan.findOne({ _id: id, userId: req.user.id });
    if (!trip) {
      return sendError(res, 'Trip plan not found or unauthorized', 404);
    }

    const { title, durationDays, budgetLevel, stops, isPublic, notes, interests } = req.body;
    if (title !== undefined) trip.title = title;
    if (durationDays !== undefined) trip.durationDays = durationDays;
    if (budgetLevel !== undefined) trip.budgetLevel = budgetLevel;
    if (stops !== undefined) trip.stops = stops;
    if (isPublic !== undefined) trip.isPublic = isPublic;
    if (notes !== undefined) trip.notes = notes;
    if (interests !== undefined) trip.interests = interests;

    await trip.save();
    return sendSuccess(res, trip, 'Trip plan updated successfully');
  } catch (err) {
    next(err);
  }
};

export const deleteTripPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const trip = await TripPlan.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!trip) {
      return sendError(res, 'Trip plan not found or unauthorized', 404);
    }
    return sendSuccess(res, null, 'Trip plan deleted successfully');
  } catch (err) {
    next(err);
  }
};

export const generateSmartItinerary = async (req, res, next) => {
  try {
    const { stateSlug, durationDays = 3, category } = req.body;
    if (!stateSlug) {
      return sendError(res, 'stateSlug is required', 400);
    }

    const state = await State.findOne({ slug: stateSlug.toLowerCase() });
    if (!state) {
      return sendError(res, 'State not found', 404);
    }

    const query = { stateSlug: state.slug };
    if (category) query.category = category;

    const destinations = await Destination.find(query).limit(15);

    const stops = [];
    const days = Math.min(Math.max(parseInt(durationDays) || 3, 1), 7);

    // Group real verified destinations into a day-by-day itinerary
    for (let day = 1; day <= days; day++) {
      const destIndex = (day - 1) % (destinations.length || 1);
      const dest = destinations[destIndex];

      if (dest) {
        stops.push({
          day,
          destinationName: dest.name,
          city: dest.city || state.capital,
          notes: `Explore ${dest.name} (${dest.category} landmark). Highlights: ${(dest.highlights || []).slice(0, 2).join(', ') || 'Local heritage and architecture'}.`,
          coordinates: dest.coordinates,
        });
      } else {
        stops.push({
          day,
          destinationName: `${state.capital} Central Sightseeing`,
          city: state.capital,
          notes: `Visit the cultural heart and local markets in ${state.capital}.`,
          coordinates: { lat: 20.5937, lng: 78.9629 },
        });
      }
    }

    return sendSuccess(res, {
      title: `${days}-Day Discovery Tour of ${state.name}`,
      stateSlug: state.slug,
      stateName: state.name,
      durationDays: days,
      stops,
      verifiedSourceCount: destinations.length,
    }, 'Itinerary suggested using database destinations');
  } catch (err) {
    next(err);
  }
};
