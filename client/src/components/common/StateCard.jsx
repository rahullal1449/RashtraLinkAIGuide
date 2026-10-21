import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, BookOpen, Layers } from 'lucide-react';
import { BookmarkButton } from './BookmarkButton';

export const StateCard = ({ state }) => {
  const isUT = state.type === 'union_territory';

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col">
      {/* State Image Banner */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={state.bannerImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'}
          alt={`${state.name} banner`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide uppercase shadow-sm ${
            isUT
              ? 'bg-amber-500/90 text-white backdrop-blur-sm'
              : 'bg-saffron-600/90 text-white backdrop-blur-sm'
          }`}>
            {isUT ? 'Union Territory' : 'State'}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-900/70 text-slate-200 backdrop-blur-sm">
            {state.region}
          </span>
        </div>

        {/* Bookmark Action */}
        <div className="absolute top-3 right-3">
          <BookmarkButton
            itemType="state"
            itemId={state._id || state.slug}
            title={state.name}
            slug={state.slug}
            subtitle={`Capital: ${state.capital}`}
            imageUrl={state.bannerImage}
          />
        </div>

        {/* Name and Capital overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-xl font-bold text-white group-hover:text-saffron-300 transition-colors">
            {state.name}
          </h3>
          <p className="text-xs text-slate-300 flex items-center space-x-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-saffron-400" />
            <span>Capital: {state.capital}</span>
          </p>
        </div>
      </div>

      {/* Body details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {state.overview}
        </p>

        {/* Quick statistics */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <span>{state.areaKm2 ? `${state.areaKm2.toLocaleString('en-IN')} km²` : 'N/A'}</span>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            <span>{state.literacyRate ? `${state.literacyRate}% Literacy` : 'Verified'}</span>
          </div>
        </div>

        {/* Action Link */}
        <Link
          to={`/states/${state.slug}`}
          className="w-full text-center py-2 px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800/80 hover:bg-saffron-50 hover:text-saffron-700 dark:hover:bg-saffron-950/60 dark:hover:text-saffron-300 transition-colors"
        >
          Explore Complete Profile →
        </Link>
      </div>
    </div>
  );
};
