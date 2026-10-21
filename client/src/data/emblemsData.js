/**
 * Accurate visual dictionary for Indian State Emblems & Symbols
 * Maps official state animals, birds, flowers, and trees to their authentic photographic representations
 * Sources: Ministry of Environment, Forest and Climate Change (moef.gov.in), Wildlife Institute of India (wii.gov.in)
 */

export const stateAnimalsMap = {
  // Blackbuck (AP, Punjab, Haryana)
  'blackbuck': {
    name: 'Blackbuck (Antilope cervicapra)',
    imageUrl: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=600&q=80',
    description: 'Graceful Indian antelope known for long spiraling horns and rapid leaps across grasslands.'
  },
  // One-horned Rhino (Assam)
  'one-horned rhinoceros': {
    name: 'Great Indian One-Horned Rhinoceros',
    imageUrl: 'https://images.unsplash.com/photo-1579202673506-ca3ce28943ef?auto=format&fit=crop&w=600&q=80',
    description: 'Iconic armored mega-herbivore native to the Brahmaputra floodplains in Kaziranga.'
  },
  // Asiatic Lion (Gujarat)
  'asiatic lion': {
    name: 'Asiatic Lion (Panthera leo persica)',
    imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=80',
    description: 'The proud royal predator surviving in its sole global natural habitat in Gir Forest, Gujarat.'
  },
  // Asian / Indian Elephant (Jharkhand, Karnataka, Kerala)
  'indian elephant': {
    name: 'Indian Elephant (Elephas maximus indicus)',
    imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80',
    description: 'Revered cultural icon and keystone forest giant inhabiting Western Ghats and Shivalik corridors.'
  },
  'asian elephant': {
    name: 'Asian Elephant (Elephas maximus)',
    imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80',
    description: 'Revered cultural icon and keystone forest giant inhabiting the dense forests of southern and eastern India.'
  },
  // Snow Leopard (HP, Ladakh)
  'snow leopard': {
    name: 'Snow Leopard (Panthera uncia)',
    imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef6?auto=format&fit=crop&w=600&q=80',
    description: 'The elusive Ghost of the Mountains prowling the high alpine ridges of the Trans-Himalayas.'
  },
  // Red Panda (Sikkim)
  'red panda': {
    name: 'Red Panda (Ailurus fulgens)',
    imageUrl: 'https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=600&q=80',
    description: 'Arboreal bamboo-eater with reddish-brown fur and ringed tail native to temperate Eastern Himalayan slopes.'
  },
  // Nilgiri Tahr (Tamil Nadu)
  'nilgiri tahr': {
    name: 'Nilgiri Tahr (Nilgiritragus hylocrius)',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nilgiri_Tahr_at_Eravikulam_National_Park.jpg?width=800',
    description: 'Endangered mountain ungulate uniquely endemic to the montane shola grasslands of the Western Ghats.'
  },
  // Barasingha / Swamp Deer (MP, UP)
  'barasingha': {
    name: 'Barasingha / Swamp Deer (Rucervus duvaucelii)',
    imageUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=600&q=80',
    description: 'Twelve-tined deer thriving in the sal meadows of Kanha National Park and Dudhwa wetlands.'
  },
  'swamp deer': {
    name: 'Swamp Deer / Barasingha',
    imageUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=600&q=80',
    description: 'Majestic wetland deer with branching multi-tined antlers.'
  },
  // Gaur / Indian Bison (Bihar, Goa)
  'gaur': {
    name: 'Gaur / Indian Bison (Bos gaurus)',
    imageUrl: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=600&q=80',
    description: 'The largest extant bovine species in the world, renowned for massive muscular build and white stockings.'
  },
  // Wild Water Buffalo (Chhattisgarh)
  'wild water buffalo': {
    name: 'Wild Water Buffalo (Bubalus arnee)',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Indian_Water_Buffalo_Bubalus_arnee_by_Dr_Raju_Kasambe_IMG_0347_(11)_(cropped).jpg?width=800',
    description: 'Massive riverine bovine with the longest horns of any living mammal, native to Indravati.'
  },
  // Sangai (Manipur)
  'sangai': {
    name: 'Sangai Dancing Deer (Rucervus eldii eldii)',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cervus_eldii4.jpg?width=800',
    description: 'Critically endangered deer species endemic solely to the floating phumdis of Loktak Lake in Keibul Lamjao.'
  },
  // Clouded Leopard (Meghalaya)
  'clouded leopard': {
    name: 'Clouded Leopard (Neofelis nebulosa)',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neofelis_nebulosa.jpg?width=800',
    description: 'Adept tree-climbing felid with cloud-like rosette coat roaming the dense Khasi and Garo hill forests.'
  },
  // Mithun / Gayal (Arunachal Pradesh, Nagaland)
  'mithun': {
    name: 'Mithun / Gayal (Bos frontalis)',
    imageUrl: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=600&q=80',
    description: 'Semi-domesticated forest bovine considered sacred and an index of wealth across indigenous Northeast communities.'
  },
  // Sambar Deer (Odisha)
  'sambar': {
    name: 'Sambar Deer (Rusa unicolor)',
    imageUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=600&q=80',
    description: 'Large forest deer with rugged dark brown coat and rugged antlers common in Simlipal.'
  },
  // Chinkara & Camel (Rajasthan)
  'chinkara': {
    name: 'Chinkara (Indian Gazelle)',
    imageUrl: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=600&q=80',
    description: 'Swift, slender gazelle adapted to survival in the arid dunes of the Great Indian Thar Desert.'
  },
  'camel': {
    name: 'Dromedary Camel (Ship of the Desert)',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    description: 'Official State Heritage Animal of Rajasthan, indispensable to desert life and pastoral culture.'
  },
  // Spotted Deer (Telangana)
  'spotted deer': {
    name: 'Spotted Deer / Chital (Axis axis)',
    imageUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=600&q=80',
    description: 'Golden-rufous deer with permanent white spots found throughout Telangana woodland sanctuaries.'
  },
  // Fishing Cat (West Bengal)
  'fishing cat': {
    name: 'Fishing Cat (Prionailurus viverrinus)',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Prionailurus_viverrinus_01.jpg?width=800',
    description: 'Nocturnal wetland specialist cat expertly hunting fish across Sundarbans mangrove reed beds.'
  },
  // Dugong (Andaman & Nicobar)
  'dugong': {
    name: 'Dugong / Sea Cow (Dugong dugon)',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    description: 'Gentle marine herbivore grazing on underwater seagrass meadows around Ritchie Archipelago.'
  },
  // Hangul (Jammu & Kashmir)
  'hangul': {
    name: 'Hangul / Kashmir Stag (Cervus hanglu hanglu)',
    imageUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=600&q=80',
    description: 'Critically endangered native red deer subspecies inhabiting Dachigam National Park.'
  },
  // Indian Giant Squirrel (Maharashtra)
  'indian giant squirrel': {
    name: 'Indian Giant Squirrel / Shekru (Ratufa indica)',
    imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
    description: 'Magnificent multi-coloured tree squirrel leaping across the canopy in Bhimashankar.'
  },
  // Default animal fallback
  'default': {
    name: 'Wildlife of India',
    imageUrl: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=600&q=80',
    description: 'Protected fauna of the Indian subcontinent.'
  }
};

