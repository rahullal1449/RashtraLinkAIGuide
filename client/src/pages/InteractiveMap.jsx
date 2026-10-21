import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { IndiaMap } from '../components/map/IndiaMap';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { Map, Info, Compass } from 'lucide-react';

export const InteractiveMap = () => {
  const [states, setStates] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMapData = async () => {
      try {
        const [statesRes, destsRes] = await Promise.all([
          api.get('/states'),
          api.get('/destinations?limit=100'),
        ]);
        if (statesRes.success) setStates(statesRes.data || []);
        if (destsRes.success) setDestinations(destsRes.data || []);
      } catch (err) {
        console.error('Failed to load map entities:', err.message);
      } finally {
        setLoading(false);
      }
    };
    loadMapData();
  }, []);

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Interactive Map' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs font-semibold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            <Map className="w-4 h-4" />
            <span>Interactive Cartography</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Interactive India Explorer Map
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Click on any of India's 28 States, 8 Union Territories, or prominent cultural landmarks to inspect capital cities, geographic coordinates, and jump to dedicated verified archives.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading map coordinates and landmarks..." />
        ) : (
          <IndiaMap states={states} destinations={destinations} height="650px" />
        )}

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 flex items-start space-x-2">
          <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
          <p>
            Map data and boundary coordinates adhere to official Survey of India cartographic standards. Markers represent state capitals, union territory secretariats, and iconic UNESCO World Heritage monuments.
          </p>
        </div>
      </div>
    </div>
  );
};
