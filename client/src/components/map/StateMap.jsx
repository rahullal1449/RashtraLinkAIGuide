import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { stateCoordinates } from '../../data/indiaMapData';
import {
  MapPin,
  Landmark,
  Compass,
  Star,
  Trees,
  Waves,
  ExternalLink,
  Layers,
  Sparkles
} from 'lucide-react';
import { StateSvgMap } from './StateSvgMap';

// Custom Map Markers
const createCapitalIcon = () => {
  return L.divIcon({
    className: 'custom-capital-marker',
    html: `
      <div style="
        background: linear-gradient(135deg, #F59E0B, #D97706);
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2.5px solid white;
        box-shadow: 0 4px 8px rgba(0,0,0,0.35);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 11px;
        font-weight: bold;
      ">★</div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14],
  });
};

const createMonumentIcon = (category = 'heritage') => {
  const color = category === 'spiritual' ? '#8B5CF6' : category === 'nature' ? '#10B981' : '#E67E22';
  return L.divIcon({
    className: 'custom-monument-marker',
    html: `
      <div style="
        background: ${color};
        width: 18px;
        height: 18px;
        border-radius: 4px;
        transform: rotate(45deg);
        border: 2px solid white;
        box-shadow: 0 3px 6px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    popupAnchor: [0, -12],
  });
};

const createNatureIcon = () => {
  return L.divIcon({
    className: 'custom-nature-marker',
    html: `
      <div style="
        background: #059669;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 3px 6px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 10px;
      ">🌲</div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12],
  });
};

export const StateMap = ({ state, destinations = [], height = '520px' }) => {
  const coords = stateCoordinates[state.slug] || { lat: 20.5937, lng: 78.9629, zoom: 7 };
  const [mapMode, setMapMode] = useState('svg'); // 'svg' | 'leaflet'
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'capital' | 'heritage' | 'nature'

  // Approximate capital coordinates near state center if not explicitly specified
  const capitalLat = coords.lat + 0.15;
  const capitalLng = coords.lng + 0.15;

  // Prepare map items
  const capitalItem = {
    name: `${state.capital} (Administrative Capital)`,
    city: state.capital,
    type: 'capital',
    lat: capitalLat,
    lng: capitalLng,
    description: `Official administrative capital and seat of government for ${state.name}.`
  };

  // Assign coordinates to destinations if missing, by spreading them around state centroid
  const destinationItems = destinations.map((d, index) => {
    let lat = d.coordinates?.lat;
    let lng = d.coordinates?.lng;

    if (!lat || !lng || (lat === 0 && lng === 0)) {
      // Deterministic geometric offset around center
      const angle = (index * (360 / Math.max(destinations.length, 1))) * (Math.PI / 180);
      const distance = 0.35 + (index % 3) * 0.25;
      lat = coords.lat + Math.sin(angle) * distance;
      lng = coords.lng + Math.cos(angle) * distance;
    }

    return {
      ...d,
      lat,
      lng,
      type: 'destination'
    };
  });

  return (
    <div className="space-y-4">
      {/* Map Mode Selector Toggle */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMapMode('svg')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              mapMode === 'svg'
                ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>🎨 Regional Vector SVG Map</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20 font-bold">Fast & Offline</span>
          </button>
          <button
            onClick={() => setMapMode('leaflet')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              mapMode === 'leaflet'
                ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>🛰️ GIS Satellite & Leaflet Map</span>
          </button>
        </div>

        <span className="hidden sm:inline-block text-xs text-slate-500 dark:text-slate-400">
          Centroid: {coords.lat.toFixed(2)}° N, {coords.lng.toFixed(2)}° E
        </span>
      </div>

      {mapMode === 'svg' ? (
        <StateSvgMap state={state} destinations={destinations} height={height} />
      ) : (
        <div className="space-y-4">
          {/* Map Control Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center space-x-2">
                <Compass className="w-4 h-4 text-saffron-500" />
                <span>Interactive GIS Map of {state.name}</span>
              </h4>
              <p className="text-[11px] text-slate-500">
                Center: {coords.lat.toFixed(2)}° N, {coords.lng.toFixed(2)}° E • Capital, heritage sites & landmarks
              </p>
            </div>

            {/* Legend Filters */}
        <div className="flex items-center space-x-1 text-xs">
          {[
            { id: 'all', label: 'All Markers' },
            { id: 'capital', label: '★ Capital' },
            { id: 'heritage', label: 'Landmarks' }
          ].map((flt) => (
            <button
              key={flt.id}
              onClick={() => setActiveFilter(flt.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                activeFilter === flt.id
                  ? 'bg-navy-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {flt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Frame */}
      <div
        className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm"
        style={{ height }}
      >
        <MapContainer
          center={[coords.lat, coords.lng]}
          zoom={coords.zoom}
          scrollWheelZoom={false}
          className="w-full h-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Capital Marker */}
          {(activeFilter === 'all' || activeFilter === 'capital') && (
            <Marker position={[capitalItem.lat, capitalItem.lng]} icon={createCapitalIcon()}>
              <Popup className="custom-popup">
                <div className="p-1 space-y-1.5 max-w-[220px]">
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-800">
                      Capital City
                    </span>
                  </div>
                  <h5 className="font-bold text-slate-900 text-sm">{capitalItem.name}</h5>
                  <p className="text-xs text-slate-600">{capitalItem.description}</p>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Tourist Destination Markers */}
          {(activeFilter === 'all' || activeFilter === 'heritage') &&
            destinationItems.map((dest, idx) => (
              <Marker
                key={dest._id || idx}
                position={[dest.lat, dest.lng]}
                icon={createMonumentIcon(dest.category)}
              >
                <Popup className="custom-popup">
                  <div className="p-1 space-y-2 max-w-[240px]">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                        {dest.category || 'Landmark'}
                      </span>
                      {dest.city && <span className="text-[10px] text-slate-400">{dest.city}</span>}
                    </div>

                    <h5 className="font-bold text-slate-900 text-sm">{dest.name}</h5>
                    <p className="text-xs text-slate-600 line-clamp-2">{dest.description}</p>

                    {dest.slug && (
                      <Link
                        to={`/destinations/${dest.slug}`}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-navy-600 hover:underline pt-1"
                      >
                        <span>View Details</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
        </MapContainer>

        {/* Legend Overlay at Bottom Left */}
        <div className="absolute bottom-4 left-4 z-[400] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md text-xs space-y-1.5 pointer-events-auto">
          <span className="font-bold text-[10px] uppercase text-slate-400 tracking-wider block">
            Map Legend
          </span>
          <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span>Administrative Capital ({state.capital})</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
            <span className="w-2.5 h-2.5 bg-emerald-500 rotate-45 inline-block" />
            <span>Monuments & Heritage ({destinations.length} Marked)</span>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
);
};
