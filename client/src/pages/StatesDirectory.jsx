import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import { StateCard } from '../components/common/StateCard';
import { IndiaMap } from '../components/map/IndiaMap';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { Search, Filter, ArrowUpDown, Compass, CheckCircle, LayoutGrid, Map as MapIcon } from 'lucide-react';

export const StatesDirectory = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);

  const initialType = searchParams.get('type') || 'all';
  const initialRegion = searchParams.get('region') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const initialSort = searchParams.get('sort') || 'name';

  const [selectedType, setSelectedType] = useState(initialType);
  const [selectedRegion, setSelectedRegion] = useState(initialRegion);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState(initialSort);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  useEffect(() => {
    const fetchStates = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedType !== 'all') queryParams.append('type', selectedType);
        if (selectedRegion !== 'all') queryParams.append('region', selectedRegion);
        if (searchQuery.trim()) queryParams.append('search', searchQuery.trim());
        if (sortBy) queryParams.append('sort', sortBy);

        const response = await api.get(`/states?${queryParams.toString()}`);
        if (response.success) {
          setStates(response.data || []);
        }
      } catch (err) {
        console.error('Failed to fetch states directory:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStates();
  }, [selectedType, selectedRegion, searchQuery, sortBy]);

  const regions = ['all', 'North', 'South', 'East', 'West', 'Central', 'Northeast'];

  const handleResetFilters = () => {
    setSelectedType('all');
    setSelectedRegion('all');
    setSearchQuery('');
    setSortBy('name');
  };

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'States & Union Territories' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>National Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            States and Union Territories of India
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Discover comprehensive official profiles for all 28 States and 8 Union Territories covering geography, capitals, historical timelines, traditional dances, festivals, cuisine, and economy.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search state name or capital..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
              />
            </div>

            {/* Classification Toggle */}
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs">
              <button
                onClick={() => setSelectedType('all')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  selectedType === 'all'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                All (36)
              </button>
              <button
                onClick={() => setSelectedType('state')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  selectedType === 'state'
                    ? 'bg-saffron-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                States (28)
              </button>
              <button
                onClick={() => setSelectedType('union_territory')}
                className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                  selectedType === 'union_territory'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                UTs (8)
              </button>
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center space-x-2">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
              >
                <option value="name">Sort by Name (A-Z)</option>
                <option value="area">Sort by Area (Largest first)</option>
                <option value="population">Sort by Population (Highest first)</option>
                <option value="literacy">Sort by Literacy Rate (Highest first)</option>
              </select>
            </div>
          </div>

          {/* Region Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <span className="text-slate-400 mr-2 font-medium">Region:</span>
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  selectedRegion === reg
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {reg === 'all' ? 'All Regions' : `${reg} India`}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count & View Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center space-x-3">
            <span>Showing <strong>{states.length}</strong> territories</span>
            {(selectedType !== 'all' || selectedRegion !== 'all' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="text-saffron-600 dark:text-saffron-400 hover:underline font-medium"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-xl font-semibold flex items-center space-x-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-navy-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-xl font-semibold flex items-center space-x-1.5 transition ${
                viewMode === 'map'
                  ? 'bg-navy-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Interactive India Map</span>
            </button>
          </div>
        </div>

        {/* Directory Content: Grid or Interactive Map */}
        {loading ? (
          <LoadingSpinner text="Loading states directory..." />
        ) : viewMode === 'map' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200 text-xs flex items-center justify-between">
              <span>
                🗺️ <strong>All 28 States and 8 Union Territories Map:</strong> Click any pin or territory on the map to explore its dedicated profile.
              </span>
            </div>
            <IndiaMap states={states} height="650px" />
          </div>
        ) : states.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {states.map((st) => (
              <StateCard key={st.slug} state={st} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
              No matching states or territories found.
            </p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search query, selecting "All Regions", or resetting your filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-saffron-500 text-white hover:bg-saffron-600 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
