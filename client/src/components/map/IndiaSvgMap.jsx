import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { INDIA_SVG_STATES } from '../../data/indiaSvgData';
import { statesData } from '../../data/statesData';
import {
  Compass,
  MapPin,
  ExternalLink,
  Search,
  Filter,
  Sparkles,
  ArrowRight,
  Info,
  CheckCircle2
} from 'lucide-react';

export const IndiaSvgMap = ({ height = '680px' }) => {
  const navigate = useNavigate();
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('all'); // all | state | union_territory
  const [searchQuery, setSearchQuery] = useState('');
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  // Merge SVG geometry with verified state data
  const enrichedStates = INDIA_SVG_STATES.map((svgState) => {
    const verified = statesData.find((s) => s.slug === svgState.slug) || {};
    return {
      ...svgState,
      population: verified.population || 0,
      areaKm2: verified.areaKm2 || 0,
      literacyRate: verified.literacyRate || 0,
      officialLanguages: verified.officialLanguages || [],
      overview: verified.overview || '',
      bannerImage: verified.bannerImage,
      capital: verified.capital || svgState.capital,
    };
  });

  // Filter states
  const filteredStates = enrichedStates.filter((st) => {
    const matchesRegion = selectedRegion === 'all' || st.region.toLowerCase() === selectedRegion.toLowerCase();
    const matchesType = selectedType === 'all' || st.type === selectedType;
    const matchesSearch =
      !searchQuery ||
      st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesType && matchesSearch;
  });

  const activeState = enrichedStates.find((s) => s.slug === hoveredSlug) || null;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleStateClick = (slug) => {
    navigate(`/states/${slug}`);
  };

  const regions = [
    { id: 'all', label: 'All Regions' },
    { id: 'north', label: 'North' },
    { id: 'south', label: 'South' },
    { id: 'east', label: 'East' },
    { id: 'west', label: 'West' },
    { id: 'central', label: 'Central' },
    { id: 'northeast', label: 'Northeast' },
    { id: 'islands', label: 'Islands' },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Top Filter and Search Bar */}
      <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-850/80 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Left: Controls & Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center space-x-1.5 p-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedType === 'all'
                  ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              All (36)
            </button>
            <button
              onClick={() => setSelectedType('state')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedType === 'state'
                  ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              28 States
            </button>
            <button
              onClick={() => setSelectedType('union_territory')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedType === 'union_territory'
                  ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              8 UTs
            </button>
          </div>

          {/* Region pills */}
          <div className="hidden lg:flex items-center space-x-1 overflow-x-auto pb-0.5">
            {regions.map((reg) => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  selectedRegion === reg.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Quick Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search state or capital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-saffron-500"
          />
        </div>
      </div>

      {/* Main Vector SVG Map Display Area */}
      <div
        className="relative w-full flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-sky-50/40 via-white to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden select-none cursor-pointer"
        style={{ minHeight: height }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredSlug(null)}
      >
        {/* Subtle Watermark and Direction Indicator */}
        <div className="absolute top-6 left-6 flex items-center space-x-2 text-slate-400 dark:text-slate-600 pointer-events-none">
          <Compass className="w-5 h-5 text-saffron-500" />
          <span className="text-xs font-mono font-bold tracking-widest uppercase">
            POLITICAL & ADMINISTRATIVE MAP OF INDIA
          </span>
        </div>

        {/* Click Instruction Pill */}
        <div className="absolute bottom-6 left-6 hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-sm text-[11px] text-slate-600 dark:text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
          <span>Click any State or Union Territory to view its complete archives</span>
        </div>

        {/* SVG Container */}
        <svg
          viewBox="0 0 1000 1150"
          className="w-full h-full max-h-[750px] drop-shadow-xl"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="gradient-north" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="gradient-west" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
            <linearGradient id="gradient-central" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
            <linearGradient id="gradient-east" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="gradient-south" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="gradient-northeast" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="gradient-ut" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>

            {/* Glowing filter for hover state */}
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Render All 36 State Paths */}
          {INDIA_SVG_STATES.map((st) => {
            const isHovered = hoveredSlug === st.slug;
            const isMatched = filteredStates.some((fs) => fs.slug === st.slug);
            const isUT = st.type === 'union_territory';

            // Region based default gradient
            const getFill = () => {
              if (isHovered) return '#FF6F00';
              if (!isMatched) return '#94A3B8';
              if (isUT) return 'url(#gradient-ut)';
              switch (st.region.toLowerCase()) {
                case 'north':
                  return 'url(#gradient-north)';
                case 'west':
                  return 'url(#gradient-west)';
                case 'central':
                  return 'url(#gradient-central)';
                case 'east':
                  return 'url(#gradient-east)';
                case 'south':
                  return 'url(#gradient-south)';
                case 'northeast':
                  return 'url(#gradient-northeast)';
                default:
                  return 'url(#gradient-ut)';
              }
            };

            return (
              <g
                key={st.slug}
                onMouseEnter={() => setHoveredSlug(st.slug)}
                onClick={() => handleStateClick(st.slug)}
                className="transition-transform duration-200 cursor-pointer"
                style={{
                  transformOrigin: `${st.labelPos.x}px ${st.labelPos.y}px`,
                  transform: isHovered ? 'scale(1.035)' : 'scale(1)',
                }}
              >
                {/* State Polygon Shape */}
                <path
                  d={st.path}
                  fill={getFill()}
                  fillOpacity={!isMatched ? 0.25 : isHovered ? 1 : 0.88}
                  stroke={isHovered ? '#FFFFFF' : '#FFFFFF'}
                  strokeWidth={isHovered ? '3.5' : '1.8'}
                  strokeLinejoin="round"
                  filter={isHovered ? 'url(#glow)' : undefined}
                  className="transition-all duration-300"
                />

                {/* State Centroid Badge Label */}
                {isMatched && (
                  <g pointerEvents="none">
                    <circle
                      cx={st.labelPos.x}
                      cy={st.labelPos.y}
                      r={isHovered ? 16 : 13}
                      fill={isHovered ? '#FFFFFF' : 'rgba(0, 0, 0, 0.65)'}
                      stroke={isHovered ? '#FF6F00' : '#FFFFFF'}
                      strokeWidth={isHovered ? '2.5' : '1.2'}
                      className="transition-all duration-300"
                    />
                    <text
                      x={st.labelPos.x}
                      y={st.labelPos.y + 4}
                      textAnchor="middle"
                      fill={isHovered ? '#FF6F00' : '#FFFFFF'}
                      fontSize={isHovered ? '11px' : '9.5px'}
                      fontWeight="bold"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {st.code}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating Interactive Tooltip */}
        {activeState && (
          <div
            className="absolute pointer-events-none z-30 transition-all duration-75"
            style={{
              left: Math.min(tooltipPos.x + 18, 550),
              top: Math.max(tooltipPos.y - 120, 20),
            }}
          >
            <div className="bg-slate-950/90 backdrop-blur-md text-white p-4 rounded-2xl border border-slate-700/80 shadow-2xl max-w-xs space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-saffron-500 text-slate-950">
                  {activeState.type === 'union_territory' ? 'Union Territory' : 'State'}
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  {activeState.region} India
                </span>
              </div>

              <div>
                <h4 className="text-base font-extrabold text-white leading-tight">
                  {activeState.name}
                </h4>
                <p className="text-xs text-saffron-300 font-semibold">
                  Capital: {activeState.capital}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800 text-[11px]">
                <div>
                  <span className="text-slate-400">Area:</span>{' '}
                  <strong className="text-white">
                    {activeState.areaKm2 ? `${activeState.areaKm2.toLocaleString('en-IN')} km²` : 'N/A'}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400">Literacy:</span>{' '}
                  <strong className="text-emerald-400">
                    {activeState.literacyRate ? `${activeState.literacyRate}%` : 'N/A'}
                  </strong>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between text-[11px] text-saffron-400 font-bold">
                <span>Click to explore complete archives</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Selected State Quick Bar */}
      {activeState && (
        <div className="p-4 bg-slate-900 text-white border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="w-3 h-3 rounded-full bg-saffron-500 animate-ping" />
            <span className="text-xs font-semibold">
              Selected: <strong className="text-saffron-400">{activeState.name}</strong> ({activeState.capital})
            </span>
          </div>

          <Link
            to={`/states/${activeState.slug}`}
            className="px-4 py-1.5 rounded-xl bg-saffron-500 hover:bg-saffron-600 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition shadow"
          >
            <span>Open Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
};
