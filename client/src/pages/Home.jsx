import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Compass,
  MapPin,
  Sparkles,
  BookOpen,
  Layers,
  ArrowRight,
  ShieldCheck,
  Landmark,
  Trophy,
  Globe
} from 'lucide-react';
import { api } from '../services/api';
import { StateCard } from '../components/common/StateCard';
import { DestinationCard } from '../components/common/DestinationCard';
import { IndiaMap } from '../components/map/IndiaMap';
import { IndiaCarousel } from '../components/common/IndiaCarousel';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { FeatureBentoGrid, DailyFactAndFestivalsSection } from '../components/home/LandingShowcase';

export const Home = () => {
  const [states, setStates] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [festivals, setFestivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroSearch, setHeroSearch] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const navigate = useNavigate();

  const regions = ['All', 'North', 'South', 'East', 'West', 'Central', 'Northeast'];

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [statesRes, destsRes, festsRes] = await Promise.all([
          api.get('/states'),
          api.get('/destinations?featured=true&limit=6'),
          api.get('/festivals'),
        ]);

        if (statesRes.success) setStates(statesRes.data || []);
        if (destsRes.success) setDestinations(destsRes.data || []);
        if (festsRes.success) setFestivals(festsRes.data || []);
      } catch (err) {
        console.error('Failed to load home page content:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Progressive fallback for browsers without native CSS scroll-driven view() timelines
  useEffect(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const supportsViewTimeline = CSS.supports?.('(animation-timeline: view()) and (animation-range: entry)');
    if (prefersReduced || supportsViewTimeline || typeof IntersectionObserver === 'undefined') return;

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => el.classList.add('reveal-fallback-hidden'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-fallback-hidden');
            entry.target.classList.add('reveal-fallback-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(heroSearch.trim())}`);
    }
  };

  const filteredStates = states.filter((st) => {
    if (selectedRegion === 'All') return true;
    return st.region === selectedRegion;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* 1. EDITORIAL HERO SECTION + PANORAMA SHOWCASE */}
      <section className="relative space-y-8 pt-2">
        {/* Subtle ambient hero backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 inset-x-0 h-[420px] rounded-3xl bg-gradient-to-b from-saffron-50/70 via-amber-50/30 to-transparent dark:from-saffron-950/20 dark:via-slate-900/20 dark:to-transparent -z-10"
        />

        {/* Hero Copy, Dual CTAs & Unified Search */}
        <div className="text-center space-y-5 max-w-4xl mx-auto px-2">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 border border-saffron-300/80 dark:border-saffron-800 text-saffron-900 dark:text-saffron-300 text-xs font-extrabold shadow-xs">
            <span className="text-base" aria-hidden="true">🇮🇳</span>
            <span>28 States • 8 Union Territories • 43 UNESCO Sites • Grounded RAG AI</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
            India’s{' '}
            <span className="bg-gradient-to-r from-saffron-600 via-amber-500 to-indiagreen-600 bg-clip-text text-transparent">
              Living Atlas
            </span>
            , Powered by Verified AI
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Explore authentic state archives, interactive vector cartography, 43 UNESCO monuments, AI-curated travel budgets, and bilingual study tools — all grounded in official government and ASI records.
          </p>

          {/* Primary Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/map"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-saffron-500/25 flex items-center space-x-2 transition-all hover:scale-[1.02]"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>Launch Interactive Map</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/ask-india"
              className="px-5 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-xs sm:text-sm font-extrabold shadow-md flex items-center space-x-2 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-amber-400 dark:text-saffron-600" aria-hidden="true" />
              <span>Ask India AI Guide</span>
            </Link>

            <Link
              to="/geo-guesser"
              className="px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-saffron-500 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold shadow-xs flex items-center space-x-2 transition-all"
            >
              <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
              <span>Play GeoGuesser</span>
            </Link>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto pt-2" role="search">
            <label htmlFor="hero-india-search" className="sr-only">
              Search Indian states, monuments, festivals, cuisine, or personalities
            </label>
            <div className="relative flex items-center shadow-xl rounded-2xl bg-white dark:bg-slate-900 border-2 border-saffron-200 dark:border-saffron-900/60 p-1.5 focus-within:ring-2 focus-within:ring-saffron-500 hover:border-saffron-500 transition-all duration-300">
              <Search className="w-5 h-5 text-saffron-500 ml-3 flex-shrink-0" aria-hidden="true" />
              <input
                id="hero-india-search"
                type="search"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search any state, district, monument, festival, or cuisine..."
                className="w-full px-3 py-2.5 text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white font-extrabold text-xs tracking-wide shadow-md transition-all duration-200 whitespace-nowrap"
              >
                Search India
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold text-slate-700 dark:text-slate-300">Quick Explore:</span>
              {['Rajasthan', 'Kerala', 'Taj Mahal', 'Durga Puja', 'Ladakh', 'Meghalaya'].map((trend) => (
                <button
                  key={trend}
                  type="button"
                  onClick={() => navigate(`/search?q=${encodeURIComponent(trend)}`)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-saffron-500 hover:text-white dark:hover:bg-saffron-600 transition-all text-[11px] font-semibold"
                >
                  {trend}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* 21-IMAGE ROTATING INDIA CAROUSEL */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-saffron-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
                Incredible India Panorama • 21 Iconic Landmarks
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline font-mono">
              Click carousel &amp; use ← / → keys or dots
            </span>
          </div>

          <IndiaCarousel />
        </div>

        {/* 4 CLICKABLE VERIFIED METRIC LINKS DIRECTLY UNDER CAROUSEL */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-left">
          <Link
            to="/states?type=state"
            className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm group block"
          >
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-saffron-600 dark:text-saffron-400 group-hover:scale-105 transition-transform">28</p>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">States</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">Indian States Covered</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Geography, history &amp; maps →</p>
          </Link>

          <Link
            to="/states?type=union_territory"
            className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm group block"
          >
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-amber-600 dark:text-amber-400 group-hover:scale-105 transition-transform">8</p>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">UTs</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">Union Territories</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Islands &amp; territories →</p>
          </Link>

          <Link
            to="/unesco-heritage"
            className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm group block"
          >
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-indiagreen-600 dark:text-indiagreen-500 group-hover:scale-105 transition-transform">43</p>
              <Landmark className="w-5 h-5 text-indiagreen-500" aria-hidden="true" />
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">UNESCO Heritage Sites</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Cultural, natural &amp; mixed →</p>
          </Link>

          <Link
            to="/destinations"
            className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm group block"
          >
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">26</p>
              <ShieldCheck className="w-5 h-5 text-blue-500" aria-hidden="true" />
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">Verified Destinations</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">ASI &amp; Ministry archives →</p>
          </Link>
        </div>
      </section>

      {/* 2. INTERACTIVE PLATFORM BENTO SHOWCASE */}
      <FeatureBentoGrid />

      {/* 3. ROTATING DAILY VERIFIED FACTS & LIVE FESTIVALS SPOTLIGHT */}
      <DailyFactAndFestivalsSection festivals={festivals} />

      {/* 4. INTERACTIVE INDIA MAP SECTION */}
      <section className="space-y-6 reveal-on-scroll" aria-labelledby="map-section-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
              Geographical Discovery
            </span>
            <h2 id="map-section-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
              Interactive India Map
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
              Switch between our instant Vector SVG map and full Leaflet cartography to inspect capitals, coordinates, and monuments across all 36 territories.
            </p>
          </div>
          <Link
            to="/map"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
          >
            <span>Open Fullscreen Map View</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <div className="h-[460px] rounded-3xl bg-slate-200/70 dark:bg-slate-800/60 animate-pulse flex items-center justify-center text-xs font-semibold text-slate-500">
            Loading interactive India cartography...
          </div>
        ) : (
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
            <IndiaMap states={states} destinations={destinations} height="520px" />
          </div>
        )}
      </section>

      {/* 5. STATES & UNION TERRITORIES DIRECTORY */}
      <section className="space-y-6 reveal-on-scroll" aria-labelledby="territories-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
              Complete Territory Coverage
            </span>
            <h2 id="territories-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
              Explore All 28 States &amp; 8 Union Territories
            </h2>
          </div>
          <Link
            to="/states"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
          >
            <span>View All in Directory</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        {/* Region filter pills */}
        <div className="flex flex-wrap gap-2 text-xs" role="group" aria-label="Filter states by Indian region">
          {regions.map((reg) => (
            <button
              key={reg}
              type="button"
              aria-pressed={selectedRegion === reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-3.5 py-1.5 rounded-full font-bold transition-all duration-200 ${
                selectedRegion === reg
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {reg === 'All' ? 'All Territories (36)' : `${reg} India`}
            </button>
          ))}
        </div>

        {/* State cards grid */}
        {loading ? (
          <SkeletonLoader count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStates.slice(0, 8).map((st) => (
              <div key={st.slug} className="interactive-card rounded-2xl">
                <StateCard state={st} />
              </div>
            ))}
          </div>
        )}

        <div className="text-center pt-4">
          <Link
            to="/states"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white hover:border-saffron-500 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <span>Browse All 36 States &amp; Union Territories</span>
            <ArrowRight className="w-4 h-4 text-saffron-500" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. FEATURED HERITAGE DESTINATIONS */}
      <section className="rounded-3xl bg-slate-100/80 dark:bg-slate-900/50 p-6 sm:p-10 border border-slate-200 dark:border-slate-800 reveal-on-scroll" aria-labelledby="destinations-heading">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
                Tourism &amp; Architecture
              </span>
              <h2 id="destinations-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
                Iconic Monuments &amp; Natural Marvels
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
            >
              <span>Explore All 26 Destinations</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <SkeletonLoader count={3} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.slice(0, 6).map((dest) => (
                <div key={dest.slug} className="interactive-card rounded-2xl">
                  <DestinationCard destination={dest} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. STUDENT LEARNING & EXAM PREP CTA */}
      <section className="reveal-on-scroll" aria-labelledby="learning-cta-heading">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white relative overflow-hidden border border-slate-800 shadow-2xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-saffron-500/15 blur-3xl"
          />
          <div className="relative z-10 max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
                Student Learning Center
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                UPSC / State PSC Friendly
              </span>
            </div>

            <h2 id="learning-cta-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Master India’s History, Geography, and Culture
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Challenge yourself with server-graded quizzes, practice active recall with topic flashcards, generate downloadable Hindi &amp; English audio revision sheets, or compare indicators across states side-by-side.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/quizzes"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white text-xs font-bold shadow-md transition-all duration-200 flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Take a Practice Quiz</span>
              </Link>
              <Link
                to="/flashcards"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all duration-200 flex items-center space-x-2"
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Explore Flashcards</span>
              </Link>
              <Link
                to="/learning"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all duration-200 flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>Hindi + Audio Notes</span>
              </Link>
              <Link
                to="/compare"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all duration-200 flex items-center space-x-2"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Compare States</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
