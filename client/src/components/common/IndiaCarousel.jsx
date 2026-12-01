import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
  Compass,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const INDIA_CAROUSEL_IMAGES = [
  {
    id: 1,
    title: 'Taj Mahal & Yamuna Riverfront',
    state: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    region: 'North India',
    category: 'UNESCO World Heritage',
    description: 'Iconic 17th-century white Makrana marble mausoleum and supreme masterpiece of Mughal architecture on the banks of the sacred Yamuna.',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 2,
    title: 'Ancient Ghats of Varanasi (Kashi)',
    state: 'Uttar Pradesh',
    stateSlug: 'uttar-pradesh',
    region: 'North India',
    category: 'Spiritual Heritage',
    description: 'One of the world’s oldest continuously inhabited living cities, where the evening Ganga Aarti illuminating Dashashwamedh Ghat creates an immortal spiritual atmosphere.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kashi_Vishwanath.jpg?width=1600',
    fallbackUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Varanasi_ghat.jpg?width=1600',
  },
  {
    id: 3,
    title: 'Hawa Mahal & Amber Fort, Jaipur',
    state: 'Rajasthan',
    stateSlug: 'rajasthan',
    region: 'North-West India',
    category: 'Royal Palaces',
    description: 'The famed "Palace of Winds" featuring 953 intricate pink sandstone casements (Jharokhas), epitomizing Rajput royal grandeur.',
    imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1603288967069-450f38139556?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 4,
    title: 'Kerala Backwaters & Houseboats, Alleppey',
    state: 'Kerala',
    stateSlug: 'kerala',
    region: 'South India',
    category: 'Nature & Eco-Tourism',
    description: 'Labyrinthine network of tranquil palm-fringed canals, brackish lagoons, and traditional thatched Kettuvallam houseboats gliding silently across Vembanad.',
    imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 5,
    title: 'Pangong Tso Alpine Lake, Ladakh',
    state: 'Ladakh',
    stateSlug: 'ladakh',
    region: 'Himalayan Frontier',
    category: 'High Altitude Nature',
    description: 'A breathtaking endorheic lake perched at 4,225 meters, famous for its ever-shifting hues from turquoise to deep indigo beneath jagged Himalayan peaks.',
    imageUrl: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 6,
    title: 'Harmandir Sahib (Golden Temple), Amritsar',
    state: 'Punjab',
    stateSlug: 'punjab',
    region: 'North India',
    category: 'Spiritual Sanctuary',
    description: 'The holiest Gurdwara of Sikhism surrounded by the sacred Amrit Sarovar, operating the world’s largest community free kitchen (Langar).',
    imageUrl: 'https://images.unsplash.com/photo-1588096344356-9b497be23512?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 7,
    title: 'Stone Chariot & Ruins of Hampi',
    state: 'Karnataka',
    stateSlug: 'karnataka',
    region: 'South India',
    category: 'UNESCO Monument',
    description: 'The majestic 14th-century capital of the Vijayanagara Empire set amidst a surreal boulder-strewn landscape along the Tungabhadra River.',
    imageUrl: 'https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1600100397608-f010f4439066?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 8,
    title: 'Royal Bengal Tiger, Sundarbans & Ranthambore',
    state: 'West Bengal',
    stateSlug: 'west-bengal',
    region: 'East India',
    category: 'National Wildlife',
    description: 'India’s magnificent national animal roaming through the world’s largest tidal halophytic mangrove delta and protected tiger reserves.',
    imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 9,
    title: 'Qutub Minar & Historic Mehrauli Complex',
    state: 'Delhi',
    stateSlug: 'delhi',
    region: 'National Capital Territory',
    category: 'Medieval Architecture',
    description: 'At 72.5 meters, the world’s tallest fluted brick minaret, standing beside the 1,600-year-old rust-resistant ancient Iron Pillar.',
    imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1592635196078-9fdc757f27f4?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 10,
    title: 'Konark Sun Temple & Celestial Chariot Wheels',
    state: 'Odisha',
    stateSlug: 'odisha',
    region: 'East India',
    category: 'UNESCO World Heritage',
    description: 'Colossal 13th-century stone temple conceived as the celestial chariot of Surya the Sun God, adorned with 24 intricately carved stone wheels acting as sundials.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Konarka_Temple.jpg?width=1600',
    fallbackUrl: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 11,
    title: 'Meenakshi Amman Temple, Madurai',
    state: 'Tamil Nadu',
    stateSlug: 'tamil-nadu',
    region: 'South India',
    category: 'Dravidian Architecture',
    description: 'Historic temple complex on the Vaigai river featuring 14 monumental multi-tiered gateway towers (Gopurams) adorned with thousands of vibrant painted sculptures.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg?width=1600',
    fallbackUrl: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 12,
    title: 'Western Group of Temples, Khajuraho',
    state: 'Madhya Pradesh',
    stateSlug: 'madhya-pradesh',
    region: 'Central India',
    category: 'UNESCO Heritage Art',
    description: 'Celebrated for Nagara-style architectural brilliance and expressive stone friezes celebrating human life, music, spiritual devotion, and celestial nymphs (Apsaras).',
    imageUrl: 'https://images.unsplash.com/photo-1622306757657-2e1189d53457?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 13,
    title: 'Dal Lake & Floating Shikaras, Srinagar',
    state: 'Jammu and Kashmir',
    stateSlug: 'jammu-and-kashmir',
    region: 'North India',
    category: 'Himalayan Landscapes',
    description: 'The shimmering "Jewel in the crown of Kashmir" framed by the snow-clad Pir Panjal mountains, wooden houseboats, and floating lotus gardens.',
    imageUrl: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 14,
    title: 'Living Root Bridges of Cherrapunji',
    state: 'Meghalaya',
    stateSlug: 'meghalaya',
    region: 'Northeast India',
    category: 'Indigenous Bio-Engineering',
    description: 'Hand-woven aerial root suspension bridges engineered across mountain gorges by the Khasi and Jaintia tribes from rubber fig trees (Ficus elastica).',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Living_root_bridges,_Nongriat_village,_Meghalaya2.jpg?width=1600',
    fallbackUrl: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 15,
    title: 'Victoria Memorial & Kolkata Maidan',
    state: 'West Bengal',
    stateSlug: 'west-bengal',
    region: 'East India',
    category: 'Colonial Architecture',
    description: 'Magnificent white Makrana marble monument surrounded by 64 acres of landscaped gardens, celebrating the rich artistic and cultural heritage of Kolkata.',
    imageUrl: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 16,
    title: 'Charminar & Old Hyderabad',
    state: 'Telangana',
    stateSlug: 'telangana',
    region: 'South India',
    category: 'Qutb Shahi Heritage',
    description: 'Historic 1591 monument with four 48.7-meter stucco minarets, anchoring the bustling Laad Bazaar famed for lacquer bangles and Hyderabadi pearls.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charminar_Hyderabad_1.jpg?width=1600',
    fallbackUrl: 'https://images.unsplash.com/photo-1600100397608-f010f4439066?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 17,
    title: 'White Desert of the Great Rann of Kutch',
    state: 'Gujarat',
    stateSlug: 'gujarat',
    region: 'West India',
    category: 'Geological Wonder',
    description: 'The world’s largest salt marsh desert glistening like a sea of diamonds under the full moon, home to the vibrant winter Rann Utsav and Kutchi craft traditions.',
    imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1578922746465-3a80a228f223?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 18,
    title: 'Mysore Palace (Amba Vilas), Mysuru',
    state: 'Karnataka',
    stateSlug: 'karnataka',
    region: 'South India',
    category: 'Indo-Saracenic Palace',
    description: 'The official royal residence of the Wadiyar dynasty, illuminated with nearly 100,000 electric bulbs during Sunday evenings and the world-famous Mysuru Dasara festival.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mysore_Palace_Dussera_(29633564994).jpg?width=1600',
    fallbackUrl: 'https://images.unsplash.com/photo-1600100397608-f010f4439066?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 19,
    title: 'Historic Churches & Golden Coast of Goa',
    state: 'Goa',
    stateSlug: 'goa',
    region: 'West India',
    category: 'UNESCO & Coastal Heritage',
    description: 'Basilica of Bom Jesus holding the sacred relics of St. Francis Xavier, nestled beside sun-drenched Arabian Sea palm shores and Portuguese heritage quarters.',
    imageUrl: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=85',
    fallbackUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 20,
    title: 'Kaziranga Grasslands & One-Horned Rhino',
    state: 'Assam',
    stateSlug: 'assam',
    region: 'Northeast India',
    category: 'UNESCO Wildlife Sanctuary',
    description: 'Brahmaputra alluvial grasslands harboring two-thirds of the world’s surviving population of the great Indian one-horned rhinoceros alongside wild water buffaloes.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beauty_of_Kaziranga_National_Park.jpg?width=1600',
    fallbackUrl: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 21,
    title: 'Ellora Rock-Cut Monolithic Caves & Kailash Temple',
    state: 'Maharashtra',
    stateSlug: 'maharashtra',
    region: 'West India',
    category: 'Ancient Rock Architecture',
    description: 'Cave 16 (Kailasa temple), the largest single monolithic rock excavation on Earth, carved from top to bottom out of a single basalt cliff face by Rashtrakuta artisans.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brahma_at_Kailasha_temple_of_Ellora.jpg?width=1600',
    fallbackUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ajanta_(63).jpg?width=1600',
  },
];

