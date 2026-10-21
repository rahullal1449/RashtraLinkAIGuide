import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { Search, Compass, MapPin, Calendar, Users, BookOpen, ArrowRight } from 'lucide-react';

export const GlobalSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!initialQuery.trim()) {
      setResults(null);
      return;
    }

    const performSearch = async () => {
      setLoading(true);
      try {
        const catParam = activeCategory === 'all' ? '' : `&category=${activeCategory}`;
        const res = await api.get(`/search?q=${encodeURIComponent(initialQuery)}${catParam}`);
        if (res.success && res.data) {
          setResults(res.data);
        }
      } catch (err) {
        console.error('Search error:', err.message);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [initialQuery, activeCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim(), category: activeCategory });
    }
  };

  const categories = [
    { id: 'all', label: 'All Results' },
    { id: 'states', label: 'States & UTs' },
    { id: 'destinations', label: 'Monuments' },
    { id: 'festivals', label: 'Festivals' },
    { id: 'personalities', label: 'Personalities' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Global Search' }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Search Input Box */}
        <div className="space-y-4">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Search RashtraLink Knowledge Base
          </h1>

          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search across all 36 States, landmarks, festivals, traditions..."
              className="w-full pl-12 pr-28 py-3 text-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron-500"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 px-5 py-2 rounded-xl bg-saffron-500 hover:bg-saffron-600 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              Search
            </button>
          </form>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 text-xs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (query.trim()) setSearchParams({ q: query.trim(), category: cat.id });
                }}
                className={`px-3 py-1.5 rounded-xl font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Stream */}
        {loading ? (
          <LoadingSpinner text="Searching across verified archives..." />
        ) : results && results.combined?.length > 0 ? (
          <div className="space-y-6">
            <p className="text-xs text-slate-500">
              Found <strong>{results.combined.length}</strong> verified matches for "{initialQuery}"
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.combined.map((item, idx) => {
                let linkPath = `/states/${item.slug}`;
                let typeBadge = 'State';
                let icon = Compass;

                if (item.resultType === 'destination') {
                  linkPath = `/destinations/${item.slug}`;
                  typeBadge = 'Destination';
                  icon = MapPin;
                } else if (item.resultType === 'festival') {
                  linkPath = `/festivals/${item.slug}`;
                  typeBadge = 'Festival';
                  icon = Calendar;
                } else if (item.resultType === 'personality') {
                  linkPath = `/personalities/${item.slug}`;
                  typeBadge = 'Personality';
                  icon = Users;
                }

                const Icon = icon;

                return (
                  <Link
                    key={idx}
                    to={linkPath}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-saffron-500 shadow-sm hover:shadow-card transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                          <Icon className="w-3 h-3 text-saffron-500" />
                          <span>{typeBadge}</span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-saffron-500 transition-colors" />
                      </div>

                      <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                        {item.name || item.title}
                      </h3>

                      <p className="text-xs text-slate-500 line-clamp-2">
                        {item.overview || item.description || item.shortBio || item.city || ''}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : initialQuery ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-base font-bold text-slate-800 dark:text-slate-200">
              No results found matching "{initialQuery}"
            </p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try searching with broader terms like "temple", "Himalayas", "dance", or the name of a state.
            </p>
          </div>
        ) : (
          <div className="text-center py-16 text-xs text-slate-400">
            Type a query in the search bar above to begin searching India.
          </div>
        )}
      </div>
    </div>
  );
};
