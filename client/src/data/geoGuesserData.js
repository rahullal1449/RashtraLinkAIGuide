/**
 * Curated challenge dataset for Geo-Guesser: India Edition
 * Covers UNESCO World Heritage sites, natural wonders, state silhouettes, and cultural clues
 */

export const GEO_CHALLENGES = [
  // 1. Taj Mahal
  {
    id: 'geo-1',
    type: 'photo',
    title: 'Iconic White Marble Monument of Eternal Love',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Taj_Mahal_%28Edited%29.jpeg?width=1000',
    hint: 'Located on the banks of Yamuna River, built by Mughal Emperor Shah Jahan.',
    targetStateSlug: 'uttar-pradesh',
    targetStateName: 'Uttar Pradesh',
    fact: 'The Taj Mahal was designated as a UNESCO World Heritage Site in 1983 and attracts millions of global visitors annually in Agra.',
    category: 'Heritage'
  },
  // 2. Charminar
  {
    id: 'geo-2',
    type: 'photo',
    title: 'Historic Four-Minaret Mosque and Monument',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charminar_Hyderabad_1.jpg?width=1000',
    hint: 'Built in 1591 by Muhammad Quli Qutb Shah in the City of Pearls.',
    targetStateSlug: 'telangana',
    targetStateName: 'Telangana',
    fact: 'Charminar stands in the heart of Hyderabad on the east bank of the Musi River, surrounded by the bustling Laad Bazaar.',
    category: 'Architecture'
  },
  // 3. Golden Temple (Harmandir Sahib)
  {
    id: 'geo-3',
    type: 'photo',
    title: 'The Sacred Golden Sanctum Surrounded by Amrit Sarovar',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Golden_Temple_of_Amrithsar_7.jpg?width=1000',
    hint: 'Founded by Guru Ram Das Ji, home to the largest free community kitchen (Langar) in the world.',
    targetStateSlug: 'punjab',
    targetStateName: 'Punjab',
    fact: 'Sri Harmandir Sahib in Amritsar serves wholesome free meals to over 100,000 visitors every day regardless of religion or caste.',
    category: 'Spiritual'
  },
  // 4. Hampi Stone Chariot
  {
    id: 'geo-4',
    type: 'photo',
    title: 'Surreal Granite Boulders & 16th-Century Stone Chariot',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg?width=1000',
    hint: 'Ancient capital of the Vijayanagara Empire along the Tungabhadra River.',
    targetStateSlug: 'karnataka',
    targetStateName: 'Karnataka',
    fact: 'The iconic Stone Chariot inside the Vittala Temple complex is actually a shrine dedicated to Garuda, the vahana of Lord Vishnu.',
    category: 'Heritage'
  },
  // 5. Backwaters of Alleppey
  {
    id: 'geo-5',
    type: 'photo',
    title: 'Serene Palm-Fringed Backwaters & Kettuvallam Houseboats',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Alappuzha_Boat_Beauty_W.jpg?width=1000',
    hint: 'Often celebrated as "God’s Own Country" in Southwestern India.',
    targetStateSlug: 'kerala',
    targetStateName: 'Kerala',
    fact: 'Kerala’s backwaters are a unique labyrinth of brackish lagoons, lakes, and canals parallel to the Arabian Sea coast.',
    category: 'Nature'
  },
  // 6. Hawa Mahal
  {
    id: 'geo-6',
    type: 'photo',
    title: 'Palace of Winds with 953 Intricately Carved Jharokhas',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg?width=1000',
    hint: 'Located in the famous "Pink City", built from red and pink sandstone in 1799.',
    targetStateSlug: 'rajasthan',
    targetStateName: 'Rajasthan',
    fact: 'Hawa Mahal was engineered with a honeycomb design so gentle mountain breezes could cool the inner chambers in desert summers.',
    category: 'Heritage'
  },
  // 7. Gateway of India
  {
    id: 'geo-7',
    type: 'photo',
    title: 'Indo-Saracenic Arch Overlooking the Arabian Sea Harbor',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mumbai_03-2016_30_Gateway_of_India.jpg?width=1000',
    hint: 'Erected to commemorate the 1911 royal landing of King George V in India’s financial capital.',
    targetStateSlug: 'maharashtra',
    targetStateName: 'Maharashtra',
    fact: 'The Gateway of India in Mumbai was also the symbolic exit point from which the last British regiment departed in 1948.',
    category: 'Monuments'
  },
  // 8. One-Horned Rhino in Kaziranga
  {
    id: 'geo-8',
    type: 'photo',
    title: 'World Haven for the Endangered One-Horned Rhinoceros',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beauty_of_Kaziranga_National_Park.jpg?width=1000',
    hint: 'Dense elephant-grass wetlands nestled in the Brahmaputra River valley.',
    targetStateSlug: 'assam',
    targetStateName: 'Assam',
    fact: 'Kaziranga National Park hosts over 70% of the world’s entire wild population of the Great Indian One-Horned Rhinoceros.',
    category: 'Wildlife'
  },
  // 9. Konark Sun Temple
  {
    id: 'geo-9',
    type: 'photo',
    title: '13th-Century Monumental Colossal Sun Chariot with 24 Wheels',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Konarka_Temple.jpg?width=1000',
    hint: 'Built by King Narasimhadeva I on the Bay of Bengal coastline.',
    targetStateSlug: 'odisha',
    targetStateName: 'Odisha',
    fact: 'The 24 wheels of the Konark Sun Temple function as sophisticated sundials calculating time accurately down to minutes.',
    category: 'Heritage'
  },
  // 10. Victoria Memorial
  {
    id: 'geo-10',
    type: 'photo',
    title: 'Opulent White Makrana Marble Memorial on the Hooghly Plains',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Victoria_Memorial_situated_in_Kolkata.jpg?width=1000',
    hint: 'Located on the Maidan in the cultural "City of Joy".',
    targetStateSlug: 'west-bengal',
    targetStateName: 'West Bengal',
    fact: 'Victoria Memorial in Kolkata is illuminated by magnificent landscaped gardens and houses rare oil paintings of the colonial era.',
    category: 'Monuments'
  },
  // 11. Pangong Tso Lake
  {
    id: 'geo-11',
    type: 'photo',
    title: 'Endorheic High-Altitude Deep Azure Saltwater Lake',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pangong_Tso_in_Ladakh.jpg?width=1000',
    hint: 'Perched at 4,225 meters altitude in the rugged Trans-Himalayas.',
    targetStateSlug: 'ladakh',
    targetStateName: 'Ladakh',
    fact: 'Pangong Tso changes colors from emerald turquoise to deep sapphire blue throughout the day and completely freezes in winter.',
    category: 'Nature'
  },
  // 12. Cellular Jail (Kala Pani)
  {
    id: 'geo-12',
    type: 'photo',
    title: 'Historic Colonial Solitary Prison & National Freedom Memorial',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Front_View_of_Cellular_Jail%2C_Port_Blair.JPG?width=1000',
    hint: 'Located in Port Blair (Sri Vijaya Puram) across the Bay of Bengal.',
    targetStateSlug: 'andaman-and-nicobar-islands',
    targetStateName: 'Andaman and Nicobar Islands',
    fact: 'Cellular Jail had seven radial wings with 698 solitary cells engineered to prevent any communication between freedom fighters.',
    category: 'History'
  },
  // 13. Khajuraho Temples
  {
    id: 'geo-13',
    type: 'photo',
    title: 'Nagara-Style Sandstone Temples Celebrated for Sensual Sculptures',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/1_Khajuraho.jpg?width=1000',
    hint: 'Built by the Chandela dynasty between 950 and 1050 CE in the heart of India.',
    targetStateSlug: 'madhya-pradesh',
    targetStateName: 'Madhya Pradesh',
    fact: 'Only about 20 of the original 85 Khajuraho temples have survived, including the monumental Kandariya Mahadeva temple.',
    category: 'Heritage'
  },
  // 14. Meenakshi Amman Temple
  {
    id: 'geo-14',
    type: 'photo',
    title: 'Dravidian Gopurams Towering with Thousands of Colourful Sculptures',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg?width=1000',
    hint: 'Historic temple city located along the Vaigai River in southern India.',
    targetStateSlug: 'tamil-nadu',
    targetStateName: 'Tamil Nadu',
    fact: 'Meenakshi Temple in Madurai features 14 majestic gateway towers (Gopurams), the tallest reaching over 52 meters.',
    category: 'Spiritual'
  },
  // 15. Tawang Monastery
  {
    id: 'geo-15',
    type: 'photo',
    title: 'India’s Largest Buddhist Monastery at 3,000 Meters Altitude',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/TawangMonastery.jpg?width=1000',
    hint: 'Founded in 1680 in the Land of Dawn-Lit Mountains near the border of Bhutan and Tibet.',
    targetStateSlug: 'arunachal-pradesh',
    targetStateName: 'Arunachal Pradesh',
    fact: 'Tawang Monastery preserves precious 17th-century Buddhist manuscripts and an imposing 8-meter gilded Buddha statue.',
    category: 'Spiritual'
  },
  // 16. State Silhouette: Gujarat
  {
    id: 'geo-16',
    type: 'silhouette',
    title: 'Guess the State by its Coastline and Peninsular Shape',
    imageUrl: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    hint: 'Has the longest sea coastline (1,600 km) in India and the White Rann of Kutch.',
    targetStateSlug: 'gujarat',
    targetStateName: 'Gujarat',
    fact: 'Gujarat’s unique coastline includes the Gulf of Kutch and Gulf of Khambhat, framing the Kathiawar peninsula.',
    category: 'Geography'
  },
  // 17. Clue Challenge: Panchkula & Pinjore Gardens
  {
    id: 'geo-17',
    type: 'clue',
    title: 'Mata Mansa Devi Temple, Pinjore Gardens, and Morni Hills',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cyber_City_View.jpg?width=1000',
    hint: 'Agricultural powerhouse surrounding the National Capital on three sides; home to Kurukshetra.',
    targetStateSlug: 'haryana',
    targetStateName: 'Haryana',
    fact: 'Haryana’s Panchkula district forms part of the Chandigarh Tricity and holds the state’s sole hill station in the Shivaliks.',
    category: 'Culture'
  },
  // 18. Clue Challenge: Living Root Bridges
  {
    id: 'geo-18',
    type: 'photo',
    title: 'Bio-Engineered Living Root Bridges Trained Across Torrential Streams',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Living_root_bridges%2C_Nongriat_village%2C_Meghalaya2.jpg?width=1000',
    hint: 'Known as the "Abode of Clouds", home to the wettest inhabited places on Earth.',
    targetStateSlug: 'meghalaya',
    targetStateName: 'Meghalaya',
    fact: 'Khasi and Jaintia villagers guide the aerial roots of Ficus elastica trees through hollowed betel nut trunks over decades to build bridges.',
    category: 'Nature'
  },
  // 19. Great Stupa at Sanchi
  {
    id: 'geo-19',
    type: 'photo',
    title: 'Ashokan Buddhist Hemispherical Stone Dome with Torana Gateways',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/1_Khajuraho.jpg?width=1000',
    hint: 'Oldest stone structure in India commissioned by Emperor Ashoka in the 3rd century BCE.',
    targetStateSlug: 'madhya-pradesh',
    targetStateName: 'Madhya Pradesh',
    fact: 'The four ornate carved Torana gateways at Sanchi depict Jataka tales narrating the previous lives of the Buddha.',
    category: 'Heritage'
  },
  // 20. Hornbill Festival
  {
    id: 'geo-20',
    type: 'photo',
    title: 'The Great Festival of Festivals Celebrating 17 Indigenous Tribes',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hornbill_Festival%2CNagaland.jpg?width=1000',
    hint: 'Held annually in December at Kisama Heritage Village near Kohima.',
    targetStateSlug: 'nagaland',
    targetStateName: 'Nagaland',
    fact: 'The Hornbill Festival unites Nagaland’s warrior tribes in traditional attire, log drum rhythms, archery, and tribal dances.',
    category: 'Culture'
  }
];
