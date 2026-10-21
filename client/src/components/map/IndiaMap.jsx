import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import { Link, useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { stateCoordinates, stateCodes } from '../../data/indiaMapData';
import { Compass, MapPin, ExternalLink, Filter, RotateCcw, ArrowRight, Layers } from 'lucide-react';
import { IndiaSvgMap } from './IndiaSvgMap';

// Custom State Pin with 2-Letter Code
const createStateIcon = (code, isUT) => {
  const bg = isUT
    ? 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)'
    : 'linear-gradient(135deg, #FF6F00 0%, #EA580C 100%)';

  return L.divIcon({
    className: 'custom-state-pin',
    html: `<div style="
      background: ${bg};
      color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-weight: 800;
      font-size: 10px;
      letter-spacing: 0.5px;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 2px solid #ffffff;
      box-shadow: 0 3px 8px rgba(0,0,0,0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
    ">${code}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -14],
  });
};

const createDestinationIcon = () => {
  return L.divIcon({
    className: 'custom-dest-marker',
    html: `<div style="
      background-color: #10B981;
      width: 12px;
      height: 12px;
      border-radius: 2px;
      transform: rotate(45deg);
      border: 2px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      cursor: pointer;
    "></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    popupAnchor: [0, -10],
  });
};

// Map controller to reset view
const MapController = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

