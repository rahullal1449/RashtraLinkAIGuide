import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Trophy,
  Landmark,
  Compass,
  Clock,
  BookOpen,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Award,
  Calendar,
  MapPin,
  Volume2,
  Wallet,
  Send
} from 'lucide-react';

const VERIFIED_FACTS = [
  {
    id: 'root-bridges',
    category: 'Indigenous Bio-Engineering',
    title: 'The Living Root Bridges of Meghalaya',
    fact: 'In the southern Khasi and Jaintia Hills, indigenous communities weave aerial roots of Ficus elastica trees across mountain rivers. Unlike concrete spans, living root bridges strengthen with age and endure for over 500 years.',
    stateName: 'Meghalaya',
    stateSlug: 'meghalaya',
  },
  {
    id: 'chola-vimana',
    category: 'Chola Architectural Engineering',
    title: 'Brihadisvara Temple’s 80-Tonne Monolith, Thanjavur',
    fact: 'Completed in 1010 CE under Rajaraja Chola I, the 66-meter granite Vimana towers over Thanjavur crowned by a single carved 80-tonne stone cupola, erected without mortar using interlocking stone masonry.',
    stateName: 'Tamil Nadu',
    stateSlug: 'tamil-nadu',
  },
  {
    id: 'keibul-lamjao',
    category: 'Unique World Ecology',
    title: 'World’s Only Floating National Park on Loktak Lake',
    fact: 'Keibul Lamjao National Park in Manipur floats atop organic biomass islands called Phumdis on Loktak Lake, serving as the last natural sanctuary for the endangered Sangai (brow-antlered) deer.',
    stateName: 'Manipur',
    stateSlug: 'manipur',
  },
  {
    id: 'dholavira-water',
    category: 'Indus Valley Civilisation',
    title: '4,500-Year-Old Stepwell Reservoirs of Dholavira',
    fact: 'Located in Gujarat’s Rann of Kutch, the Harappan metropolis of Dholavira engineered stone-lined storm channels and cascading rock-cut reservoirs to harvest seasonal monsoon water in an arid island.',
    stateName: 'Gujarat',
    stateSlug: 'gujarat',
  },
  {
    id: 'nalanda-mahavihara',
    category: 'Ancient Higher Learning',
    title: 'Nalanda Mahavihara — 800 Years of Global Scholarship',
    fact: 'From the 5th to 12th centuries CE, Bihar’s Nalanda hosted over 10,000 residential scholars and 2,000 teachers from across Asia, preserving manuscripts across astronomy, medicine, logic, and philosophy.',
    stateName: 'Bihar',
    stateSlug: 'bihar',
  },
  {
    id: 'pangong-tso',
    category: 'Himalayan Geography',
    title: 'Pangong Tso — Colour-Shifting Alpine Salt Lake',
    fact: 'Perched at 4,225 meters in Ladakh, the 134 km endorheic Pangong Lake shifts dynamically between turquoise, emerald, and deep cobalt blue depending on sunlight angle and mineral reflection.',
    stateName: 'Ladakh',
    stateSlug: 'ladakh',
  },
];

const AI_SAMPLE_PROMPTS = [
  'Details of Panchkula in Haryana',
  'Compare Kerala and Bihar indicators',
  'Top UNESCO sites in Maharashtra',
  'History of the Chola dynasty',
];

