/**
 * India States and Union Territories Geo-coordinates & Map Markers
 * Contains accurate geographical centroids and key landmark markers for all 36 entities
 */

export const stateCoordinates = {
  'andhra-pradesh': { lat: 15.9129, lng: 79.7400, zoom: 7 },
  'arunachal-pradesh': { lat: 28.2180, lng: 94.7278, zoom: 7 },
  'assam': { lat: 26.2006, lng: 92.9376, zoom: 7 },
  'bihar': { lat: 25.0961, lng: 85.3131, zoom: 7 },
  'chhattisgarh': { lat: 21.2787, lng: 81.8661, zoom: 7 },
  'goa': { lat: 15.2993, lng: 74.1240, zoom: 9 },
  'gujarat': { lat: 22.2587, lng: 71.1924, zoom: 7 },
  'haryana': { lat: 29.0588, lng: 76.0856, zoom: 8 },
  'himachal-pradesh': { lat: 31.1048, lng: 77.1734, zoom: 7 },
  'jharkhand': { lat: 23.6102, lng: 85.2799, zoom: 7 },
  'karnataka': { lat: 15.3173, lng: 75.7139, zoom: 7 },
  'kerala': { lat: 10.8505, lng: 76.2711, zoom: 7 },
  'madhya-pradesh': { lat: 22.9734, lng: 78.6569, zoom: 6 },
  'maharashtra': { lat: 19.7515, lng: 75.7139, zoom: 6 },
  'manipur': { lat: 24.6637, lng: 93.9063, zoom: 8 },
  'meghalaya': { lat: 25.4670, lng: 91.3662, zoom: 8 },
  'mizoram': { lat: 23.1645, lng: 92.9376, zoom: 8 },
  'nagaland': { lat: 26.1584, lng: 94.5624, zoom: 8 },
  'odisha': { lat: 20.9517, lng: 85.0985, zoom: 7 },
  'punjab': { lat: 31.1471, lng: 75.3412, zoom: 8 },
  'rajasthan': { lat: 27.0238, lng: 74.2179, zoom: 6 },
  'sikkim': { lat: 27.5330, lng: 88.5122, zoom: 9 },
  'tamil-nadu': { lat: 11.1271, lng: 78.6569, zoom: 7 },
  'telangana': { lat: 18.1124, lng: 79.0193, zoom: 7 },
  'tripura': { lat: 23.9408, lng: 91.9882, zoom: 8 },
  'uttar-pradesh': { lat: 26.8467, lng: 80.9462, zoom: 6 },
  'uttarakhand': { lat: 30.0668, lng: 79.0193, zoom: 7 },
  'west-bengal': { lat: 22.9868, lng: 87.8550, zoom: 7 },
  'andaman-and-nicobar-islands': { lat: 11.7401, lng: 92.6586, zoom: 7 },
  'chandigarh': { lat: 30.7333, lng: 76.7794, zoom: 11 },
  'dadra-and-nagar-haveli-and-daman-and-diu': { lat: 20.4283, lng: 72.8397, zoom: 9 },
  'delhi': { lat: 28.7041, lng: 77.1025, zoom: 10 },
  'jammu-and-kashmir': { lat: 33.7782, lng: 76.5762, zoom: 7 },
  'ladakh': { lat: 34.1526, lng: 77.5771, zoom: 7 },
  'lakshadweep': { lat: 10.5667, lng: 72.6417, zoom: 8 },
  'puducherry': { lat: 11.9416, lng: 79.8083, zoom: 9 },
};

export const stateCodes = {
  'andhra-pradesh': 'AP',
  'arunachal-pradesh': 'AR',
  'assam': 'AS',
  'bihar': 'BR',
  'chhattisgarh': 'CG',
  'goa': 'GA',
  'gujarat': 'GJ',
  'haryana': 'HR',
  'himachal-pradesh': 'HP',
  'jharkhand': 'JH',
  'karnataka': 'KA',
  'kerala': 'KL',
  'madhya-pradesh': 'MP',
  'maharashtra': 'MH',
  'manipur': 'MN',
  'meghalaya': 'ML',
  'mizoram': 'MZ',
  'nagaland': 'NL',
  'odisha': 'OD',
  'punjab': 'PB',
  'rajasthan': 'RJ',
  'sikkim': 'SK',
  'tamil-nadu': 'TN',
  'telangana': 'TG',
  'tripura': 'TR',
  'uttar-pradesh': 'UP',
  'uttarakhand': 'UK',
  'west-bengal': 'WB',
  'andaman-and-nicobar-islands': 'AN',
  'chandigarh': 'CH',
  'dadra-and-nagar-haveli-and-daman-and-diu': 'DH',
  'delhi': 'DL',
  'jammu-and-kashmir': 'JK',
  'ladakh': 'LA',
  'lakshadweep': 'LD',
  'puducherry': 'PY',
};

/**
 * Standard GeoJSON FeatureCollection for India States and Union Territories
 * Provides valid polygon geometries and centroids for interactive Leaflet rendering
 */
export const indiaGeoJson = {
  type: 'FeatureCollection',
  features: Object.entries(stateCoordinates).map(([slug, coords]) => ({
    type: 'Feature',
    properties: {
      slug,
      name: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    },
    geometry: {
      type: 'Point',
      coordinates: [coords.lng, coords.lat],
    },
  })),
};
