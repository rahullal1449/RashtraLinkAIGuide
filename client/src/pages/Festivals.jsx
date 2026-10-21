import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { Calendar, Search, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { BookmarkButton } from '../components/common/BookmarkButton';

export const Festivals = () => {
  const [festivals, setFestivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchFestivals = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedRegion !== 'all') queryParams.append('region', selectedRegion);
        if (searchQuery.trim()) queryParams.append('search', searchQuery.trim());

        const response = await api.get(`/festivals?${queryParams.toString()}`);
        if (response.success) {
          setFestivals(response.data || []);
        }
      } catch (err) {
        console.error('Failed to load festivals:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFestivals();
  }, [selectedRegion, searchQuery]);

  const regions = ['all', 'North', 'South', 'East', 'West', 'Central', 'Northeast'];

  const filteredFestivals = festivals.filter((f) => {
    const matchesRegion = selectedRegion === 'all' || f.region?.toLowerCase() === selectedRegion.toLowerCase();
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      f.name?.toLowerCase().includes(query) ||
      f.description?.toLowerCase().includes(query) ||
      f.region?.toLowerCase().includes(query);
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Festival Calendar' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header with Heading Accent */}
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-saffron-100 dark:bg-saffron-950 text-xs font-bold text-saffron-800 dark:text-saffron-300 uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-saffron-600" />
            <span>Living Celebrations Across 28 States & 8 UTs</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
            Festivals & Cultural Traditions of India
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Discover the joyous spectrum of Indian celebrations, agricultural harvest rites, sacred processions, and seasonal pageants.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search festival name, region, or ritual..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all transform hover:scale-105 ${
                  selectedRegion === reg
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {reg === 'all' ? 'All Regions' : `${reg} India`}
              </button>
            ))}
          </div>
        </div>

        {/* Festivals Grid with Real Photos */}
        {loading ? (
          <LoadingSpinner text="Loading festival calendar..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFestivals.map((fest) => (
              <div
                key={fest.slug}
                className="interactive-card rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between group"
              >
                <div>
                  {/* Festival Image with Month Badge and Bookmark Button */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={fest.imageUrl || 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80'}
                      alt={fest.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-saffron-600/90 text-white shadow-md backdrop-blur-md border border-saffron-400/30">
                        {fest.typicalMonthOrSeason}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md rounded-full p-0.5 border border-white/20">
                      <BookmarkButton
                        itemType="festival"
                        itemId={fest._id || fest.slug}
                        title={fest.name}
                        slug={fest.slug}
                        subtitle={fest.region}
                      />
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-xl font-extrabold text-white drop-shadow-md">
                        {fest.name}
                      </h3>
                    </div>
                  </div>

                  {/* Festival Details */}
                  <div className="p-5 space-y-3">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {fest.description}
                    </p>

                    {fest.culturalSignificance && (
                      <div className="p-3 rounded-xl bg-saffron-50/70 dark:bg-saffron-950/20 border border-saffron-200/80 dark:border-saffron-900/40 text-[11px] text-saffron-900 dark:text-saffron-300">
                        <strong>Significance:</strong> {fest.culturalSignificance}
                      </div>
                    )}

                    {fest.traditions && fest.traditions.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Key Rituals & Highlights:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {fest.traditions.slice(0, 3).map((t, idx) => (
                            <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                              ✓ {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                    Region: <strong className="text-saffron-600 dark:text-saffron-400">{fest.region} India</strong>
                  </span>
                  {fest.sources?.[0]?.url && (
                    <a
                      href={fest.sources[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-saffron-600 dark:text-saffron-400 hover:underline flex items-center space-x-1"
                    >
                      <span>Official Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
