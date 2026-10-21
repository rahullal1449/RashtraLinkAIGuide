import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import {
  Layers,
  Plus,
  X,
  Share2,
  Check,
  ExternalLink,
  Sparkles,
  Award,
  Compass,
  Utensils,
  Music,
  Briefcase,
  Trees,
  TrendingUp,
  MapPin,
  ArrowRight
} from 'lucide-react';

export const CompareStates = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [availableStates, setAvailableStates] = useState([]);
  const [selectedSlugs, setSelectedSlugs] = useState(['rajasthan', 'kerala']);
  const [comparisonData, setComparisonData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all'); // 'all' | 'demographics' | 'geography' | 'culture' | 'food' | 'economy'

  // Pre-configured comparison shortcuts
  const comparisonPresets = [
    {
      name: 'Mega Economic Hubs',
      slugs: ['maharashtra', 'delhi', 'tamil-nadu', 'gujarat'],
      badge: 'Economy & Metros',
    },
    {
      name: 'Himalayan Frontiers',
      slugs: ['himachal-pradesh', 'uttarakhand', 'ladakh', 'jammu-and-kashmir'],
      badge: 'Mountains & High Altitudes',
    },
    {
      name: 'Southern Heritage & Coastlines',
      slugs: ['kerala', 'tamil-nadu', 'karnataka', 'andhra-pradesh'],
      badge: 'Dravidian Heritage',
    },
    {
      name: 'Northeast (Seven Sisters)',
      slugs: ['assam', 'meghalaya', 'sikkim', 'arunachal-pradesh'],
      badge: 'Bio-Diversity & Tribes',
    },
    {
      name: 'Cultural Heartlands',
      slugs: ['rajasthan', 'uttar-pradesh', 'madhya-pradesh', 'west-bengal'],
      badge: 'History & Monuments',
    },
    {
      name: 'Islands & Coastal UTs',
      slugs: ['andaman-and-nicobar-islands', 'goa', 'puducherry', 'lakshadweep'],
      badge: 'Beaches & Coral Atolls',
    },
  ];

  // Load all available states for dropdown selectors
  useEffect(() => {
    const fetchAllStates = async () => {
      try {
        const res = await api.get('/states');
        if (res.success) {
          setAvailableStates(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load states list:', err.message);
      }
    };
    fetchAllStates();
  }, []);

  // Sync with URL params
  useEffect(() => {
    const paramSlugs = searchParams.get('slugs');
    if (paramSlugs) {
      const parsed = paramSlugs
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
      if (parsed.length >= 2) {
        setSelectedSlugs(parsed);
      }
    }
  }, [searchParams]);

  // Fetch comparison metrics whenever selectedSlugs change
  useEffect(() => {
    const fetchComparison = async () => {
      if (selectedSlugs.length < 2) return;
      setLoading(true);
      try {
        const res = await api.get(`/states/compare?slugs=${selectedSlugs.join(',')}`);
        if (res.success) {
          setComparisonData(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load comparison data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComparison();
    setSearchParams({ slugs: selectedSlugs.join(',') });
  }, [selectedSlugs, setSearchParams]);

  const handleStateChange = (index, newSlug) => {
    const updated = [...selectedSlugs];
    updated[index] = newSlug;
    setSelectedSlugs(updated);
  };

  const handleAddState = (slugToAdd) => {
    if (selectedSlugs.length < 4 && !selectedSlugs.includes(slugToAdd)) {
      setSelectedSlugs([...selectedSlugs, slugToAdd]);
    }
  };

  const handleRemoveState = (slugToRemove) => {
    if (selectedSlugs.length > 2) {
      setSelectedSlugs(selectedSlugs.filter((s) => s !== slugToRemove));
    }
  };

  const handleApplyPreset = (presetSlugs) => {
    setSelectedSlugs(presetSlugs);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Compute maximum metrics for normalized dynamic comparison bars
  const maxLiteracy = Math.max(...comparisonData.map((s) => s.literacyRate?.value || 0), 100);
  const maxArea = Math.max(...comparisonData.map((s) => s.areaKm2?.value || 0), 1);
  const maxPop = Math.max(...comparisonData.map((s) => s.population?.value || 0), 1);

  // Highest values for green leaderboard badges
  const topLiteracy = [...comparisonData].sort((a, b) => (b.literacyRate?.value || 0) - (a.literacyRate?.value || 0))[0]?.slug;
  const topArea = [...comparisonData].sort((a, b) => (b.areaKm2?.value || 0) - (a.areaKm2?.value || 0))[0]?.slug;
  const topPop = [...comparisonData].sort((a, b) => (b.population?.value || 0) - (a.population?.value || 0))[0]?.slug;

  const categories = [
    { id: 'all', label: 'All Indicators' },
    { id: 'demographics', label: 'Demographics & Literacy' },
    { id: 'geography', label: 'Geography & Land Area' },
    { id: 'culture', label: 'Culture & Performing Arts' },
    { id: 'food', label: 'Cuisine & Signature Dishes' },
    { id: 'economy', label: 'Economy & Industry' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'State Comparison' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs font-semibold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Comparative Analytics Engine</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Dynamic State & Territory Comparison
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Compare geography, demographics, literacy rates, culinary traditions, and economic powerhouses in real-time across up to 4 Indian States or Union Territories.
            </p>
          </div>

          <button
            onClick={handleShare}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-sm hover:border-saffron-500 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4 text-saffron-500" />}
            <span>{copied ? 'Comparison Link Copied!' : 'Share Comparison URL'}</span>
          </button>
        </div>

        {/* 1-Click Regional Presets */}
        <div className="bg-gradient-to-r from-saffron-50 via-amber-50 to-orange-50 dark:from-slate-900 dark:via-slate-850 dark:to-slate-900 p-5 rounded-3xl border border-saffron-200/80 dark:border-slate-800 space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-900 dark:text-saffron-400 flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>1-Click Thematic Comparison Presets</span>
            </span>
            <span className="text-[11px] text-slate-500">Pick any curated group</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {comparisonPresets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleApplyPreset(preset.slugs)}
                className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-saffron-500 hover:shadow-md transition-all flex items-center space-x-2 cursor-pointer group"
              >
                <span>{preset.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-700 dark:text-saffron-300 font-bold">
                  {preset.badge}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* State Selection Dropdowns & Chips */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Selected Territories ({selectedSlugs.length} of 4)
            </span>
            <span className="text-[11px] text-slate-400">
              Add or remove states to dynamically recalculate metrics
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedSlugs.map((slug, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-2xl text-xs border border-slate-200 dark:border-slate-700 shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-saffron-500" />
                <select
                  value={slug}
                  onChange={(e) => handleStateChange(idx, e.target.value)}
                  className="bg-transparent font-bold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                >
                  {availableStates.map((st) => (
                    <option
                      key={st.slug}
                      value={st.slug}
                      disabled={selectedSlugs.includes(st.slug) && st.slug !== slug}
                    >
                      {st.name} ({st.type === 'union_territory' ? 'UT' : 'State'})
                    </option>
                  ))}
                </select>
                {selectedSlugs.length > 2 && (
                  <button
                    onClick={() => handleRemoveState(slug)}
                    className="text-slate-400 hover:text-rose-500 p-1 rounded-lg transition"
                    title="Remove state"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}

            {selectedSlugs.length < 4 && (
              <select
                value=""
                onChange={(e) => {
                  if (e.target.value) handleAddState(e.target.value);
                }}
                className="px-4 py-2 rounded-2xl text-xs font-bold bg-saffron-50 dark:bg-saffron-950/40 border border-dashed border-saffron-400 dark:border-saffron-700 text-saffron-700 dark:text-saffron-300 focus:outline-none cursor-pointer hover:bg-saffron-100 dark:hover:bg-saffron-900/40 transition"
              >
                <option value="">+ Add State or Union Territory</option>
                {availableStates
                  .filter((st) => !selectedSlugs.includes(st.slug))
                  .map((st) => (
                    <option key={st.slug} value={st.slug}>
                      {st.name}
                    </option>
                  ))}
              </select>
            )}
          </div>
        </div>

        {/* Dynamic Visual Metric Bar Comparison Cards */}
        {comparisonData.length > 0 && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Literacy Rate Metric Card with Progress Bars */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 flex items-center space-x-1.5">
                  <Award className="w-4 h-4" />
                  <span>Literacy Rate (%)</span>
                </span>
                <span className="text-[10px] text-slate-400">Census of India</span>
              </div>

              <div className="space-y-3">
                {comparisonData.map((st) => {
                  const val = st.literacyRate?.value || 0;
                  const isLeader = st.slug === topLiteracy;
                  return (
                    <div key={st.slug} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                          <span>{st.name}</span>
                          {isLeader && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                              #1 Highest
                            </span>
                          )}
                        </span>
                        <strong className="text-slate-900 dark:text-white font-bold">{val}%</strong>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            isLeader
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                              : 'bg-gradient-to-r from-saffron-500 to-amber-500'
                          }`}
                          style={{ width: `${Math.min((val / maxLiteracy) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Land Area Metric Card with Normalized Bars */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center space-x-1.5">
                  <Compass className="w-4 h-4" />
                  <span>Land Area (km²)</span>
                </span>
                <span className="text-[10px] text-slate-400">Survey of India</span>
              </div>

              <div className="space-y-3">
                {comparisonData.map((st) => {
                  const val = st.areaKm2?.value || 0;
                  const isLeader = st.slug === topArea;
                  const percent = Math.max((val / maxArea) * 100, 4);
                  return (
                    <div key={st.slug} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                          <span>{st.name}</span>
                          {isLeader && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold">
                              #1 Largest
                            </span>
                          )}
                        </span>
                        <strong className="text-slate-900 dark:text-white font-bold">
                          {val.toLocaleString('en-IN')} km²
                        </strong>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-700"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Population Scale Metric Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center space-x-1.5">
                  <TrendingUp className="w-4 h-4" />
                  <span>Population Scale</span>
                </span>
                <span className="text-[10px] text-slate-400">Census Records</span>
              </div>

              <div className="space-y-3">
                {comparisonData.map((st) => {
                  const val = st.population?.value || 0;
                  const isLeader = st.slug === topPop;
                  const percent = Math.max((val / maxPop) * 100, 3);
                  return (
                    <div key={st.slug} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
                          <span>{st.name}</span>
                          {isLeader && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-bold">
                              #1 Most Populous
                            </span>
                          )}
                        </span>
                        <strong className="text-slate-900 dark:text-white font-bold">
                          {val.toLocaleString('en-IN')}
                        </strong>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-700"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Side-by-Side Comparison Table */}
        {loading ? (
          <LoadingSpinner text="Computing comparative indicators across selected territories..." />
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-850">
                    <th className="p-5 font-bold text-slate-500 w-48 uppercase text-[11px] tracking-wider">
                      Territory Profile
                    </th>
                    {comparisonData.map((st) => (
                      <th key={st.slug} className="p-5 min-w-[240px]">
                        <div className="space-y-3">
                          {/* Banner Image Preview */}
                          <div className="relative h-24 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-xs">
                            <img
                              src={st.bannerImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80'}
                              alt={st.name}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2.5 text-[10px] font-bold uppercase tracking-wider text-white">
                              {st.region} India
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                              {st.name}
                            </h3>
                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-700 dark:text-saffron-300">
                                {st.type === 'union_territory' ? 'Union Territory' : 'State'}
                              </span>
                              <Link
                                to={`/states/${st.slug}`}
                                className="text-[11px] font-bold text-saffron-600 dark:text-saffron-400 hover:underline flex items-center space-x-0.5"
                              >
                                <span>Full Archives</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {/* Capital City */}
                  {(activeCategory === 'all' || activeCategory === 'demographics') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Capital City</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 font-extrabold text-slate-900 dark:text-white">
                          🏛️ {st.capital}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Literacy Rate */}
                  {(activeCategory === 'all' || activeCategory === 'demographics') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Literacy Rate</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 font-bold text-slate-800 dark:text-slate-200">
                          <div className="flex items-center space-x-2">
                            <span className="text-base text-emerald-600 dark:text-emerald-400 font-black">
                              {st.literacyRate?.formatted || 'N/A'}
                            </span>
                            {st.slug === topLiteracy && (
                              <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                                ★ Highest
                              </span>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Land Area */}
                  {(activeCategory === 'all' || activeCategory === 'geography') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Geographical Land Area</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 font-semibold text-slate-800 dark:text-slate-200">
                          {st.areaKm2?.formatted || 'N/A'}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Population */}
                  {(activeCategory === 'all' || activeCategory === 'demographics') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Total Population</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 font-semibold text-slate-800 dark:text-slate-200">
                          {st.population?.formatted || 'N/A'}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Official Languages */}
                  {(activeCategory === 'all' || activeCategory === 'culture') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Official Languages</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 text-slate-800 dark:text-slate-200 font-medium">
                          {st.officialLanguages?.join(', ') || 'N/A'}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Terrain & Geography */}
                  {(activeCategory === 'all' || activeCategory === 'geography') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Terrain & Topography</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                          {st.terrain}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Forest Cover */}
                  {(activeCategory === 'all' || activeCategory === 'geography') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Forest Cover</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 font-bold text-emerald-700 dark:text-emerald-400">
                          🌲 {st.forestCoverKm2 ? `${st.forestCoverKm2.toLocaleString('en-IN')} km²` : 'Protected reserves'}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Performing Arts */}
                  {(activeCategory === 'all' || activeCategory === 'culture') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Dances & Performing Arts</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                          💃 {st.danceForms?.join(', ') || 'Folk traditions'}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Signature Dishes */}
                  {(activeCategory === 'all' || activeCategory === 'food') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Signature Cuisine & Dishes</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 text-slate-700 dark:text-slate-300 text-xs">
                          <div className="flex flex-wrap gap-1">
                            {(st.signatureDishes || []).map((dish, di) => (
                              <span key={di} className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200/50 font-medium">
                                🍲 {dish}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Major Industries */}
                  {(activeCategory === 'all' || activeCategory === 'economy') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Primary Industries</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 text-slate-700 dark:text-slate-300 text-xs">
                          {st.majorIndustries?.join(', ') || 'Various manufacturing sectors'}
                        </td>
                      ))}
                    </tr>
                  )}

                  {/* Agricultural Produce */}
                  {(activeCategory === 'all' || activeCategory === 'economy') && (
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-850/50 transition">
                      <td className="p-4 sm:p-5 font-bold text-slate-500">Agricultural Produce</td>
                      {comparisonData.map((st) => (
                        <td key={st.slug} className="p-4 sm:p-5 text-slate-700 dark:text-slate-300 text-xs font-medium">
                          🌾 {st.agriculturalProducts?.join(', ') || 'Various cash & food crops'}
                        </td>
                      ))}
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