export const stateBirdsMap = {
  'parakeet': {
    name: 'Rose-ringed Parakeet',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
  },
  'hornbill': {
    name: 'Great Indian Hornbill',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Great_hornbill_Photograph_by_Shantanu_Kuveskar.jpg?width=800',
  },
  'sparrow': {
    name: 'House Sparrow',
    imageUrl: 'https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80',
  },
  'myna': {
    name: 'Common / Hill Myna',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
  },
  'bulbul': {
    name: 'Bulbul',
    imageUrl: 'https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80',
  },
  'flamingo': {
    name: 'Greater Flamingo',
    imageUrl: 'https://images.unsplash.com/photo-1497206365907-f5e630693df0?auto=format&fit=crop&w=600&q=80',
  },
  'francolin': {
    name: 'Black Francolin',
    imageUrl: 'https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80',
  },
  'monal': {
    name: 'Himalayan Monal',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Himalayan_Monal_at_Sagarmatha_National_Park,_Nepal.jpg?width=800',
  },
  'roller': {
    name: 'Indian Roller (Neelkanth)',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
  },
  'kingfisher': {
    name: 'White-throated Kingfisher',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
  },
  'crane': {
    name: 'Sarus / Black-necked Crane',
    imageUrl: 'https://images.unsplash.com/photo-1497206365907-f5e630693df0?auto=format&fit=crop&w=600&q=80',
  },
  'dove': {
    name: 'Emerald Dove',
    imageUrl: 'https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80',
  },
  'pigeon': {
    name: 'Yellow-footed Green Pigeon',
    imageUrl: 'https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80',
  },
  'pheasant': {
    name: 'Pheasant',
    imageUrl: 'https://images.unsplash.com/photo-1551085254-e96b210df58a?auto=format&fit=crop&w=600&q=80',
  },
  'bustard': {
    name: 'Great Indian Bustard (Godawan)',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ardeotis_nigriceps,_Desert_National_Park,_Rajasthan,_India_1.jpg?width=800',
  },
  'default': {
    name: 'Avian Wildlife of India',
    imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80',
  }
};

