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
  Award,
  Globe,
  Calendar,
  Zap,
  TrendingUp,
  Bookmark,
  Camera
} from 'lucide-react';
import { api } from '../services/api';
import { StateCard } from '../components/common/StateCard';
import { DestinationCard } from '../components/common/DestinationCard';
import { IndiaMap } from '../components/map/IndiaMap';
import { IndiaCarousel } from '../components/common/IndiaCarousel';
import { LoadingSpinner } from '../components/common/Breadcrumbs';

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
    <div className="space-y-14 pb-20">
      
      {/* 1. TOP HERO SECTION WITH SEARCH & 21-IMAGE CAROUSEL PROMINENTLY AT TOP */}
      <section className="space-y-6 pt-2">
        {/* Title, Badge & Search */}
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-saffron-100 via-amber-50 to-indiagreen-50 dark:from-saffron-950/80 dark:via-slate-900 dark:to-indiagreen-950/80 border border-saffron-300 dark:border-saffron-800 text-saffron-900 dark:text-saffron-300 text-xs font-extrabold shadow-xs transform hover:scale-105 transition-transform duration-200">
            <span className="text-base">🇮🇳</span>
            <span>RashtraLink AI Guide — Your Intelligent Guide to India</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            Discover India's{' '}
            <span className="bg-gradient-to-r from-saffron-600 via-amber-500 to-indiagreen-600 bg-clip-text text-transparent">
              28 States & 8 UTs
            </span>
          </h1>

          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Explore verified geographical archives, ancient kingdoms, living cultural traditions, interactive territory maps, and grounded AI assistance.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto pt-1">
            <div className="relative flex items-center shadow-xl rounded-2xl bg-white dark:bg-slate-900 border-2 border-saffron-200 dark:border-saffron-900/60 p-1.5 focus-within:ring-2 focus-within:ring-saffron-500 hover:border-saffron-500 transition-all duration-300">
              <Search className="w-5 h-5 text-saffron-500 ml-3 flex-shrink-0" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search any state, monument, festival, cuisine, or personality..."
                className="w-full px-3 py-2.5 text-sm bg-transparent text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white font-extrabold text-xs tracking-wide shadow-md transition-all duration-200 transform hover:scale-[1.02] whitespace-nowrap"
              >
                Search India
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-2.5 text-xs text-slate-500">
              <span className="font-bold text-slate-700 dark:text-slate-300">Quick Explore:</span>
              {['Rajasthan', 'Kerala', 'Taj Mahal', 'Durga Puja', 'Ladakh', 'Meghalaya'].map((trend) => (
                <button
                  key={trend}
                  type="button"
                  onClick={() => navigate(`/search?q=${encodeURIComponent(trend)}`)}
                  className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-saffron-500 hover:text-white dark:hover:bg-saffron-600 transition-all text-[11px] font-semibold"
                >
                  {trend}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* 21-IMAGE ROTATING INDIA CAROUSEL — PROMINENTLY VISIBLE AT TOP */}
        <div className="space-y-3 pt-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-saffron-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
                Incredible India Panorama • 21 Iconic Landmarks in Loop
              </span>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline font-mono">
              Auto-playing • Click arrows or dots to navigate
            </span>
          </div>

          <IndiaCarousel />
        </div>

        {/* 4 STATS BOXES WITH BOLD 3D HOVER EFFECT DIRECTLY UNDER CAROUSEL */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-left">
          <div className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm cursor-pointer group">
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-saffron-600 dark:text-saffron-400 group-hover:scale-105 transition-transform">28</p>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">States</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">Indian States Covered</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Detailed geography, history & maps</p>
          </div>

          <div className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm cursor-pointer group">
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-amber-600 dark:text-amber-400 group-hover:scale-105 transition-transform">8</p>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">UTs</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">Union Territories</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Islands & territories catalogued</p>
          </div>

          <div className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm cursor-pointer group">
            <div className="flex items-center justify-between">
              <p className="text-3xl sm:text-4xl font-black text-indiagreen-600 dark:text-indiagreen-500 group-hover:scale-105 transition-transform">100%</p>
              <ShieldCheck className="w-5 h-5 text-indiagreen-500" />
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">Verified Sources</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Government & ASI archives</p>
          </div>

          <div className="stat-box-hover p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200/90 dark:border-slate-800 shadow-sm cursor-pointer group">
            <div className="flex items-center justify-between">
              <p className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">Grounded</p>
              <Sparkles className="w-5 h-5 text-blue-500 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-extrabold mt-1.5">RAG AI Assistant</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Hallucination-guarded Q&A</p>
          </div>
        </div>
      </section>

      {/* 2. DAILY INDIA FACT & AI COMPANION PROMPT */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Fact card with Interactive Hover */}
          <div className="interactive-card md:col-span-2 p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-saffron-500/10 via-amber-500/10 to-transparent border-2 border-saffron-200 dark:border-saffron-900/50 space-y-3 shadow-sm hover:border-saffron-400 transition-all duration-300">
            <div className="flex items-center space-x-2 text-saffron-700 dark:text-saffron-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-saffron-600" />
              <span>Daily Verified India Fact</span>
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              The Living Root Bridges of Meghalaya
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              In the southern Khasi and Jaintia Hills, indigenous communities have trained the aerial roots of <em>Ficus elastica</em> trees across roaring mountain rivers for centuries. Unlike concrete bridges that decay over time, living root bridges grow stronger with age, enduring for over 500 years.
            </p>
            <div className="pt-2 flex items-center space-x-4 text-xs font-bold">
              <Link to="/states/meghalaya" className="text-saffron-600 dark:text-saffron-400 hover:text-saffron-700 dark:hover:text-saffron-300 hover:underline inline-flex items-center space-x-1 group">
                <span>Explore Meghalaya Profile</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* AI Quick Inquiry Card with Interactive Glow */}
          <div className="interactive-card p-6 sm:p-7 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl border border-slate-800 flex flex-col justify-between hover:border-saffron-500/50 transition-all duration-300">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>RashtraLink AI Guide</span>
              </div>
              <h3 className="font-extrabold text-lg">Have a question about Indian heritage?</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Ask our grounded AI about state histories, classical dance forms, festivals, or local food traditions.
              </p>
            </div>
            <Link
              to="/ask-india"
              className="w-full py-3 px-4 rounded-xl text-xs font-extrabold text-center bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white transition-all duration-200 flex items-center justify-center space-x-1.5 shadow-md transform hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-100" />
              <span>Ask AI Guide Now</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE INDIA MAP SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
              Geographical Discovery
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
              Interactive India Map
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
              Click on any State, Union Territory, or cultural landmark marker to explore dedicated profiles, capitals, and verified details.
            </p>
          </div>
          <Link
            to="/map"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
          >
            <span>Open Fullscreen Map View</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Map component */}
        {loading ? (
          <LoadingSpinner text="Loading interactive India map..." />
        ) : (
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
            <IndiaMap states={states} destinations={destinations} height="520px" />
          </div>
        )}
      </section>

      {/* 4. STATES & UNION TERRITORIES DIRECTORY */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
              Complete Territory Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
              Explore All 28 States & 8 Union Territories
            </h2>
          </div>
          <Link
            to="/states"
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
          >
            <span>View All in Directory</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Region filter pills */}
        <div className="flex flex-wrap gap-2 text-xs">
          {regions.map((reg) => (
            <button
              key={reg}
              onClick={() => setSelectedRegion(reg)}
              className={`px-3.5 py-1.5 rounded-full font-bold transition-all duration-200 transform hover:scale-105 ${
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
          <LoadingSpinner text="Loading states and territories..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStates.slice(0, 8).map((st) => (
              <div key={st.slug} className="interactive-card">
                <StateCard state={st} />
              </div>
            ))}
          </div>
        )}

        <div className="text-center pt-4">
          <Link
            to="/states"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-900 dark:text-white hover:border-saffron-500 shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-105"
          >
            <span>Browse All 36 States & Union Territories</span>
            <ArrowRight className="w-4 h-4 text-saffron-500" />
          </Link>
        </div>
      </section>

      {/* 5. FEATURED HERITAGE DESTINATIONS */}
      <section className="bg-slate-50 dark:bg-slate-900/40 py-16 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
                Tourism & Architecture
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 heading-accent-line">
                Iconic Monuments & Natural Marvels
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline group"
            >
              <span>Explore All 25 Destinations</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.slice(0, 6).map((dest) => (
              <div key={dest.slug} className="interactive-card">
                <DestinationCard destination={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STUDENT LEARNING & QUIZZES PROMOTION */}
      <section className="space-y-4">
        <div className="interactive-card p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white relative overflow-hidden border border-slate-800 shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider">
              Student Learning Center
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Master India’s History, Geography, and Culture
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-medium">
              Challenge yourself with state-wise multiple choice quizzes with server-graded feedback, practice active recall with flashcards, or compare indicators across states side-by-side.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/quizzes"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white text-xs font-bold shadow-md transition-all duration-200 flex items-center space-x-2 transform hover:scale-105"
              >
                <BookOpen className="w-4 h-4" />
                <span>Take a Practice Quiz</span>
              </Link>
              <Link
                to="/flashcards"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all duration-200 flex items-center space-x-2 transform hover:scale-105"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Flashcards</span>
              </Link>
              <Link
                to="/compare"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all duration-200 flex items-center space-x-2 transform hover:scale-105"
              >
                <Compass className="w-4 h-4" />
                <span>Compare States</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
