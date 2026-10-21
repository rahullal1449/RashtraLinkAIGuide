/**
 * Curated prominent cities, districts, and cultural centers across India
 * Sources: District Administrations, Incredible India, Tourism Portals
 */

export const citiesData = [
  // ================= HARYANA =================
  {
    name: 'Panchkula',
    slug: 'panchkula',
    stateName: 'Haryana',
    stateSlug: 'haryana',
    type: 'Planned Satellite City & District Headquarters',
    region: 'North India',
    district: 'Panchkula',
    aliases: ['panchkula', 'panchkulla', 'panchcula'],
    overview: 'Panchkula is a well-planned satellite city and district headquarters in Haryana, situated on the picturesque foothills of the Shivalik range. Along with Chandigarh and Mohali (SAS Nagar), it forms the renowned "Chandigarh Tricity" metropolitan agglomeration. Panchkula is celebrated for its lush greenery, wide tree-lined boulevards, spiritual landmarks, and outdoor hill escapes.',
    famousFor: 'Mata Mansa Devi Temple, Pinjore Gardens, Morni Hills (Haryana\'s only hill station), Asia\'s largest Cactus Garden, Nada Sahib Gurudwara, and Chandimandir Military Cantonment.',
    attractions: [
      {
        name: 'Mata Mansa Devi Temple',
        type: 'Revered Shakti Peeth',
        description: 'An ancient, holy Hindu shrine dedicated to Goddess Mansa Devi (a form of Shakti). Located in Bilaspur village near Panchkula, it attracts millions of devotees from across India, especially during the biannual Chaitra and Ashwin Navratra melas.'
      },
      {
        name: 'Pinjore Gardens (Yadavindra Gardens)',
        type: '17th-Century Terraced Mughal Gardens',
        description: 'A magnificent 17th-century Mughal-style pleasure garden designed by Nawab Fidai Khan (foster brother of Mughal Emperor Aurangzeb) and later restored by Maharaja Yadavindra Singh of Patiala. Features 7 descending terraces, grand fountains, water channels, and heritage pavilions (Sheesh Mahal, Rang Mahal, Jal Mahal).'
      },
      {
        name: 'Morni Hills & Tikkar Taal',
        type: 'Hill Station & Nature Sanctuary',
        description: 'The sole hill station in Haryana, perched at an altitude of approximately 1,220 meters in the Shivalik foothills. It features dense pine forests, trekking trails, the historic 14th-century Morni Fort, and Tikkar Taal — twin freshwater lakes revered in local folklore.'
      },
      {
        name: 'National Cactus & Succulent Botanical Garden',
        type: 'Botanical Sanctuary',
        description: 'Spanning over 7 acres in Sector 5, Panchkula, this is one of Asia\'s largest outdoor landscaped cactus gardens. It preserves over 3,500 rare and endangered varieties of cacti and succulents from across the globe.'
      },
      {
        name: 'Nada Sahib Gurudwara',
        type: 'Historical Sikh Shrine',
        description: 'Situated on the banks of the Ghaggar-Hakra River, this sacred shrine commemorates Guru Gobind Singh Ji, the tenth Sikh Guru, who rested here with his warrior disciples after his victory in the Battle of Bhangani in 1688.'
      },
      {
        name: 'Chandimandir Cantonment & Temple',
        type: 'Defense Base & Ancient Shrine',
        description: 'Home to the prestigious Headquarters of the Western Command of the Indian Army. Nearby stands the historic Chandi Mandir temple dedicated to Goddess Chandi, from which Chandigarh derives its name.'
      },
      {
        name: 'Kaushalya Dam',
        type: 'Waterbody & Birdwatching',
        description: 'An earth-fill embankment dam constructed on the Kaushalya River (tributary of Ghaggar), providing scenic reservoir views, migratory bird watching in winter, and peaceful lakeside strolls.'
      }
    ],
    geography: 'Nestled against the Shivalik foothill ranges with the Ghaggar, Kaushalya, and Sirsa rivers shaping its fertile valleys and ravines.',
    bestTimeToVisit: 'October to March for city exploration; all year round for Morni Hills.',
    connectivity: 'Located directly on NH-5 (Himalayan Expressway); 5 km from Chandigarh Junction Railway Station and 15 km from Shaheed Bhagat Singh International Airport (IXC).'
  },
  {
    name: 'Gurugram (Gurgaon)',
    slug: 'gurugram',
    stateName: 'Haryana',
    stateSlug: 'haryana',
    type: 'Millennium City & Global IT Hub',
    region: 'North India',
    district: 'Gurugram',
    aliases: ['gurgaon', 'gurugram', 'cyber city'],
    overview: 'Known as the Millennium City of India, Gurugram is India\'s second largest information technology and financial hub. Associated in legend with Guru Dronacharya of the Mahabharata, it has transformed into a futuristic metropolis with glitzy skyscrapers, multinational corporate headquarters, luxury malls, and vibrant nightlife.',
    famousFor: 'Cyber Hub, DLF Cyber City, Sheetla Mata Mandir, Sultanpur National Park, Kingdom of Dreams, and startup headquarters.',
    attractions: [
      {
        name: 'Sultanpur National Park',
        type: 'Ramsar Wetland & Bird Sanctuary',
        description: 'A world-renowned bird haven and Ramsar site hosting over 250 species of resident and migratory winter birds including Siberian cranes, flamingos, and pelicans.'
      },
      {
        name: 'Sheetla Mata Mandir',
        type: 'Ancient Shrine',
        description: 'Historic temple dedicated to Mata Sheetla (Kripa/Lalitha, wife of Guru Dronacharya), attracting pilgrims from Haryana, Delhi, and Rajasthan.'
      },
      {
        name: 'Cyber Hub & Sector 29',
        type: 'Dining & Lifestyle Hub',
        description: 'Premier integrated culinary and entertainment district featuring international eateries, microbreweries, and amphitheaters.'
      }
    ],
    geography: 'Located southwest of New Delhi on the Aravalli range fringe.',
    bestTimeToVisit: 'October to March.',
    connectivity: 'Connected via Delhi Metro Yellow Line, Rapid Metro, NH-48 (Delhi-Jaipur Expressway), and 15 km from Delhi IGI Airport.'
  },
  {
    name: 'Kurukshetra',
    slug: 'kurukshetra',
    stateName: 'Haryana',
    stateSlug: 'haryana',
    type: 'Sacred Historic City',
    region: 'North India',
    district: 'Kurukshetra',
    aliases: ['kurukshetra', 'dharmakshetra', 'thanesar'],
    overview: 'Kurukshetra (Dharmakshetra) is one of the most sacred pilgrimage centers in India. It is the epic battlefield where the 18-day Mahabharata war was fought and where Lord Krishna delivered the timeless spiritual message of the Bhagavad Gita to Arjuna at Jyotisar.',
    famousFor: 'Brahma Sarovar, Jyotisar (Birthplace of Bhagavad Gita), Sheikh Chilli\'s Tomb, Sannihit Sarovar, Krishna Museum, and International Gita Mahotsav.',
    attractions: [
      {
        name: 'Brahma Sarovar',
        type: 'Sacred Water Tank',
        description: 'One of Asia\'s largest man-made sacred water bodies (1,800m by 1,400m). Taking a holy dip here during a solar eclipse is believed to bestow the spiritual merit of performing a thousand Ashvamedha sacrifices.'
      },
      {
        name: 'Jyotisar',
        type: 'Birthplace of Bhagavad Gita',
        description: 'The exact sanctified site where Lord Krishna recited the Bhagavad Gita to Prince Arjuna beneath a sacred Banyan tree before the commencement of the Kurukshetra War.'
      },
      {
        name: 'Sheikh Chilli\'s Tomb',
        type: 'Mughal Architectural Monument',
        description: 'A pearly-white marble tomb of Sufi saint Abd-ur-Rahim (Sheikh Chilli), displaying exquisite Persian architecture, often referred to as the Taj of Haryana.'
      }
    ],
    geography: 'Situated on the sacred Saraswati River plains of northern Haryana.',
    bestTimeToVisit: 'November to March; especially during the International Gita Mahotsav (Nov-Dec).'
  },
  {
    name: 'Panipat',
    slug: 'panipat',
    stateName: 'Haryana',
    stateSlug: 'haryana',
    type: 'Historic Battle City & City of Weavers',
    region: 'North India',
    district: 'Panipat',
    aliases: ['panipat', 'city of weavers'],
    overview: 'Panipat is historically celebrated as the site of three decisive battles (1526, 1556, and 1761) that altered the course of Indian history and shaped the Mughal and Maratha empires. Today, it is recognized globally as the "Textile City" and "Cast-off Capital of the World" for recycling and manufacturing blankets, carpets, and handlooms.',
    famousFor: 'Three Battles of Panipat, Kabuli Bagh Mosque, Ibrahim Lodi\'s Tomb, Hemu\'s Samadhi, Panipat Museum, and handloom textiles.',
    attractions: [
      {
        name: 'Kabuli Bagh Mosque',
        type: 'First Mughal Monument in India',
        description: 'Built by Babur in 1527 to commemorate his victory over Ibrahim Lodi in the First Battle of Panipat.'
      },
      {
        name: 'Ibrahim Lodi\'s Tomb',
        type: 'Historic Sepulchre',
        description: 'The resting place of the last ruler of the Delhi Sultanate who died on the battlefield in 1526.'
      },
      {
        name: 'Kala Amb Memorial',
        type: 'Battle Memorial',
        description: 'Site of the bloody Third Battle of Panipat (1761) fought between the Maratha Empire under Sadashivrao Bhau and Ahmad Shah Durrani of Afghanistan.'
      }
    ],
    geography: 'Located on the historic Grand Trunk Road (NH-44), 90 km north of Delhi.',
    bestTimeToVisit: 'October to March.'
  },
  {
    name: 'Faridabad',
    slug: 'faridabad',
    stateName: 'Haryana',
    stateSlug: 'haryana',
    type: 'Industrial Hub & Heritage City',
    region: 'North India',
    district: 'Faridabad',
    aliases: ['faridabad', 'surajkund'],
    overview: 'Faridabad is the most populous city in Haryana and a premier industrial manufacturing center in the National Capital Region (NCR). Founded in 1607 by Sheikh Farid, it is globally famed for the Surajkund International Crafts Mela.',
    famousFor: 'Surajkund Crafts Fair, Badkhal Lake, Raja Nahar Singh Palace (Ballabhgarh), and heavy manufacturing industries.',
    attractions: [
      {
        name: 'Surajkund Reservoir & Crafts Mela',
        type: 'Ancient Sun Amphitheater & Global Mela',
        description: 'A 10th-century semi-circular stone reservoir built by King Suraj Pal of the Tomar dynasty. Hosts the world\'s largest international crafts fair every February.'
      },
      {
        name: 'Raja Nahar Singh Palace',
        type: '19th-Century Heritage Fort',
        description: 'A magnificent heritage palace in Ballabhgarh showcasing sandstone pavilions, arches, and courtyards, built by the legendary 1857 martyr Raja Nahar Singh.'
      }
    ],
    geography: 'Flanked by the Yamuna River on the east and the Aravalli hills on the west.',
    bestTimeToVisit: 'October to March.'
  },
  {
    name: 'Ambala',
    slug: 'ambala',
    stateName: 'Haryana',
    stateSlug: 'haryana',
    type: 'Twin City & Defense Cantonment',
    region: 'North India',
    district: 'Ambala',
    aliases: ['ambala', 'ambala cantt', 'ambala city'],
    overview: 'Ambala is a major commercial, transportation, and military hub comprising Ambala City and Ambala Cantonment. Famous for its prominent role in the 1857 First War of Independence and home to the frontline Ambala Air Force Station (Rafale squadron base), it produces nearly 40% of India\'s laboratory scientific instruments.',
    famousFor: 'Scientific instruments manufacturing, Ambala Air Force Base, Cloth Market, 1857 Memorial Park, and historic Gurudwaras (Badshahi Bagh, Manji Sahib).',
    attractions: [
      {
        name: '1857 Kranti Udyan Memorial',
        type: 'National Freedom Memorial',
        description: 'A grand 22-acre war memorial commemorating the unsung martyrs who revolted against British rule in Ambala 9 hours before Meerut in May 1857.'
      },
      {
        name: 'Cloth Market of Ambala',
        type: 'Commercial Bazaar',
        description: 'One of the largest wholesale cloth and bridal wear markets in northern India, attracting traders nationwide.'
      }
    ],
    geography: 'Bordered by Punjab to the north and west, located along NH-44 and NH-152.',
    bestTimeToVisit: 'October to March.'
  },

  // ================= UTTAR PRADESH =================
  {
    name: 'Varanasi (Kashi)',
    slug: 'varanasi',
    stateName: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    type: 'Eternal Spiritual City & Cultural Capital',
    region: 'North India',
    district: 'Varanasi',
    aliases: ['varanasi', 'kashi', 'banaras', 'benares'],
    overview: 'Varanasi is among the world\'s oldest continuously inhabited cities and the spiritual capital of India. Located on the sacred crescent bend of River Ganga, it is venerated by Hindus, Buddhists (Sarnath nearby), and Jains as the ultimate city of liberation (Moksha).',
    famousFor: '84 Ganga Ghats, Kashi Vishwanath Jyotirlinga Temple, Evening Ganga Aarti at Dashashwamedh, Sarnath (First Sermon of Buddha), Banarasi Silk Sarees, and Banaras Hindu University (BHU).',
    attractions: [
      {
        name: 'Kashi Vishwanath Corridor & Temple',
        type: 'Sacred Jyotirlinga',
        description: 'The golden-spired temple of Lord Shiva, restored with a grand pilgrim corridor linking the sanctum directly to the Ganga River.'
      },
      {
        name: 'Dashashwamedh & Manikarnika Ghats',
        type: 'Sacred Riverfronts',
        description: 'The vibrant heart of Varanasi, renowned for the synchronized multi-tiered brass lamp Ganga Aarti every twilight, and the eternal sacred cremation ghats.'
      },
      {
        name: 'Sarnath',
        type: 'UNESCO Buddhist Heritage',
        description: 'Just 10 km away, where Gautama Buddha delivered his first sermon (Dhammacakkappavattana Sutta) after attaining enlightenment. Home to Dhamek Stupa and the Lion Capital of Ashoka.'
      }
    ],
    bestTimeToVisit: 'October to March; Dev Deepawali (Kartik Purnima) is spectacular.'
  },
  {
    name: 'Ayodhya',
    slug: 'ayodhya',
    stateName: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    type: 'Sacred Ram Janmabhoomi City',
    region: 'North India',
    district: 'Ayodhya',
    aliases: ['ayodhya', 'saket', 'ram janmabhoomi'],
    overview: 'Ayodhya, situated on the sacred banks of the Sarayu River, is the legendary capital of the Kosala Kingdom and the revered birthplace of Lord Rama. Mentioned extensively in the Ramayana, it has emerged as a premier global cultural and spiritual pilgrimage destination.',
    famousFor: 'Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhavan, Sarayu River Ghats & Aarti, and Diwali Deepotsav (Guinness World Record lamp lighting).',
    attractions: [
      {
        name: 'Shri Ram Janmabhoomi Mandir',
        type: 'Grand Nagara Style Temple',
        description: 'A monumental temple complex constructed with pink Bansi Paharpur sandstone, enshrining Ram Lalla.'
      },
      {
        name: 'Hanuman Garhi',
        type: 'Fortress Temple',
        description: 'A 10th-century four-sided fortress temple perched on a hillock, traditionally visited before entering the Ram Janmabhoomi.'
      },
      {
        name: 'Ram Ki Paidi & Sarayu Ghats',
        type: 'Riverfront Steps',
        description: 'Majestic series of steps on the Sarayu River, glowing with millions of earthen lamps during the annual Deepotsav.'
      }
    ],
    bestTimeToVisit: 'October to March; Diwali and Ram Navami.'
  },
  {
    name: 'Agra',
    slug: 'agra',
    stateName: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    type: 'Mughal Imperial City & Heritage Capital',
    region: 'North India',
    district: 'Agra',
    aliases: ['agra', 'taj nagari'],
    overview: 'Agra was the glorious capital of the Mughal Empire under Akbar, Jahangir, and Shah Jahan. Situated on the Yamuna River, it houses three UNESCO World Heritage Sites and world-famous Mughal architectural wonders.',
    famousFor: 'Taj Mahal (Seven Wonders of the World), Agra Fort, Fatehpur Sikri, Mehtab Bagh, Petha sweet, and marble inlay craftsmanship.',
    attractions: [
      {
        name: 'Taj Mahal',
        type: 'UNESCO World Heritage Site',
        description: 'Shah Jahan\'s ivory-white marble mausoleum for Mumtaz Mahal, renowned for its symmetrical perfection and pietra dura gemstone inlays.'
      },
      {
        name: 'Agra Fort',
        type: 'UNESCO World Heritage Fortress',
        description: 'Massive red sandstone fortified imperial residence of Mughal emperors, containing Jahangir Mahal, Diwan-i-Khas, and Khas Mahal.'
      },
      {
        name: 'Fatehpur Sikri',
        type: 'UNESCO Deserted Imperial Capital',
        description: 'Akbar\'s planned red sandstone royal city, housing the soaring 54-meter Buland Darwaza and the marble tomb of Sufi saint Salim Chishti.'
      }
    ],
    bestTimeToVisit: 'October to March.'
  },

  // ================= RAJASTHAN =================
  {
    name: 'Jaipur',
    slug: 'jaipur',
    stateName: 'Rajasthan',
    stateSlug: 'rajasthan',
    type: 'Pink City & UNESCO World Heritage City',
    region: 'North-West India',
    district: 'Jaipur',
    aliases: ['jaipur', 'pink city'],
    overview: 'Founded in 1727 by astronomer-king Maharaja Sawai Jai Singh II, Jaipur is India\'s first planned city under Vastu Shastra principles. Painted terracotta pink in 1876 to welcome Prince Albert, it forms part of the world-famous Golden Triangle tourist circuit (Delhi-Agra-Jaipur).',
    famousFor: 'Hawa Mahal, Amber Fort, City Palace, Jantar Mantar (UNESCO), Nahargarh Fort, blue pottery, and Johari Bazaar gems.',
    attractions: [
      {
        name: 'Amber (Amer) Palace & Fort',
        type: 'UNESCO Hill Fort',
        description: 'Magnificent palace perched above Maota Lake, famous for Sheesh Mahal (Mirror Palace) and Rajput-Mughal fusion architecture.'
      },
      {
        name: 'Hawa Mahal (Palace of Winds)',
        type: 'Iconic Five-Storey Screen',
        description: 'Built in 1799 with 953 intricately carved jharokhas (latticed windows) allowing royal women to observe street processions without being seen.'
      },
      {
        name: 'Jantar Mantar',
        type: 'UNESCO Astronomical Observatory',
        description: 'A 18th-century collection of 19 architectural astronomical instruments, including the world\'s largest stone sundial (Vrihat Samrat Yantra).'
      }
    ],
    bestTimeToVisit: 'October to March.'
  },
  {
    name: 'Udaipur',
    slug: 'udaipur',
    stateName: 'Rajasthan',
    stateSlug: 'rajasthan',
    type: 'City of Lakes & Venice of the East',
    region: 'North-West India',
    district: 'Udaipur',
    aliases: ['udaipur', 'city of lakes'],
    overview: 'The romantic capital of the historic Kingdom of Mewar, founded in 1559 by Maharana Udai Singh II. Set around a chain of tranquil lakes framed by the purple Aravalli hills, Udaipur is celebrated for floating marble palaces, heroic Rajput valour, and miniature paintings.',
    famousFor: 'City Palace, Lake Pichola, Taj Lake Palace (Jag Niwas), Jag Mandir, Saheliyon-ki-Bari, and Bagore-ki-Haveli.',
    attractions: [
      {
        name: 'City Palace Complex',
        type: 'Royal Palace Complex',
        description: 'Rajasthan\'s largest palace complex on the eastern bank of Lake Pichola, blending Rajasthani and Mughal architectural splendors with peacock courtyards and crystal galleries.'
      },
      {
        name: 'Lake Pichola & Lake Palace',
        type: 'Picturesque Lake & Floating Palace',
        description: 'Scenic freshwater lake offering boat rides to the white marble Taj Lake Palace and Jag Mandir island.'
      }
    ],
    bestTimeToVisit: 'September to March.'
  },

  // ================= PUNJAB =================
  {
    name: 'Amritsar',
    slug: 'amritsar',
    stateName: 'Punjab',
    stateSlug: 'punjab',
    type: 'Holy City of Sikhism & Heritage Border Hub',
    region: 'North India',
    district: 'Amritsar',
    aliases: ['amritsar', 'golden temple city', 'ambarsar'],
    overview: 'Founded in 1577 by Guru Ram Das Ji, the fourth Sikh Guru, Amritsar is the spiritual heart of Sikhism. Located 28 km from the Pakistan border, it houses the sublime Harmandir Sahib (Golden Temple) and stands as a poignant symbol of India\'s freedom struggle.',
    famousFor: 'Sri Harmandir Sahib (Golden Temple), Jallianwala Bagh, Wagah-Attari Border Beating Retreat Ceremony, Guru ka Langar, Amritsari Kulcha, and Partition Museum.',
    attractions: [
      {
        name: 'Sri Harmandir Sahib (Golden Temple)',
        type: 'Supreme Sikh Sanctum',
        description: 'Gilded with 500+ kg of pure gold leaf and surrounded by the sacred Amrit Sarovar. Serves free meals (Langar) to over 100,000 visitors daily regardless of religion, caste, or race.'
      },
      {
        name: 'Jallianwala Bagh',
        type: 'National Freedom Memorial',
        description: 'The historic public garden where General Dyer ordered British troops to fire on thousands of unarmed peaceful gatherers on Baisakhi Day, 13 April 1919. Preserves bullet marks and the Martyr\'s Well.'
      },
      {
        name: 'Attari-Wagah Border Ceremony',
        type: 'International Border Retreat',
        description: 'Electrifying daily military flag-lowering drill performed at sunset by the Border Security Force (BSF) of India and Pakistan Rangers.'
      }
    ],
    bestTimeToVisit: 'October to March; Baisakhi and Prakash Gurpurab.'
  },

  // ================= KARNATAKA =================
  {
    name: 'Bengaluru (Bangalore)',
    slug: 'bengaluru',
    stateName: 'Karnataka',
    stateSlug: 'karnataka',
    type: 'Silicon Valley of India & Garden City',
    region: 'South India',
    district: 'Bengaluru Urban',
    aliases: ['bengaluru', 'bangalore', 'silicon valley of india'],
    overview: 'Bengaluru is India\'s technology capital, leading aerospace, biotechnology, AI, and IT exports. Perched 920 meters above sea level on the Deccan Plateau, it enjoys pleasant year-round weather, heritage gardens, microbreweries, and academic centers of excellence (IISc, ISRO).',
    famousFor: 'IT and Startup Ecosystem, Lalbagh Botanical Garden, Cubbon Park, Vidhana Soudha, Bengaluru Palace, Filter Coffee, and Masala Dosa.',
    attractions: [
      {
        name: 'Vidhana Soudha',
        type: 'Neo-Dravidian Legislative Palace',
        description: 'Imposing granite seat of the Karnataka State Legislature, completed in 1956 under Kengal Hanumanthaiah.'
      },
      {
        name: 'Lalbagh Botanical Garden',
        type: 'Historic Glasshouse Botanical Park',
        description: 'Commissioned by Hyder Ali and Tipu Sultan in 1760, famous for its London Crystal Palace-inspired Glass House and biannual flower shows.'
      }
    ],
    bestTimeToVisit: 'October to March (pleasant year-round).'
  },

  // ================= KERALA =================
  {
    name: 'Kochi (Cochin)',
    slug: 'kochi',
    stateName: 'Kerala',
    stateSlug: 'kerala',
    type: 'Queen of the Arabian Sea & Historic Spice Port',
    region: 'South India',
    district: 'Ernakulam',
    aliases: ['kochi', 'cochin', 'fort kochi'],
    overview: 'Kochi is a vibrant coastal port city where Portuguese, Dutch, British, and Chinese maritime influences blend with ancient Malabar spice trading roots. A thriving cultural and contemporary arts capital, it hosts the prestigious Kochi-Muziris Biennale.',
    famousFor: 'Chinese Fishing Nets (Cheena Vala), Fort Kochi, Mattancherry Dutch Palace, Jewish Synagogue, Kathakali performances, and backwater lagoons.',
    attractions: [
      {
        name: 'Chinese Fishing Nets',
        type: 'Historic Shoreline Cantilever Nets',
        description: 'Mechanical shore-operated cantilever fishing nets introduced by 14th-century Chinese explorer Zheng He\'s traders.'
      },
      {
        name: 'Mattancherry Palace & Jew Town',
        type: 'Colonial Heritage & Synagogue',
        description: 'Built by the Portuguese in 1555 with vibrant Hindu murals depicting the Ramayana; nearby Paradesi Synagogue (1568) showcases hand-painted Chinese porcelain tiles.'
      }
    ],
    bestTimeToVisit: 'October to March.'
  },

  // ================= HIMACHAL PRADESH =================
  {
    name: 'Shimla',
    slug: 'shimla',
    stateName: 'Himachal Pradesh',
    stateSlug: 'himachal-pradesh',
    type: 'Queen of the Hills & Colonial Capital',
    region: 'North India',
    district: 'Shimla',
    aliases: ['shimla', 'simla'],
    overview: 'Shimla, perched across a 12-km ridge in the lesser Himalayas amidst rhododendron, oak, and pine forests, served as the summer capital of British India from 1864 to 1947. Famous for neo-Gothic colonial architecture, toy train, and snow-capped mountain views.',
    famousFor: 'The Ridge, Mall Road, Kalka-Shimla Toy Train (UNESCO World Heritage), Jakhoo Temple & Hanuman Statue, and Viceregal Lodge.',
    attractions: [
      {
        name: 'Kalka-Shimla Toy Train',
        type: 'UNESCO Mountain Railway',
        description: 'Built in 1903, navigating 102 tunnels, 864 bridges, and 919 curves through breath-taking mountain vistas.'
      },
      {
        name: 'The Ridge & Christ Church',
        type: 'Open Mountain Promenade',
        description: 'The scenic cultural hub overlooking Himalayan ranges, featuring North India\'s second oldest Anglican church (1857) with stained-glass windows.'
      },
      {
        name: 'Jakhoo Hill & Temple',
        type: 'Highest Peak & Shrine',
        description: 'Shimla\'s highest peak (2,455 m) crowned with a revered Hanuman shrine and a towering 108-foot orange statue.'
      }
    ],
    bestTimeToVisit: 'March to June (summer greenery) and December to February (snowfall).'
  },

  // ================= UTTARAKHAND =================
  {
    name: 'Rishikesh',
    slug: 'rishikesh',
    stateName: 'Uttarakhand',
    stateSlug: 'uttarakhand',
    type: 'Yoga Capital of the World & Gateway to Garhwal',
    region: 'North India',
    district: 'Dehradun & Pauri Garhwal',
    aliases: ['rishikesh', 'yoga capital'],
    overview: 'Rishikesh is situated in the Himalayan foothills where the holy River Ganga emerges from the mountains onto the northern plains. Famed internationally as the "Yoga Capital of the World", it is a vibrant hub for meditation ashrams, river rafting, and the famous Beatles Ashram.',
    famousFor: 'Ram Jhula, Lakshman Jhula, Ganga Aarti at Triveni Ghat, White Water Rafting, Ayurvedic ashrams, and International Yoga Festival.',
    attractions: [
      {
        name: 'Triveni Ghat Evening Aarti',
        type: 'Sacred Riverfront Aarti',
        description: 'Daily twilight prayer ceremony where priests swing multi-tiered oil lamps with Vedic chanting and floating diya leaves on the Ganga.'
      },
      {
        name: 'The Beatles Ashram (Chaurasi Kutia)',
        type: 'Spiritual Heritage & Street Art',
        description: 'Where the Beatles stayed in 1968 to study Transcendental Meditation with Maharishi Mahesh Yogi, composing nearly 48 songs including the White Album.'
      }
    ],
    bestTimeToVisit: 'September to November and February to May.'
  }
];

/**
 * Helper to find city or district by fuzzy matching
 */
export const findCityOrDistrict = (queryText) => {
  if (!queryText) return null;
  const q = queryText.toLowerCase().trim();

  // 1. Direct match on name or slug
  const directMatch = citiesData.find(
    (c) =>
      q.includes(c.name.toLowerCase()) ||
      q.includes(c.slug) ||
      c.aliases.some((alias) => q.includes(alias))
  );
  if (directMatch) return directMatch;

  // 2. Check individual attraction names within cities
  for (const city of citiesData) {
    for (const attr of city.attractions || []) {
      if (q.includes(attr.name.toLowerCase())) {
        return city;
      }
    }
  }

  return null;
};
