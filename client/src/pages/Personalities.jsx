import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { Users, Search, Award, MapPin } from 'lucide-react';
import { BookmarkButton } from '../components/common/BookmarkButton';

export const Personalities = () => {
  const [personalities, setPersonalities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedField, setSelectedField] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchPersonalities = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedField !== 'all') queryParams.append('field', selectedField);
        if (searchQuery.trim()) queryParams.append('search', searchQuery.trim());

        const response = await api.get(`/personalities?${queryParams.toString()}`);
        if (response.success) {
          setPersonalities(response.data || []);
        }
      } catch (err) {
        console.error('Failed to load personalities:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPersonalities();
  }, [selectedField, searchQuery]);

  const fields = ['all', 'science', 'literature', 'freedom_fighter', 'governance', 'sports'];

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Famous Personalities' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Inspiring Luminaries</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Famous Personalities & Visionaries of India
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Biographies, seminal contributions, and state connections of India’s pioneering scientists, Nobel laureates, freedom fighters, and cultural leaders.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search personality by name..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {fields.map((fld) => (
              <button
                key={fld}
                onClick={() => setSelectedField(fld)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-colors ${
                  selectedField === fld
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {fld === 'all' ? 'All Fields' : fld.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Personalities Grid */}
        {loading ? (
          <LoadingSpinner text="Loading personalities archives..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalities.map((p) => (
              <div
                key={p.slug}
                className="interactive-card bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-card transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Photo Header */}
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={p.imageUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'}
                      alt={p.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900/80 text-white backdrop-blur-md border border-white/20">
                        {p.field.replace('_', ' ')}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md rounded-full p-0.5 border border-white/20">
                      <BookmarkButton
                        itemType="personality"
                        itemId={p._id || p.slug}
                        title={p.name}
                        slug={p.slug}
                        subtitle={p.stateName}
                      />
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="font-extrabold text-xl text-white drop-shadow-md">{p.name}</h3>
                      <p className="text-xs text-slate-300 flex items-center space-x-1 mt-0.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-saffron-400" />
                        <span>{p.stateName}</span>
                        {p.era && <span>• {p.era}</span>}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                      {p.shortBio}
                    </p>

                    {p.achievements && p.achievements.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Major Achievements:</span>
                        <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                          {p.achievements.map((ach, i) => (
                            <li key={i} className="flex items-start space-x-1.5">
                              <span className="text-saffron-500 font-bold">•</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
