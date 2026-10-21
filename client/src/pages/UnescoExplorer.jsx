import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { unescoSitesData } from '../data/unescoHeritageData';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Landmark,
  Search,
  Filter,
  Calendar,
  MapPin,
  ExternalLink,
  Sparkles,
  Layers,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  TreePine,
  SlidersHorizontal,
  X,
  Share2,
  Eye,
  Info
} from 'lucide-react';

export const UnescoExplorer = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPeriod, setSelectedPeriod] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'timeline' | 'table'
  const [activeSiteModal, setActiveSiteModal] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Unique list of periods & states for filter dropdowns
  const periods = useMemo(() => {
    const set = new Set();
    unescoSitesData.forEach((s) => {
      if (s.architecturalPeriod) set.add(s.architecturalPeriod);
    });
    return ['All', ...Array.from(set).sort()];
  }, []);

  const states = useMemo(() => {
    const set = new Set();
    unescoSitesData.forEach((s) => {
      if (s.stateName) set.add(s.stateName);
    });
    return ['All', ...Array.from(set).sort()];
  }, []);

  // Filtered dataset
  const filteredSites = useMemo(() => {
    return unescoSitesData.filter((site) => {
      // Category filter
      if (selectedCategory !== 'All' && site.category !== selectedCategory) return false;

      // Period filter
      if (selectedPeriod !== 'All' && site.architecturalPeriod !== selectedPeriod) return false;

      // State filter
      if (selectedState !== 'All' && !site.stateName.includes(selectedState)) return false;

      // Search query (name, hindiName, dynasty, builder, description, location)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = site.name.toLowerCase().includes(query);
        const matchesHindi = site.hindiName?.toLowerCase().includes(query);
        const matchesDynasty = site.dynasty?.toLowerCase().includes(query);
        const matchesBuilder = site.builder?.toLowerCase().includes(query);
        const matchesLocation = site.location?.toLowerCase().includes(query);
        const matchesStyle = site.architecturalStyle?.toLowerCase().includes(query);
        const matchesHighlights = site.highlights?.some((h) => h.toLowerCase().includes(query));

        if (!matchesName && !matchesHindi && !matchesDynasty && !matchesBuilder && !matchesLocation && !matchesStyle && !matchesHighlights) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedPeriod, selectedState]);

  // Statistics counters
  const stats = useMemo(() => {
    const total = unescoSitesData.length;
    const cultural = unescoSitesData.filter((s) => s.category === 'Cultural').length;
    const natural = unescoSitesData.filter((s) => s.category === 'Natural').length;
    const mixed = unescoSitesData.filter((s) => s.category === 'Mixed').length;
    return { total, cultural, natural, mixed };
  }, []);

  const handleShare = (site) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/unesco-heritage#${site.id}`);
      setCopiedId(site.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-10 pb-24">
      <Breadcrumbs items={[{ label: 'UNESCO World Heritage Explorer' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl">
          {/* Subtle geometric pattern overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-saffron-500/20 text-saffron-300 border border-saffron-500/40 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Landmark className="w-3.5 h-3.5" />
              <span>43 Recognized Treasures of Humankind</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              UNESCO World Heritage <br />
              <span className="bg-gradient-to-r from-saffron-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                Virtual Explorer of India
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Journey across five millennia of monumental human genius and pristine wild ecology. Explore India's 43 inscribed World Heritage Properties — spanning Bronze Age Harappan urban planning, monolithic rock-cut cave temples, grand imperial dynastic architecture, and sacred Himalayan ecosystems.
            </p>

            {/* Quick Metrics Ribbon */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="text-xs text-slate-400 font-semibold block">Total Sites</span>
                <span className="text-2xl font-black text-white">{stats.total}</span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 backdrop-blur-sm">
                <span className="text-xs text-amber-300 font-semibold block">Cultural Sites</span>
                <span className="text-2xl font-black text-amber-400">{stats.cultural}</span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm">
                <span className="text-xs text-emerald-300 font-semibold block">Natural Sites</span>
                <span className="text-2xl font-black text-emerald-400">{stats.natural}</span>
              </div>
              <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
                <span className="text-xs text-purple-300 font-semibold block">Mixed Heritage</span>
                <span className="text-2xl font-black text-purple-400">{stats.mixed}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Controls & Filters */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search site, dynasty, architectural style, or city (e.g., 'Chola', 'Ajanta', 'Mughal', 'Patan')..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-saffron-500 transition-all font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* View Mode Switcher */}
            <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode('cards')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'cards'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Cards View
              </button>
              <button
                onClick={() => setViewMode('timeline')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'timeline'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Timeline View
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'table'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Matrix Table
              </button>
            </div>
          </div>

          {/* Filter Pills & Selects */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {/* Category Pills */}
            <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 sm:pb-0">
              {['All', 'Cultural', 'Natural', 'Mixed'].map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat === 'All' ? `All Categories (${stats.total})` : `${cat} (${stats[cat.toLowerCase()] || 0})`}
                  </button>
                );
              })}
            </div>

            <div className="h-5 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

            {/* Architectural Period Dropdown */}
            <div className="relative min-w-[200px] flex-1 sm:flex-initial">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-saffron-500"
              >
                <option value="All">All Historical Eras / Periods</option>
                {periods.filter((p) => p !== 'All').map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* State Filter Dropdown */}
            <div className="relative min-w-[180px] flex-1 sm:flex-initial">
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-saffron-500"
              >
                <option value="All">All States & Territories</option>
                {states.filter((s) => s !== 'All').map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Filters */}
            {(selectedCategory !== 'All' || selectedPeriod !== 'All' || selectedState !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedPeriod('All');
                  setSelectedState('All');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline px-2"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>Showing {filteredSites.length} of {stats.total} UNESCO Heritage Properties</span>
          {filteredSites.length === 0 && (
            <span className="text-amber-600 dark:text-amber-400">No properties match your filter criteria. Try clearing filters.</span>
          )}
        </div>

        {/* VIEW 1: 3D DYNAMIC CARDS VIEW */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredSites.map((site) => {
              const isCultural = site.category === 'Cultural';
              const isNatural = site.category === 'Natural';
              const isMixed = site.category === 'Mixed';

              return (
                <div
                  key={site.id}
                  id={site.id}
                  className="interactive-card bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
                >
                  <div>
                    {/* Image Header with Gradient Overlay */}
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={site.imageUrl}
                        alt={site.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                            isCultural
                              ? 'bg-amber-500/90 text-white'
                              : isNatural
                              ? 'bg-emerald-600/90 text-white'
                              : 'bg-purple-600/90 text-white'
                          }`}
                        >
                          {site.category} Heritage
                        </span>

                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-900/80 text-white/90 backdrop-blur-md border border-white/20">
                          Inscribed {site.yearInscribed}
                        </span>
                      </div>

                      {/* Bottom Title inside Image */}
                      <div className="absolute bottom-3.5 left-4 right-4">
                        <span className="text-[11px] font-semibold text-saffron-300 drop-shadow-sm block">
                          {site.hindiName}
                        </span>
                        <h3 className="font-extrabold text-xl text-white drop-shadow-md leading-tight">
                          {site.name}
                        </h3>
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-6 space-y-4">
                      {/* Location & Dynasty Badges */}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-saffron-500" />
                          <span>{site.location}, {site.stateName}</span>
                        </span>
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-semibold border border-amber-200/50 dark:border-amber-900/40">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
                          <span>{site.dynasty}</span>
                        </span>
                      </div>

                      {/* Brief Description */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {site.description}
                      </p>

                      {/* Architectural Style & Era */}
                      <div className="text-[11px] p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Century / Era:</span>
                          <span className="font-bold text-slate-700 dark:text-slate-300 text-right">{site.century}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400 font-medium">Style / Type:</span>
                          <span className="font-bold text-slate-700 dark:text-slate-300 text-right truncate max-w-[180px]">{site.architecturalStyle}</span>
                        </div>
                      </div>

                      {/* Highlights Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {site.highlights.slice(0, 3).map((h, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          >
                            ✓ {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-6 pt-0 flex items-center space-x-2">
                    <button
                      onClick={() => setActiveSiteModal(site)}
                      className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Blueprint & Details</span>
                    </button>

                    <button
                      onClick={() => handleShare(site)}
                      aria-label="Share property link"
                      className="p-2.5 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
                      title={copiedId === site.id ? 'Link Copied!' : 'Copy Link'}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 2: CHRONOLOGICAL TIMELINE VIEW */}
        {viewMode === 'timeline' && (
          <div className="space-y-8 relative before:absolute before:inset-0 before:left-8 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
            {filteredSites
              .slice()
              .sort((a, b) => a.yearInscribed - b.yearInscribed)
              .map((site) => (
                <div key={site.id} className="relative flex items-start space-x-6 group">
                  {/* Timeline Badge */}
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-tr from-saffron-500 to-amber-600 text-white flex flex-col items-center justify-center shadow-lg font-black text-xs shrink-0 group-hover:scale-110 transition-transform">
                    <span>{site.yearInscribed}</span>
                    <span className="text-[9px] font-medium opacity-80 uppercase tracking-tighter">UNESCO</span>
                  </div>

                  {/* Card Row */}
                  <div className="flex-1 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-6">
                    <img
                      src={site.imageUrl}
                      alt={site.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80';
                      }}
                      className="w-full md:w-48 h-36 rounded-2xl object-cover shrink-0"
                    />

                    <div className="flex-1 space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-800 dark:text-saffron-300">
                          {site.category}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          {site.location}, {site.stateName}
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-slate-900 dark:text-white">
                        {site.name} <span className="text-sm font-normal text-slate-400">({site.hindiName})</span>
                      </h3>

                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {site.description}
                      </p>

                      <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                        {site.dynasty} • {site.century}
                      </div>
                    </div>

                    <div className="shrink-0">
                      <button
                        onClick={() => setActiveSiteModal(site)}
                        className="py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center space-x-1.5"
                      >
                        <span>Inspect Site</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* VIEW 3: COMPACT MATRIX TABLE VIEW */}
        {viewMode === 'table' && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-extrabold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="py-3.5 px-4">Property Name</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Year</th>
                    <th className="py-3.5 px-4">State / Location</th>
                    <th className="py-3.5 px-4">Dynasty / Builder</th>
                    <th className="py-3.5 px-4">Architectural Style</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                  {filteredSites.map((site) => (
                    <tr key={site.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white flex items-center space-x-3">
                        <img
                          src={site.imageUrl}
                          alt={site.name}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <div>{site.name}</div>
                          <div className="text-[10px] text-slate-400 font-normal">{site.hindiName}</div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            site.category === 'Cultural'
                              ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                              : site.category === 'Natural'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                              : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                          }`}
                        >
                          {site.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold">{site.yearInscribed}</td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{site.location}, {site.stateName}</td>
                      <td className="py-3.5 px-4 text-slate-700 dark:text-slate-200">{site.dynasty}</td>
                      <td className="py-3.5 px-4 text-slate-500 max-w-[200px] truncate">{site.architecturalStyle}</td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => setActiveSiteModal(site)}
                          className="text-saffron-600 dark:text-saffron-400 font-bold hover:underline"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DETAILED BLUEPRINT MODAL */}
        {activeSiteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in overflow-y-auto">
            <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl my-8">
              
              {/* Modal Image Header */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={activeSiteModal.imageUrl}
                  alt={activeSiteModal.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setActiveSiteModal(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-500 text-white shadow-md">
                    {activeSiteModal.category} Heritage
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/20 text-white backdrop-blur-md border border-white/20">
                    UNESCO #{activeSiteModal.yearInscribed}
                  </span>
                </div>

                {/* Modal Title Banner */}
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="text-sm font-bold text-saffron-300 drop-shadow-sm block">
                    {activeSiteModal.hindiName}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-lg">
                    {activeSiteModal.name}
                  </h2>
                  <div className="flex items-center space-x-2 text-xs text-slate-300 mt-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-saffron-400" />
                    <span>{activeSiteModal.location}, {activeSiteModal.stateName}</span>
                  </div>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                
                {/* Significance Highlight Box */}
                <div className="p-4 rounded-2xl bg-saffron-50 dark:bg-saffron-950/40 border border-saffron-200 dark:border-saffron-900/60">
                  <div className="flex items-center space-x-2 text-xs font-bold text-saffron-800 dark:text-saffron-300 mb-1">
                    <Sparkles className="w-4 h-4 text-saffron-600" />
                    <span>Universal Cultural & Historic Significance</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {activeSiteModal.significance}
                  </p>
                </div>

                {/* Detailed Architectural Specifications Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[11px] font-bold uppercase text-slate-400">Dynasty & Imperial Patron</span>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">{activeSiteModal.dynasty}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{activeSiteModal.builder}</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[11px] font-bold uppercase text-slate-400">Architectural Period & Century</span>
                    <div className="text-sm font-extrabold text-slate-900 dark:text-white">{activeSiteModal.century}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{activeSiteModal.architecturalPeriod}</div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Comprehensive Description & Blueprint
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeSiteModal.description}
                  </p>
                </div>

                {/* Architectural Highlights Checklist */}
                <div className="space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Signature Architectural Highlights
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeSiteModal.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inscription Criteria Citation */}
                <div className="text-xs p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono">
                  <strong>UNESCO Criteria:</strong> {activeSiteModal.unescoCriteria}
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="p-6 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <Link
                  to={`/states/${activeSiteModal.stateSlug}`}
                  className="w-full sm:w-auto py-2.5 px-4 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-saffron-600 dark:hover:text-saffron-400 flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Explore {activeSiteModal.stateName} Profile</span>
                </Link>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <a
                    href={activeSiteModal.whcUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial py-2.5 px-5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    <span>Official UNESCO WHC Dossier</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
