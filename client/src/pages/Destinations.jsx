import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { DestinationCard } from '../components/common/DestinationCard';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { Navigation, Search, Filter } from 'lucide-react';

export const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchDestinations = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory !== 'all') queryParams.append('category', selectedCategory);
        if (searchQuery.trim()) queryParams.append('search', searchQuery.trim());

        const response = await api.get(`/destinations?${queryParams.toString()}`);
        if (response.success) {
          setDestinations(response.data || []);
        }
      } catch (err) {
        console.error('Failed to load destinations:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, [selectedCategory, searchQuery]);

  const categories = ['all', 'heritage', 'nature', 'spiritual', 'adventure', 'cultural'];

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Monuments & Destinations' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            <Navigation className="w-4 h-4" />
            <span>Tourism & Heritage</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Iconic Destinations & Monuments
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Explore India’s UNESCO World Heritage sites, majestic forts, backwaters, sacred shrines, and Himalayan peaks with verified visiting details.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destination or city..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-colors ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {cat === 'all' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Destination Grid */}
        {loading ? (
          <LoadingSpinner text="Loading destinations..." />
        ) : destinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-xs text-slate-500">
            No matching destinations found.
          </div>
        )}
      </div>
    </div>
  );
};
