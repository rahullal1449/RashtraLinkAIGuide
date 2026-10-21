import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { historyEras, historyMilestones } from '../data/historyTimelineData';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Clock,
  Calendar,
  Compass,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  MapPin,
  CheckCircle2,
  Users,
  Award,
  Layers,
  Filter,
  Search,
  Share2,
  Flame,
  ShieldAlert
} from 'lucide-react';

export const HistoryTimeline = () => {
  const [selectedEra, setSelectedEra] = useState('all');
  const [selectedStateFilter, setSelectedStateFilter] = useState('All');
  const [activeMilestoneId, setActiveMilestoneId] = useState(historyMilestones[0].id);
  const [copiedId, setCopiedId] = useState(null);
  const trackRef = useRef(null);

  // Extract unique list of states across all milestones
  const allStates = useMemo(() => {
    const map = new Map();
    historyMilestones.forEach((m) => {
      m.associatedStates.forEach((st) => {
        map.set(st.slug, st.name);
      });
    });
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  // Filtered milestones based on era & state
  const filteredMilestones = useMemo(() => {
    return historyMilestones.filter((m) => {
      if (selectedEra !== 'all' && m.eraId !== selectedEra) return false;
      if (selectedStateFilter !== 'All' && !m.associatedStates.some((s) => s.slug === selectedStateFilter)) {
        return false;
      }
      return true;
    });
  }, [selectedEra, selectedStateFilter]);

  // Current active milestone details
  const activeMilestone = useMemo(() => {
    const found = filteredMilestones.find((m) => m.id === activeMilestoneId);
    return found || filteredMilestones[0] || historyMilestones[0];
  }, [activeMilestoneId, filteredMilestones]);

  const currentIndex = useMemo(() => {
    return filteredMilestones.findIndex((m) => m.id === activeMilestone.id);
  }, [filteredMilestones, activeMilestone]);

  const handleNext = () => {
    if (currentIndex < filteredMilestones.length - 1) {
      setActiveMilestoneId(filteredMilestones[currentIndex + 1].id);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setActiveMilestoneId(filteredMilestones[currentIndex - 1].id);
    }
  };

  const scrollTrack = (direction) => {
    if (trackRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      trackRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleShare = (milestone) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/history-timeline#${milestone.id}`);
      setCopiedId(milestone.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-10 pb-24">
      <Breadcrumbs items={[{ label: 'Interactive Timeline of Indian History' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-saffron-500/20 text-saffron-300 border border-saffron-500/40 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Clock className="w-3.5 h-3.5" />
              <span>5,000+ Years of Subcontinental History</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Interactive Timeline of <br />
              <span className="bg-gradient-to-r from-saffron-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                Indian History & State Milestones
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Travel across India’s extraordinary civilizational journey. Scrub along the horizontal chronology from Bronze Age Harappan urban sanitation to the Upanishadic philosophical golden age, imperial dynasties, revolutionary freedom movements, and contemporary space and digital milestones.
            </p>
          </div>
        </div>

        {/* Era Navigation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {historyEras.map((era) => {
            const active = selectedEra === era.id;
            return (
              <button
                key={era.id}
                onClick={() => {
                  setSelectedEra(era.id);
                  const firstOfEra = historyMilestones.find((m) => m.eraId === era.id);
                  if (firstOfEra) setActiveMilestoneId(firstOfEra.id);
                }}
                className={`text-left p-5 rounded-3xl transition-all duration-300 border relative overflow-hidden group ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xl border-slate-900 dark:border-white scale-[1.02]'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-saffron-300 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-md ${
                    active ? 'bg-saffron-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                  }`}>
                    {era.period}
                  </span>
                  <span className="text-xs font-bold opacity-75">{era.hindiName}</span>
                </div>
                <h3 className="font-black text-base sm:text-lg mb-1">{era.name}</h3>
                <p className={`text-xs line-clamp-2 ${active ? 'text-slate-300 dark:text-slate-600' : 'text-slate-500'}`}>
                  {era.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSelectedEra('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedEra === 'all'
                  ? 'bg-saffron-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              All Eras ({historyMilestones.length})
            </button>
            <span className="text-xs font-medium text-slate-400">
              Showing {filteredMilestones.length} Milestones
            </span>
          </div>

          {/* State Sync Filter */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-xs font-bold text-slate-500 whitespace-nowrap flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-saffron-500" />
              <span>Sync With State:</span>
            </span>
            <select
              value={selectedStateFilter}
              onChange={(e) => {
                setSelectedStateFilter(e.target.value);
                const matching = historyMilestones.find((m) =>
                  e.target.value === 'All' ? true : m.associatedStates.some((s) => s.slug === e.target.value)
                );
                if (matching) setActiveMilestoneId(matching.id);
              }}
              className="text-xs font-semibold px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-saffron-500 w-full sm:w-auto"
            >
              <option value="All">All Indian States & UTs</option>
              {allStates.map((st) => (
                <option key={st.slug} value={st.slug}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* HORIZONTAL DRAGGABLE / SCROLLABLE TIMELINE TRACK */}
        <div className="relative bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl overflow-hidden">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Horizontal Timeline Scrubber • Click Any Milestone</span>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={() => scrollTrack('left')}
                aria-label="Scroll left"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTrack('right')}
                aria-label="Scroll right"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Draggable/Scrollable Milestone Nodes Track */}
          <div
            ref={trackRef}
            className="flex items-center space-x-6 overflow-x-auto pb-4 pt-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent snap-x select-none"
          >
            {filteredMilestones.map((m, idx) => {
              const isSelected = m.id === activeMilestone.id;
              return (
                <div
                  key={m.id}
                  onClick={() => setActiveMilestoneId(m.id)}
                  className={`shrink-0 cursor-pointer snap-center transition-all duration-300 p-4 rounded-2xl border text-center w-52 sm:w-60 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-b from-saffron-500 to-amber-600 text-white border-white/50 shadow-lg scale-105'
                      : 'bg-slate-900/80 hover:bg-slate-800/80 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <span className={`text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-full inline-block ${
                      isSelected ? 'bg-black/30 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {m.year}
                    </span>
                    <h4 className="font-extrabold text-xs sm:text-sm line-clamp-2 mt-1 leading-snug">
                      {m.title}
                    </h4>
                  </div>

                  <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
                    <span className="truncate max-w-[120px] opacity-80">{m.eraName}</span>
                    <span className="font-mono">#{idx + 1}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Nav buttons below scrubber */}
          <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-800/80">
            <button
              onClick={handlePrev}
              disabled={currentIndex <= 0}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentIndex <= 0
                  ? 'opacity-30 cursor-not-allowed bg-slate-900 text-slate-500'
                  : 'bg-slate-800 hover:bg-slate-700 text-white'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Milestone</span>
            </button>

            <span className="text-xs font-mono text-slate-400">
              {currentIndex + 1} of {filteredMilestones.length}
            </span>

            <button
              onClick={handleNext}
              disabled={currentIndex >= filteredMilestones.length - 1}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentIndex >= filteredMilestones.length - 1
                  ? 'opacity-30 cursor-not-allowed bg-slate-900 text-slate-500'
                  : 'bg-saffron-600 hover:bg-saffron-500 text-white shadow-md'
              }`}
            >
              <span>Next Milestone</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ACTIVE MILESTONE DEEP-DIVE SPOTLIGHT */}
        {activeMilestone && (
          <div
            id={activeMilestone.id}
            className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl transition-all duration-300 animate-fade-in"
          >
            {/* Header Image Spotlight */}
            <div className="relative h-64 sm:h-96 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={activeMilestone.imageUrl}
                alt={activeMilestone.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80';
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-saffron-600 text-white shadow-md backdrop-blur-md">
                  {activeMilestone.eraName}
                </span>

                <div className="flex items-center space-x-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-white/20 text-white backdrop-blur-md border border-white/20">
                    {activeMilestone.year}
                  </span>
                  <button
                    onClick={() => handleShare(activeMilestone)}
                    aria-label="Share milestone link"
                    className="p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
                    title={copiedId === activeMilestone.id ? 'Copied!' : 'Copy Link'}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Title Banner */}
              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <span className="text-sm font-bold text-saffron-300 drop-shadow-sm block">
                  {activeMilestone.hindiTitle}
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-lg leading-tight">
                  {activeMilestone.title}
                </h2>
                <div className="flex items-center space-x-2 text-xs text-slate-300 font-semibold pt-1">
                  <MapPin className="w-3.5 h-3.5 text-saffron-400" />
                  <span>Key Epicentre: {activeMilestone.location}</span>
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 sm:p-10 space-y-8">
              
              {/* Summary Narrative */}
              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Historical Narrative & Context
                </h3>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  {activeMilestone.summary}
                </p>
              </div>

              {/* STATE SYNCHRONIZATION BAR: Modern Indian States Linked */}
              <div className="p-5 rounded-2xl bg-saffron-50 dark:bg-saffron-950/40 border border-saffron-200 dark:border-saffron-900/60 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-saffron-900 dark:text-saffron-300 uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-saffron-600" />
                  <span>Synchronized Modern Indian States & Territories:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeMilestone.associatedStates.map((st) => (
                    <Link
                      key={st.slug}
                      to={`/states/${st.slug}`}
                      className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-saffron-600 hover:text-white dark:hover:bg-saffron-500 transition-all shadow-sm border border-saffron-200 dark:border-saffron-800 group"
                    >
                      <span>🇮🇳 {st.name}</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Click on any state to open its dedicated historical timeline, monuments, and geography profile.
                </p>
              </div>

              {/* Achievements & Impact Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Key Achievements */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Signature Achievements & Artifacts</span>
                  </div>
                  <ul className="space-y-2">
                    {activeMilestone.keyAchievements.map((ach, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Figures & Impact */}
                <div className="space-y-4">
                  {/* Historical Figures */}
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span>Prominent Figures & Leadership</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeMilestone.keyFigures.map((fig, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-700 shadow-xs"
                        >
                          {fig}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Long-term Legacy */}
                  <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/40 space-y-1">
                    <span className="text-[11px] font-bold uppercase text-emerald-800 dark:text-emerald-400">
                      Long-Term Civilizational Legacy:
                    </span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                      {activeMilestone.impact}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