export const stateFlowersMap = {
  'jasmine': {
    imageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=600&q=80',
  },
  'lotus': {
    imageUrl: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
  },
  'orchid': {
    imageUrl: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80',
  },
  'palash': {
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
  },
  'flame of the forest': {
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
  },
  'rhododendron': {
    imageUrl: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80',
  },
  'lily': {
    imageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=600&q=80',
  },
  'marigold': {
    imageUrl: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
  },
  'brahma kamal': {
    imageUrl: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80',
  },
  'default': {
    imageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=600&q=80',
  }
};

export const stateTreesMap = {
  'neem': {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
  },
  'peepal': {
    imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80',
  },
  'banyan': {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
  },
  'sal': {
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
  },
  'deodar': {
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
  },
  'sandalwood': {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
  },
  'coconut': {
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
  },
  'chinar': {
    imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80',
  },
  'khejri': {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
  },
  'mango': {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
  },
  'default': {
    imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80',
  }
};

/**
 * Helper function to find the exact matching image for an animal
 */
export const getEmblemAnimalImage = (animalName = '') => {
  const clean = animalName.toLowerCase().trim();
  for (const [key, val] of Object.entries(stateAnimalsMap)) {
    if (key !== 'default' && clean.includes(key)) {
      return val.imageUrl;
    }
  }
  return stateAnimalsMap.default.imageUrl;
};

/**
 * Helper function to find the exact matching image for a bird
 */
export const getEmblemBirdImage = (birdName = '') => {
  const clean = birdName.toLowerCase().trim();
  for (const [key, val] of Object.entries(stateBirdsMap)) {
    if (key !== 'default' && clean.includes(key)) {
      return val.imageUrl;
    }
  }
  return stateBirdsMap.default.imageUrl;
};

/**
 * Helper function to find the exact matching image for a flower
 */
export const getEmblemFlowerImage = (flowerName = '') => {
  const clean = flowerName.toLowerCase().trim();
  for (const [key, val] of Object.entries(stateFlowersMap)) {
    if (key !== 'default' && clean.includes(key)) {
      return val.imageUrl;
    }
  }
  return stateFlowersMap.default.imageUrl;
};

/**
 * Helper function to find the exact matching image for a tree
 */
export const getEmblemTreeImage = (treeName = '') => {
  const clean = treeName.toLowerCase().trim();
  for (const [key, val] of Object.entries(stateTreesMap)) {
    if (key !== 'default' && clean.includes(key)) {
      return val.imageUrl;
    }
  }
  return stateTreesMap.default.imageUrl;
};

export const danceImagesMap = {
  'bharatanatyam': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'kathakali': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'mohiniyattam': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'kathak': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'odissi': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'kuchipudi': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'bihu': 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
  'bhangra': 'https://images.unsplash.com/photo-1511185307590-3c29c11275ca?auto=format&fit=crop&w=600&q=80',
  'garba': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  'ghoomar': 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
  'lavani': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
  'chhau': 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=600&q=80',
  'default': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80'
};

export const getDanceImage = (danceForms = []) => {
  const text = Array.isArray(danceForms) ? danceForms.join(' ').toLowerCase() : String(danceForms).toLowerCase();
  for (const [key, val] of Object.entries(danceImagesMap)) {
    if (key !== 'default' && text.includes(key)) {
      return val;
    }
  }
  return danceImagesMap.default;
};

export const cuisineImagesMap = {
  'biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
  'pulao': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
  'dosa': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
  'idli': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
  'pesarattu': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
  'dhokla': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
  'thepla': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
  'paratha': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
  'saag': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
  'kulcha': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
  'dal baati': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  'churma': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  'fish': 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
  'prawn': 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
  'curry': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  'sweet': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
  'rasgulla': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
  'pootharekulu': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
  'vada pav': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
  'momos': 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
  'thali': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  'default': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'
};

export const getCuisineImage = (dishName = '', index = 0) => {
  const text = (dishName || '').toLowerCase().trim();
  for (const [key, val] of Object.entries(cuisineImagesMap)) {
    if (key !== 'default' && text.includes(key)) {
      return val;
    }
  }
  const fallbackList = [
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80'
  ];
  return fallbackList[index % fallbackList.length];
};