export const FeatureBentoGrid = () => {
  const [miniPrompt, setMiniPrompt] = useState('');
  const navigate = useNavigate();

  const launchAiPrompt = (promptText) => {
    const clean = (promptText || '').trim();
    if (!clean) {
      navigate('/ask-india');
      return;
    }
    navigate('/ask-india', { state: { prompt: clean } });
  };

  const handleMiniSubmit = (e) => {
    e.preventDefault();
    launchAiPrompt(miniPrompt);
  };

  return (
    <section className="space-y-6 reveal-on-scroll" aria-labelledby="ecosystem-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            Interactive Discovery Suite
          </span>
          <h2 id="ecosystem-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
            One Platform, Six Ways to Explore India
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            From grounded RAG Q&A and gamified map challenges to curated UNESCO timelines and bilingual study notes.
          </p>
        </div>
        <Link
          to="/about"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
        >
          <span>See Full Architecture & Sources</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </div>

      {/* Asymmetrical Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {/* 1. AI India Guide Interactive Launcher (3 cols on lg) */}
        <div className="interactive-card lg:col-span-3 rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white border border-slate-800 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-saffron-500/20 text-saffron-300 border border-saffron-500/30">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Grounded RAG AI Assistant</span>
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-semibold">Zero Hallucination</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Ask Specific Questions About Any City, District, or Dynasty
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Query verified state census figures, city & district insights, cuisines, or side-by-side comparisons with clickable source citations.
            </p>
          </div>

          {/* Interactive prompt launcher */}
          <div className="space-y-3">
            <form onSubmit={handleMiniSubmit} className="flex items-center gap-2 bg-slate-800/80 border border-slate-700 focus-within:border-saffron-400 rounded-2xl p-1.5">
              <label htmlFor="landing-ai-prompt" className="sr-only">
                Ask RashtraLink AI Guide a question
              </label>
              <input
                id="landing-ai-prompt"
                type="text"
                value={miniPrompt}
                onChange={(e) => setMiniPrompt(e.target.value)}
                placeholder="Try: Details of Panchkula in Haryana..."
                className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md transition-all"
              >
                <span>Ask AI</span>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>

            <div className="flex flex-wrap gap-1.5">
              {AI_SAMPLE_PROMPTS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => launchAiPrompt(sample)}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-saffron-500/20 border border-white/10 hover:border-saffron-400/40 text-[11px] text-slate-200 hover:text-saffron-200 transition-colors text-left"
                >
                  “{sample}”
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. GeoGuesser India Edition (3 cols on lg) */}
        <Link
          to="/geo-guesser"
          className="interactive-card lg:col-span-3 rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-amber-50 via-orange-50 to-white dark:from-slate-900 dark:via-amber-950/20 dark:to-slate-900 border-2 border-amber-200/80 dark:border-amber-900/50 shadow-sm flex flex-col justify-between space-y-5 group"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-white shadow-xs">
                <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Interactive Geography Game</span>
              </span>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/50 px-2.5 py-0.5 rounded-full">
                15s Rounds • Streak Multipliers
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
              GeoGuesser: India Edition
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Spot iconic monuments and state outlines under a 15-second clock. Pinpoint the right Indian State or UT on the interactive vector map to build speed streaks.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-amber-200/60 dark:border-slate-800">
            <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <MapPin className="w-4 h-4 text-saffron-600" aria-hidden="true" />
              <span>5 Rounds • Instant Scorecards</span>
            </div>
            <span className="inline-flex items-center space-x-1 text-xs font-extrabold text-saffron-700 dark:text-saffron-400">
              <span>Play Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </span>
          </div>
        </Link>

        {/* 3. UNESCO 43 Explorer (2 cols on lg) */}
        <Link
          to="/unesco-heritage"
          className="interactive-card lg:col-span-2 rounded-3xl p-6 bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 group"
        >
          <div className="space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                43 Inscribed Sites
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              UNESCO World Heritage Explorer
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Filter India’s Cultural, Natural, and Mixed heritage treasures by dynasty, architectural period, century, and state.
            </p>
          </div>
          <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <span>Browse 43 Sites</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </span>
        </Link>

        {/* 4. AI Smart Itinerary & Budget Planner (2 cols on lg) */}
        <Link
          to="/trip-planner"
          className="interactive-card lg:col-span-2 rounded-3xl p-6 bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 group"
        >
          <div className="space-y-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Wallet className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Backpacker to Luxury
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Smart Itinerary & Budget Planner
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Generate day-by-day regional routes with INR budget breakdowns, travel styles, and printable exportable trip guides.
            </p>
          </div>
          <span className="inline-flex items-center space-x-1 text-xs font-bold text-blue-600 dark:text-blue-400">
            <span>Plan a Journey</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </span>
        </Link>

        {/* 5. History Timeline & Bilingual Study Hub (2 cols on lg) */}
        <div className="lg:col-span-2 grid grid-cols-1 gap-4">
          <Link
            to="/history-timeline"
            className="interactive-card rounded-2xl p-4 bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm flex items-center justify-between gap-3 group"
          >
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-xl bg-saffron-50 dark:bg-saffron-950/60 text-saffron-600 dark:text-saffron-400 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-saffron-600 transition-colors">
                  Indian History Timeline
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Indus Valley to Modern Era synced by state
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-saffron-600 group-hover:translate-x-1 transition-all flex-shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/learning"
            className="interactive-card rounded-2xl p-4 bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm flex items-center justify-between gap-3 group"
          >
            <div className="flex items-start space-x-3">
              <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-purple-600 transition-colors">
                  Hindi + Audio Learning Hub
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Devanagari revision notes, flashcards & quizzes
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all flex-shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export const DailyFactAndFestivalsSection = ({ festivals = [] }) => {
  // Deterministic daily starting index rotated interactively
  const daySeed = Math.floor(Date.now() / 86400000) % VERIFIED_FACTS.length;
  const [factIndex, setFactIndex] = useState(daySeed);
  const currentFact = VERIFIED_FACTS[factIndex];

  const handleNextFact = () => {
    setFactIndex((prev) => (prev + 1) % VERIFIED_FACTS.length);
  };

  const handlePrevFact = () => {
    setFactIndex((prev) => (prev - 1 + VERIFIED_FACTS.length) % VERIFIED_FACTS.length);
  };

  return (
    <section className="space-y-5 reveal-on-scroll" aria-labelledby="living-heritage-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            Curated Cultural Pulse
          </span>
          <h2 id="living-heritage-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
            Verified Facts & Living Festivals
          </h2>
        </div>
        <Link
          to="/festivals"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
        >
          <span>View All 25 Festivals</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Rotating Verified Fact Deck (3 cols) */}
        <div className="interactive-card lg:col-span-3 p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-saffron-50 via-amber-50/60 to-white dark:from-saffron-950/30 dark:via-slate-900 dark:to-slate-900 border-2 border-saffron-200 dark:border-saffron-900/50 flex flex-col justify-between space-y-5 shadow-sm">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center space-x-2 text-saffron-700 dark:text-saffron-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4 text-saffron-600" aria-hidden="true" />
                <span>Verified Archive • {currentFact.category}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <button
                  type="button"
                  onClick={handlePrevFact}
                  aria-label="Previous verified India fact"
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-saffron-500 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 px-1">
                  {factIndex + 1}/{VERIFIED_FACTS.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextFact}
                  aria-label="Next verified India fact"
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-saffron-500 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              {currentFact.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {currentFact.fact}
            </p>
          </div>

          <div className="pt-2 border-t border-saffron-200/60 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
            <Link
              to={`/states/${currentFact.stateSlug}`}
              className="text-saffron-700 dark:text-saffron-400 hover:underline inline-flex items-center space-x-1 group"
            >
              <span>Explore {currentFact.stateName} Profile</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              to="/compare"
              className="text-slate-600 dark:text-slate-300 hover:text-saffron-600 inline-flex items-center space-x-1"
            >
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Compare States</span>
            </Link>
          </div>
        </div>

        {/* Live Festivals Spotlight (2 cols — consumes fetched festivals!) */}
        <div className="lg:col-span-2 rounded-3xl p-6 bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-indiagreen-700 dark:text-indiagreen-400">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Festival Calendar Highlights</span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {festivals.length || 25} Pan-India
            </span>
          </div>

          <ul className="space-y-2.5 divide-y divide-slate-100 dark:divide-slate-800">
            {(festivals.length > 0 ? festivals.slice(0, 3) : [
              { name: 'Diwali (Festival of Lights)', slug: 'diwali', seasonOrMonth: 'Oct / Nov', region: 'Pan-India' },
              { name: 'Hornbill Festival', slug: 'hornbill-festival', seasonOrMonth: 'December', region: 'Nagaland' },
              { name: 'Onam Harvest Festival', slug: 'onam', seasonOrMonth: 'Aug / Sep', region: 'Kerala' },
            ]).map((fest) => (
              <li key={fest.slug || fest.name} className="pt-2.5 first:pt-0">
                <Link
                  to="/festivals"
                  className="flex items-center justify-between gap-2 group"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-saffron-600 transition-colors">
                      {fest.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {fest.region || fest.stateNames?.join(', ') || 'India'}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex-shrink-0">
                    {fest.seasonOrMonth || fest.month || 'Annual'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/festivals"
            className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center bg-slate-100 dark:bg-slate-800 hover:bg-saffron-50 dark:hover:bg-saffron-950/60 text-slate-800 dark:text-slate-200 hover:text-saffron-700 dark:hover:text-saffron-300 transition-colors flex items-center justify-center space-x-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Explore Cultural Calendar</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