export const IndiaMap = ({ states = [], destinations = [], height = '550px' }) => {
  const navigate = useNavigate();
  const defaultCenter = [22.5937, 78.9629];
  const defaultZoom = 5;

  const [mapMode, setMapMode] = useState('svg'); // 'svg' | 'leaflet'
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [mapZoom, setMapZoom] = useState(defaultZoom);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all'); // all, state, union_territory
  const [showDestinations, setShowDestinations] = useState(true);

  // Filter states
  const filteredStates = states.filter((st) => {
    const matchesType = selectedType === 'all' || st.type === selectedType;
    const matchesSearch = st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          st.capital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const handleSelectState = (slug) => {
    const coords = stateCoordinates[slug];
    if (coords) {
      setMapCenter([coords.lat, coords.lng]);
      setMapZoom(coords.zoom || 7);
      setMapMode('leaflet');
    }
  };

  const handleResetMap = () => {
    setMapCenter(defaultCenter);
    setMapZoom(defaultZoom);
    setSearchQuery('');
    setSelectedType('all');
  };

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
            <span>🎨 Interactive Vector SVG Map</span>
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
            <span>🛰️ Satellite & GIS Tile Map</span>
          </button>
        </div>

        <span className="hidden sm:inline-block text-xs text-slate-500 dark:text-slate-400">
          Showing all 28 States & 8 Union Territories
        </span>
      </div>

      {/* Conditionally Render SVG Map or Leaflet GIS Map */}
      {mapMode === 'svg' ? (
        <IndiaSvgMap height={height} />
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col lg:flex-row">
          
          {/* Interactive Map Area */}
          <div className="flex-1 relative" style={{ minHeight: height }}>
            
            {/* Info Instruction Banner */}
            <div className="absolute top-4 left-4 z-[400] hidden sm:flex items-center space-x-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-md text-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-saffron-500"></span>
              </span>
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                Click any State/UT pin to open its full guide directly
              </span>
            </div>

            {/* Controls Overlay */}
            <div className="absolute top-4 right-4 z-[400] flex items-center space-x-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
              <label className="flex items-center space-x-1.5 cursor-pointer text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={showDestinations}
                  onChange={(e) => setShowDestinations(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>Landmarks</span>
              </label>

          <button
            onClick={handleResetMap}
            title="Reset Map View"
            className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 ml-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          scrollWheelZoom={false}
          style={{ width: '100%', height: '100%', minHeight: height }}
        >
          <MapController center={mapCenter} zoom={mapZoom} />
          
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* State Centroid Markers with Click-to-Navigate and Tooltip */}
          {states.map((st) => {
            const coords = stateCoordinates[st.slug];
            if (!coords) return null;
            const isUT = st.type === 'union_territory';
            const code = stateCodes[st.slug] || st.name.slice(0, 2).toUpperCase();

            return (
              <Marker
                key={st.slug}
                position={[coords.lat, coords.lng]}
                icon={createStateIcon(code, isUT)}
                eventHandlers={{
                  click: () => {
                    navigate(`/states/${st.slug}`);
                  },
                }}
              >
                <Tooltip direction="top" offset={[0, -14]} opacity={0.95}>
                  <div className="p-1 text-center font-sans">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-bold text-xs text-slate-900">{st.name}</span>
                      <span className={`text-[9px] px-1 py-0.2 rounded font-bold uppercase ${isUT ? 'bg-amber-100 text-amber-800' : 'bg-orange-100 text-orange-800'}`}>
                        {code}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600">Capital: <strong>{st.capital}</strong></div>
                    <div className="text-[10px] text-saffron-600 font-semibold mt-1 flex items-center justify-center gap-0.5">
                      <span>Click to Open Page</span> →
                    </div>
                  </div>
                </Tooltip>
                <Popup>
                  <div className="p-1 max-w-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${isUT ? 'bg-amber-100 text-amber-800' : 'bg-saffron-100 text-saffron-800'}`}>
                        {isUT ? 'Union Territory' : 'State'}
                      </span>
                      <span className="text-[10px] text-slate-500">{st.region} India</span>
                    </div>

                    <h4 className="font-bold text-base text-slate-900 dark:text-slate-100">{st.name}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300"><strong>Capital:</strong> {st.capital}</p>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{st.overview}</p>

                    <Link
                      to={`/states/${st.slug}`}
                      className="block text-center w-full py-1.5 px-3 rounded-lg text-xs font-semibold bg-saffron-500 text-white hover:bg-saffron-600 transition-colors shadow-sm"
                    >
                      Open Full Profile →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {/* Tourist Place Markers */}
          {showDestinations &&
            destinations.map((dest) => {
              if (!dest.coordinates?.lat || !dest.coordinates?.lng) return null;
              return (
                <Marker
                  key={dest.slug}
                  position={[dest.coordinates.lat, dest.coordinates.lng]}
                  icon={createDestinationIcon()}
                  eventHandlers={{
                    click: () => {
                      navigate(`/destinations/${dest.slug}`);
                    },
                  }}
                >
                  <Tooltip direction="top" offset={[0, -10]}>
                    <div className="text-xs font-sans">
                      <strong className="text-emerald-700">{dest.name}</strong> ({dest.category})
                      <div className="text-[10px] text-slate-500">Click to view landmark</div>
                    </div>
                  </Tooltip>
                  <Popup>
                    <div className="p-1 max-w-xs space-y-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                        {dest.category}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900">{dest.name}</h4>
                      <p className="text-xs text-slate-600">{dest.city ? `${dest.city}, ` : ''}{dest.stateName}</p>
                      <Link
                        to={`/destinations/${dest.slug}`}
                        className="text-xs font-semibold text-saffron-600 hover:underline inline-block pt-1"
                      >
                        Explore Landmark →
                      </Link>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
        </MapContainer>
      </div>

      {/* Accessible Searchable Companion Sidebar */}
      <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 p-4 flex flex-col h-[550px]">
        <div className="space-y-3 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center space-x-1.5">
              <Compass className="w-4 h-4 text-saffron-500" />
              <span>Territory Directory</span>
            </h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
              {filteredStates.length} / 36
            </span>
          </div>

          {/* Search box */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search state or capital..."
            className="w-full px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-saffron-500"
          />

          {/* Filter pills */}
          <div className="flex gap-1.5 text-xs">
            <button
              onClick={() => setSelectedType('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                selectedType === 'all'
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              All (36)
            </button>
            <button
              onClick={() => setSelectedType('state')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                selectedType === 'state'
                  ? 'bg-saffron-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              States (28)
            </button>
            <button
              onClick={() => setSelectedType('union_territory')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                selectedType === 'union_territory'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              UTs (8)
            </button>
          </div>
        </div>

        {/* Scrollable list of states */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pt-3 pr-1">
          {filteredStates.map((st) => {
            const code = stateCodes[st.slug] || st.name.slice(0, 2).toUpperCase();
            return (
              <div
                key={st.slug}
                onClick={() => navigate(`/states/${st.slug}`)}
                className="p-2.5 rounded-xl hover:bg-saffron-50/60 dark:hover:bg-slate-800/80 cursor-pointer border border-transparent hover:border-saffron-200 dark:hover:border-slate-700 transition-all flex items-center justify-between group"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-5 h-5 rounded-md bg-saffron-100 dark:bg-saffron-950/60 text-saffron-700 dark:text-saffron-400 font-bold text-[10px] flex items-center justify-center">
                      {code}
                    </span>
                    <span className="font-semibold text-xs text-slate-900 dark:text-slate-100 group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                      {st.name}
                    </span>
                    {st.type === 'union_territory' && (
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-semibold uppercase">
                        UT
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Capital: {st.capital}</p>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectState(st.slug);
                    }}
                    title="Center on map"
                    className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <Compass className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-semibold text-saffron-600 flex items-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}

          {filteredStates.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-500">
              No matching states or territories found.
            </div>
          )}
        </div>
      </div>
    </div>
  )}
</div>
);
};
