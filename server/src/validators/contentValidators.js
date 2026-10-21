import { z } from 'zod';

export const stateSchemaValidator = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  type: z.enum(['state', 'union_territory']),
  capital: z.string().min(2),
  formationDate: z.string().optional(),
  region: z.enum(['North', 'South', 'East', 'West', 'Central', 'Northeast']),
  officialLanguages: z.array(z.string()).default([]),
  spokenLanguages: z.array(z.string()).default([]),
  overview: z.string().min(20),
  officialWebsite: z.string().url().optional().or(z.literal('')),
  areaKm2: z.number().nonnegative().optional(),
  population: z.number().nonnegative().optional(),
  literacyRate: z.number().min(0).max(100).optional(),
});

export const destinationSchemaValidator = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  stateSlug: z.string().min(2),
  stateName: z.string().min(2),
  category: z.enum(['heritage', 'nature', 'spiritual', 'adventure', 'cultural']),
  city: z.string().optional(),
  description: z.string().min(20),
  highlights: z.array(z.string()).default([]),
  bestTimeToVisit: z.string().optional(),
  imageUrl: z.string().optional(),
});

export const correctionSubmissionValidator = z.object({
  userEmail: z.string().email(),
  targetType: z.enum(['state', 'destination', 'personality', 'festival', 'article', 'quiz']),
  targetSlug: z.string().min(1),
  targetTitle: z.string().min(1),
  issueType: z.enum(['factual_error', 'outdated_stat', 'broken_source', 'typo', 'missing_context']),
  proposedCorrection: z.string().min(10, 'Please explain your proposed correction with enough detail'),
  supportingSourceUrl: z.string().url('Please enter a valid supporting source URL').optional().or(z.literal('')),
});

export const tripPlanValidator = z.object({
  title: z.string().min(2).max(100),
  stateSlug: z.string().min(1),
  stateName: z.string().min(1),
  durationDays: z.number().int().min(1).max(30),
  budgetLevel: z.enum(['Budget', 'Moderate', 'Comfortable', 'Luxury']).optional(),
  interests: z.array(z.string()).default([]),
  stops: z.array(
    z.object({
      day: z.number().int().min(1),
      destinationName: z.string().min(1),
      city: z.string().optional(),
      notes: z.string().optional(),
      coordinates: z
        .object({
          lat: z.number().optional(),
          lng: z.number().optional(),
        })
        .optional(),
    })
  ).default([]),
  notes: z.string().optional(),
});
