import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Sparkles } from 'lucide-react';
import { BookmarkButton } from './BookmarkButton';

export const DestinationCard = ({ destination }) => {
  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-card transition-all duration-300 flex flex-col">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={destination.imageUrl || 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80'}
          alt={destination.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex gap-1">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase bg-emerald-600/90 text-white backdrop-blur-sm">
            {destination.category}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <BookmarkButton
            itemType="destination"
            itemId={destination._id || destination.slug}
            title={destination.name}
            slug={destination.slug}
            subtitle={destination.stateName}
            imageUrl={destination.imageUrl}
          />
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-lg font-bold text-white group-hover:text-saffron-300 transition-colors">
            {destination.name}
          </h3>
          <p className="text-xs text-slate-300 flex items-center space-x-1 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-saffron-400" />
            <span>{destination.city ? `${destination.city}, ` : ''}{destination.stateName}</span>
          </p>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {destination.description}
        </p>

        {destination.highlights && destination.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {destination.highlights.slice(0, 2).map((h, i) => (
              <span key={i} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {h}
              </span>
            ))}
          </div>
        )}

        <Link
          to={`/destinations/${destination.slug}`}
          className="text-center py-2 px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800/80 hover:bg-saffron-50 hover:text-saffron-700 dark:hover:bg-saffron-950/60 dark:hover:text-saffron-300 transition-colors"
        >
          View Destination Details →
        </Link>
      </div>
    </div>
  );
};
