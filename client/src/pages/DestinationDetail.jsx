import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { BookmarkButton } from '../components/common/BookmarkButton';
import {
  MapPin,
  Calendar,
  Sparkles,
  ExternalLink,
  ArrowLeft,
  Compass,
  CheckCircle2,
  Share2,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export const DestinationDetail = () => {
  const { slug } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchDestination = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/destinations/${slug}`);
        if (res.success && res.data) {
          setDestination(res.data);
        } else {
          setError('Destination not found');
        }
      } catch (err) {
        setError(err.message || 'Failed to load destination details');
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [slug]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <LoadingSpinner size="lg" message="Loading destination facts..." />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Destination Not Found</h2>
        <p className="text-xs text-slate-500">
          The requested landmark or destination does not exist in our database.
        </p>
        <Link
          to="/destinations"
          className="inline-flex items-center space-x-1.5 py-2 px-4 rounded-xl bg-navy-600 text-white text-xs font-semibold hover:bg-navy-700 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Destinations</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs
        items={[
          { label: 'Destinations', path: '/destinations' },
          { label: destination.name }
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Destination Photo Hero Banner */}
        <div className="relative h-64 sm:h-96 w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg group">
          <img
            src={destination.imageUrl || 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80'}
            alt={destination.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80';
            }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
          
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-slate-900/80 text-white backdrop-blur-md border border-white/20">
              {destination.category}
            </span>
            {destination.isFeatured && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/90 text-white backdrop-blur-md flex items-center space-x-1 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span>Featured Monument</span>
              </span>
            )}
          </div>

          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md rounded-2xl p-1 border border-white/20">
            <BookmarkButton
              itemType="destination"
              itemId={destination._id || destination.slug}
              title={destination.name}
              slug={destination.slug}
              subtitle={destination.stateName}
            />
          </div>

          <div className="absolute bottom-6 left-6 right-6 space-y-1">
            <h1 className="text-3xl sm:text-5xl font-black text-white drop-shadow-md">
              {destination.name}
            </h1>
            <p className="text-sm text-slate-200 flex items-center space-x-2 font-medium">
              <MapPin className="w-4 h-4 text-saffron-400" />
              <span>{destination.city ? `${destination.city}, ` : ''}{destination.stateName}</span>
              {destination.bestTimeToVisit && (
                <>
                  <span>•</span>
                  <span>Best Time: {destination.bestTimeToVisit}</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Territory:</span>
              <Link
                to={`/states/${destination.stateSlug}`}
                className="text-saffron-600 dark:text-saffron-400 hover:underline font-bold"
              >
                {destination.stateName}
              </Link>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleShare}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold flex items-center space-x-1.5 transition shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5 text-saffron-500" />
                <span>{copied ? 'Link Copied!' : 'Share Landmark'}</span>
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
            <p>{destination.description}</p>
          </div>
        </div>

        {/* Highlights & Geo Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Key Highlights */}
          <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>Key Highlights & Attributes</span>
            </h2>

            {destination.highlights && destination.highlights.length > 0 ? (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {destination.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/60 text-xs text-slate-800 dark:text-slate-200 flex items-start space-x-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron-500 mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400">Standard cultural and architectural landmark.</p>
            )}
          </div>

          {/* Geographic Coordinates Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Compass className="w-4 h-4 text-navy-600 dark:text-saffron-400" />
                <span>Geographic Position</span>
              </h3>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs space-y-1 font-mono text-slate-600 dark:text-slate-400">
                <div>Latitude: {destination.coordinates?.lat || 'N/A'}° N</div>
                <div>Longitude: {destination.coordinates?.lng || 'N/A'}° E</div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <Link
                to={`/states/${destination.stateSlug}`}
                className="w-full py-2.5 px-4 rounded-xl bg-navy-600 hover:bg-navy-700 text-white font-medium text-xs text-center block transition shadow-sm"
              >
                Explore Full State of {destination.stateName} &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Verified Sources & Attribution */}
        {destination.sources && destination.sources.length > 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-sm">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Content Sources & Citations
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Information on this destination is curated and cross-referenced with authorized tourism boards and archaeological publications.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {destination.sources.map((src, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{src.title}</span>
                    <p className="text-[11px] text-slate-400">{src.publisher || 'Verified Reference'}</p>
                  </div>
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-600 dark:text-saffron-400 p-1 hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