export const IndiaCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const timerRef = useRef(null);
  const total = INDIA_CAROUSEL_IMAGES.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Autoplay loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  // Scoped keyboard navigation inside carousel (does not hijack arrow keys in page search inputs)
  const handleCarouselKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const current = INDIA_CAROUSEL_IMAGES[currentIndex];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Incredible India iconic landmarks showcase"
      tabIndex={0}
      onKeyDown={handleCarouselKeyDown}
      className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-2xl bg-slate-950 text-white select-none group focus-visible:outline focus-visible:outline-2 focus-visible:outline-saffron-500"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => {
        if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          setIsPlaying(true);
        }
      }}
    >
      {/* Background Image with Cinematic Zoom and Fade */}
      <div className="pointer-events-none relative z-0 h-[400px] sm:h-[460px] md:h-[520px] w-full overflow-hidden bg-slate-950">
        {INDIA_CAROUSEL_IMAGES.map((item, index) => {
          const isActive = index === currentIndex;
          const isPrimaryLcp = index === 0;
          return (
            <div
              key={item.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 bg-slate-950 transition-opacity duration-500 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={`${item.title} in ${item.state}`}
                width={1600}
                height={900}
                {...({ fetchpriority: isPrimaryLcp ? 'high' : 'low' })}
                loading={isPrimaryLcp ? 'eager' : 'lazy'}
                decoding={isPrimaryLcp ? 'sync' : 'async'}
                onError={(e) => {
                  if (item.fallbackUrl && e.target.src !== item.fallbackUrl) {
                    e.target.src = item.fallbackUrl;
                  } else {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80';
                  }
                }}
                className={`w-full h-full object-cover transform transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
              {/* Multilayered Gradient Sheen for Readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-black/30" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/40" />
            </div>
          );
        })}
      </div>

      {/* Top Banner Bar with Category Badge & Controls */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-30 flex items-center justify-between pointer-events-none">
        <div className="flex items-center space-x-2 pointer-events-auto">
          <span className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-saffron-600/90 text-white shadow-md backdrop-blur-md flex items-center space-x-1.5 border border-saffron-400/30">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Incredible India Discovery</span>
          </span>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 backdrop-blur-md text-slate-200 border border-white/20">
            {current.category}
          </span>
        </div>

        {/* Counter Badge & Play/Pause */}
        <div className="flex items-center space-x-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause landmark slideshow' : 'Resume landmark slideshow'}
            aria-pressed={isPlaying}
            title={isPlaying ? 'Pause Autoplay' : 'Resume Autoplay'}
            className="p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 text-white/90 hover:text-white transition-all transform hover:scale-110"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>

          <div className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-black/50 backdrop-blur-md border border-white/20 text-white shadow-inner">
            <span className="text-saffron-400">{String(currentIndex + 1).padStart(2, '0')}</span>
            <span className="text-slate-400 mx-1">/</span>
            <span className="text-slate-300">{String(total).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      {/* Center Left/Right Arrow Navigation */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous landmark slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-saffron-600 backdrop-blur-md border border-white/25 text-white shadow-lg transition-colors cursor-pointer group/btn"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next landmark slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-saffron-600 backdrop-blur-md border border-white/25 text-white shadow-lg transition-colors cursor-pointer group/btn"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
      </button>

      {/* Bottom Content Overlay with Caption, State Tag, and CTA */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 px-14 pb-4 pt-4 sm:px-20 sm:pb-8 sm:pt-6 space-y-4">
        <div className="max-w-3xl space-y-2 pointer-events-auto">
          {/* Location breadcrumb */}
          <div className="flex items-center space-x-2 text-xs text-saffron-300 font-semibold tracking-wide">
            <MapPin className="w-3.5 h-3.5 text-saffron-400 flex-shrink-0" aria-hidden="true" />
            <span>{current.state}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">{current.region}</span>
          </div>

          <p className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
            {current.title}
          </p>

          <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 max-w-2xl leading-relaxed drop-shadow">
            {current.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to={`/states/${current.stateSlug}`}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-saffron-400 via-amber-400 to-yellow-400 hover:from-saffron-500 hover:to-amber-500 shadow-md transition-all flex items-center space-x-1.5 transform hover:scale-105"
            >
              <Compass className="w-4 h-4 text-slate-900" aria-hidden="true" />
              <span>Explore {current.state} Guide</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <Link
              to="/destinations"
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 transition-all"
            >
              All 26 Destinations →
            </Link>
          </div>
        </div>

        {/* Thumbnail Preview Dots at Bottom */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center space-x-1.5 overflow-x-auto py-1 max-w-full no-scrollbar" role="tablist" aria-label="Choose a landmark slide">
            {INDIA_CAROUSEL_IMAGES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Slide ${idx + 1}: ${item.title} (${item.state})`}
                onClick={() => goToSlide(idx)}
                title={`${item.title} (${item.state})`}
                className={`transition-all rounded-full ${
                  idx === currentIndex
                    ? 'w-7 sm:w-8 h-2 bg-saffron-400 shadow-md shadow-saffron-500/50'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          <span className="text-[11px] text-slate-300 hidden sm:inline-block font-medium">
            21 Iconic Landmarks across India • Hover to pause
          </span>
        </div>
      </div>
    </div>
  );
};
