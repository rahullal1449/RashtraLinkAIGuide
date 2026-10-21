import mongoose from 'mongoose';

const stateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'State name is required'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['state', 'union_territory'],
      default: 'state',
      index: true,
    },
    capital: {
      type: String,
      required: [true, 'Capital is required'],
      trim: true,
    },
    formationDate: {
      type: String,
      default: '',
    },
    region: {
      type: String,
      required: true,
      enum: ['North', 'South', 'East', 'West', 'Central', 'Northeast'],
      index: true,
    },
    officialLanguages: [{ type: String, trim: true }],
    spokenLanguages: [{ type: String, trim: true }],
    overview: {
      type: String,
      required: [true, 'Overview description is required'],
    },
    officialWebsite: {
      type: String,
      default: '',
    },
    areaKm2: {
      type: Number,
      default: 0,
    },
    population: {
      type: Number,
      default: 0,
    },
    literacyRate: {
      type: Number,
      default: 0,
    },
    geography: {
      terrain: { type: String, default: '' },
      majorRivers: [{ type: String }],
      mountainRanges: [{ type: String }],
      climate: { type: String, default: '' },
      forestCoverKm2: { type: Number, default: 0 },
      nationalParksCount: { type: Number, default: 0 },
    },
    history: {
      summary: { type: String, default: '' },
      timeline: [
        {
          era: { type: String, required: true },
          century: { type: String, default: '' },
          event: { type: String, required: true },
        },
      ],
      keySites: [{ type: String }],
    },
    culture: {
      traditionalClothing: { type: String, default: '' },
      danceForms: [{ type: String }],
      musicForms: [{ type: String }],
      artsAndCrafts: [{ type: String }],
      customs: { type: String, default: '' },
    },
    economy: {
      summary: { type: String, default: '' },
      majorIndustries: [{ type: String }],
      agriculturalProducts: [{ type: String }],
      notableInstitutions: [{ type: String }],
    },
    foodSummary: {
      summary: { type: String, default: '' },
      signatureDishes: [{ type: String }],
    },
    festivalsSummary: {
      summary: { type: String, default: '' },
      majorFestivals: [{ type: String }],
    },
    tourismSummary: {
      summary: { type: String, default: '' },
      bestTimeToVisit: { type: String, default: '' },
      attractionsCount: { type: Number, default: 0 },
    },
    stateEmblems: {
      stateAnimal: { type: String, default: '' },
      stateBird: { type: String, default: '' },
      stateFlower: { type: String, default: '' },
      stateTree: { type: String, default: '' },
    },
    bannerImage: {
      type: String,
      default: '',
    },
    galleryImages: [{ type: String }],
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    lastVerifiedAt: {
      type: Date,
      default: Date.now,
    },
    sources: [
      {
        title: { type: String, required: true },
        url: { type: String, default: '' },
        publisher: { type: String, default: '' },
        accessDate: { type: String, default: '' },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Full text search index
stateSchema.index({
  name: 'text',
  capital: 'text',
  overview: 'text',
  'culture.danceForms': 'text',
  'festivalsSummary.majorFestivals': 'text',
  'foodSummary.signatureDishes': 'text',
});

export const State = mongoose.model('State', stateSchema);
