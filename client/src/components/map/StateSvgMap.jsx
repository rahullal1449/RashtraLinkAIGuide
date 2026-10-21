import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Landmark,
  Trees,
  Star,
  ExternalLink,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';

export const StateSvgMap = ({ state, destinations = [], height = '520px' }) => {
  const [hoveredDest, setHoveredDest] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const isUT = state.type === 'union_territory';

  // Deterministically position landmarks within the SVG viewBox [0 0 800 650]
  const svgLandmarks = destinations.slice(0, 8).map((d, idx) => {
    // Generate organic distinct layout coordinates across the canvas
    const xPositions = [380, 260, 520, 220, 580, 430, 310, 620];
    const yPositions = [280, 390, 240, 230, 410, 480, 160, 330];
    return {
      ...d,
      x: xPositions[idx % xPositions.length],
      y: yPositions[idx % yPositions.length],
    };
  });

  const filteredLandmarks = svgLandmarks.filter(
    (l) => activeCategory === 'all' || (l.category && l.category.toLowerCase().includes(activeCategory.toLowerCase()))
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      {/* Map Control Bar */}
      <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="p-1.5 rounded-lg bg-saffron-500/10 text-saffron-600 dark:text-saffron-400">
            <Compass className="w-4 h-4" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            {state.name} Regional Vector Geographic Map
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-saffron-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
            }`}
          >
            All Points
          </button>
          <button
            onClick={() => setActiveCategory('heritage')}
            className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
              activeCategory === 'heritage'
                ? 'bg-saffron-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Heritage & Forts
          </button>
          <button
            onClick={() => setActiveCategory('nature')}
            className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
              activeCategory === 'nature'
                ? 'bg-saffron-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
            }`}
          >
            Nature & Wildlife
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div
        className="relative w-full flex items-center justify-center p-4 bg-gradient-to-br from-amber-50/30 via-slate-50/50 to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 select-none overflow-hidden"
        style={{ minHeight: height }}
      >
        <svg
          viewBox="0 0 800 650"
          className="w-full h-full max-h-[600px] drop-shadow-lg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="state-poly-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#EA580C" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.25" />
            </linearGradient>

            <filter id="state-marker-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Grid lines */}
          <g stroke="currentColor" strokeWidth="0.5" className="text-slate-200 dark:text-slate-800" strokeDasharray="4 6">
            <line x1="100" y1="50" x2="100" y2="600" />
            <line x1="250" y1="50" x2="250" y2="600" />
            <line x1="400" y1="50" x2="400" y2="600" />
            <line x1="550" y1="50" x2="550" y2="600" />
            <line x1="700" y1="50" x2="700" y2="600" />
            <line x1="50" y1="150" x2="750" y2="150" />
            <line x1="50" y1="300" x2="750" y2="300" />
            <line x1="50" y1="450" x2="750" y2="450" />
          </g>

          {/* State Boundary Vector Outline */}
          <path
            d="M 180,180 Q 280,100 480,110 T 660,190 Q 720,320 680,480 T 520,580 Q 340,600 200,500 T 150,330 Z"
            fill="url(#state-poly-grad)"
            stroke="#EA580C"
            strokeWidth="3.5"
            strokeLinejoin="round"
            className="transition-all duration-700"
          />

          {/* Internal District / River Arteries */}
          <path
            d="M 220,180 Q 380,260 520,290 T 670,410"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="6 4"
          />
          <text x="560" y="280" fill="#0284C7" fontSize="11px" fontWeight="bold" fontStyle="italic">
            {state.geography?.majorRivers?.[0] ? `${state.geography.majorRivers[0]} River Corridor` : 'Major River Axis'}
          </text>

          {/* Secondary Geographic Flow */}
          <path
            d="M 260,450 Q 390,380 500,470 T 630,520"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 4"
            opacity="0.7"
          />

          {/* Capital City Marker (Centroid with Star) */}
          <g transform="translate(400, 310)" className="cursor-pointer">
            <circle r="22" fill="#F59E0B" fillOpacity="0.3" className="animate-ping" />
            <circle r="14" fill="#D97706" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="11px" fontWeight="black">
              ★
            </text>
            <rect x="20" y="-12" width="160" height="26" rx="6" fill="rgba(15, 23, 42, 0.9)" />
            <text x="28" y="5" fill="#FFFFFF" fontSize="11px" fontWeight="bold">
              {state.capital} (Capital)
            </text>
          </g>

          {/* Render Tourist Destinations */}
          {filteredLandmarks.map((item) => {
            const isHovered = hoveredDest?.slug === item.slug;
            return (
              <g
                key={item.slug}
                transform={`translate(${item.x}, ${item.y})`}
                onMouseEnter={() => setHoveredDest(item)}
                onMouseLeave={() => setHoveredDest(null)}
                className="cursor-pointer"
              >
                <circle
                  r={isHovered ? 15 : 10}
                  fill={isHovered ? '#FF6F00' : '#059669'}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  filter={isHovered ? 'url(#state-marker-glow)' : undefined}
                  className="transition-all duration-200"
                />
                <circle r="3" fill="#FFFFFF" />

                {/* Pin Title Tag */}
                <rect
                  x="16"
                  y="-11"
                  width={item.name.length * 7.5 + 16}
                  height="22"
                  rx="6"
                  fill={isHovered ? '#FF6F00' : 'rgba(15, 23, 42, 0.85)'}
                  className="transition-all duration-200"
                />
                <text
                  x="24"
                  y="4"
                  fill="#FFFFFF"
                  fontSize="10px"
                  fontWeight="bold"
                  fontFamily="system-ui, sans-serif"
                >
                  {item.name}
                </text>
              </g>
            );
          })}

          {/* Compass Rose */}
          <g transform="translate(710, 90)">
            <circle r="32" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M0,-28 L6,0 L0,28 L-6,0 Z" fill="#EA580C" />
            <path d="M-28,0 L0,6 L28,0 L0,-6 Z" fill="#94A3B8" />
            <text x="0" y="-32" textAnchor="middle" fill="#EA580C" fontSize="11px" fontWeight="bold">
              N
            </text>
            <text x="0" y="42" textAnchor="middle" fill="#64748B" fontSize="10px">
              S
            </text>
            <text x="40" y="4" textAnchor="middle" fill="#64748B" fontSize="10px">
              E
            </text>
            <text x="-40" y="4" textAnchor="middle" fill="#64748B" fontSize="10px">
              W
            </text>
          </g>

          {/* Map Scale Bar */}
          <g transform="translate(80, 580)">
            <rect x="0" y="0" width="120" height="4" fill="#0F172A" />
            <line x1="0" y1="-3" x2="0" y2="7" stroke="#0F172A" strokeWidth="2" />
            <line x1="60" y1="-3" x2="60" y2="7" stroke="#0F172A" strokeWidth="2" />
            <line x1="120" y1="-3" x2="120" y2="7" stroke="#0F172A" strokeWidth="2" />
            <text x="0" y="19" fontSize="9px" fill="#64748B" fontWeight="bold">0</text>
            <text x="50" y="19" fontSize="9px" fill="#64748B" fontWeight="bold">50 km</text>
            <text x="105" y="19" fontSize="9px" fill="#64748B" fontWeight="bold">100 km</text>
          </g>
        </svg>

        {/* Hover Destination Detail Card */}
        {hoveredDest && (
          <div className="absolute bottom-6 right-6 z-20 max-w-sm bg-slate-950/95 backdrop-blur-md text-white p-4 rounded-2xl border border-slate-700 shadow-2xl animate-fade-in space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-saffron-400">
                {hoveredDest.category || 'Featured Landmark'}
              </span>
              <span className="text-[11px] text-slate-400">{hoveredDest.city}</span>
            </div>
            <h4 className="font-extrabold text-sm">{hoveredDest.name}</h4>
            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
              {hoveredDest.description}
            </p>
            <Link
              to={`/destinations/${hoveredDest.slug}`}
              className="inline-flex items-center space-x-1.5 text-xs text-saffron-400 font-bold hover:underline pt-1"
            >
              <span>Explore Destination Guide</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Legend Footer */}
      <div className="p-4 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-400 gap-3">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block border border-white" />
            <span>★ Capital: <strong>{state.capital}</strong></span>
          </span>
          <span className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block border border-white" />
            <span>Key Landmarks & Sanctuaries</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <span className="w-4 h-0.5 bg-sky-500 inline-block" />
            <span>Major River Axis</span>
          </span>
        </div>

        <span className="text-[11px] text-slate-400">
          Total Area: {(state.areaKm2 || 0).toLocaleString('en-IN')} km²
        </span>
      </div>
    </div>
  );
};
