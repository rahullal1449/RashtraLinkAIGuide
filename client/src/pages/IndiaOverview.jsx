import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  BookOpen,
  Compass,
  Award,
  Globe,
  Landmark,
  Scale,
  Sparkles,
  ArrowRight,
  Shield,
  Layers,
  MapPin,
  CheckCircle2
} from 'lucide-react';

export const IndiaOverview = () => {
  const nationalSymbols = [
    {
      title: 'National Flag',
      name: 'Tiranga (The Tricolour)',
      detail: 'Deep saffron (Kesari) at the top symbolizing courage and sacrifice, white in the middle for peace and truth, and dark green at the bottom for faith and chivalry. The Ashoka Chakra at the center has 24 spokes in navy blue.',
      category: 'State Symbol',
      imageUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Emblem',
      name: 'Lion Capital of Ashoka (Sarnath)',
      detail: 'Adapted from the 3rd-century BCE Ashoka pillar at Sarnath. Four lions stand back to back on a circular abacus with an elephant, a horse, a bull, and a lion separated by dharma chakras. Inscribed with: "Satyameva Jayate".',
      category: 'Insignia',
      imageUrl: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Anthem',
      name: 'Jana Gana Mana',
      detail: 'Composed originally in Bengali by Nobel laureate Gurudev Rabindranath Tagore. Officially adopted by the Constituent Assembly of India on 24 January 1950. Playing time is approximately 52 seconds.',
      category: 'Anthem',
      imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Song',
      name: 'Vande Mataram',
      detail: 'Composed in Sanskrit by Bankim Chandra Chattopadhyay in his 1882 novel Anandamath. Played a legendary role in India’s freedom movement and was given equal status with the national anthem in 1950.',
      category: 'Song',
      imageUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Animal',
      name: 'Royal Bengal Tiger (Panthera tigris)',
      detail: 'Signifies unmatched grace, strength, agility, and power. India is home to over 75% of the world’s wild tiger population, protected under Project Tiger across 54 dedicated Tiger Reserves.',
      category: 'Fauna',
      imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Bird',
      name: 'Indian Peacock (Pavo cristatus)',
      detail: 'A glorious swan-sized bird of legendary elegance with a fan-shaped crest of feathers, an iridescent sapphire-blue neck, and a magnificent courtship train of eye-spotted bronze-green feathers.',
      category: 'Fauna',
      imageUrl: 'https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Flower',
      name: 'Lotus (Nelumbo nucifera)',
      detail: 'Sacred flower occupying a paramount position in ancient Indian art, mythology, and philosophy. Rooted in muddy waters, it blooms pristine and untainted, symbolizing spiritual purity and non-attachment.',
      category: 'Flora',
      imageUrl: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Tree',
      name: 'Indian Banyan (Ficus benghalensis)',
      detail: 'Characterized by an immense spreading canopy and self-rooting aerial prop roots. In Indian folklore and philosophy, the Banyan (Kalpavriksha) symbolizes eternal life, longevity, and steadfast sanctuary.',
      category: 'Flora',
      imageUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Fruit',
      name: 'Mango (Mangifera indica)',
      detail: 'Cultivated in India for more than 4,000 years, celebrated globally as the King of Fruits. India produces over 100 varieties of mangoes including Alphonso, Dasheri, Kesar, Langra, and Banganapalle.',
      category: 'Flora',
      imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National River',
      name: 'Ganga (The Ganges)',
      detail: 'The 2,525 km lifeline of Northern India originating from Gangotri Glacier in the Himalayas and flowing into the Bay of Bengal. Revered as Mother Ganga, it sustains over 400 million people and immense biodiversity.',
      category: 'Geography',
      imageUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Aquatic Animal',
      name: 'Ganges River Dolphin (Platanista gangetica)',
      detail: 'A critically endangered freshwater cetacean that lives only in freshwater river systems of the Ganga and Brahmaputra. Known locally as "Susu", it is functionally blind and navigates through echolocation.',
      category: 'Fauna',
      imageUrl: 'https://images.unsplash.com/photo-1570481662006-a3a1374699e8?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Heritage Animal',
      name: 'Indian Elephant (Elephas maximus)',
      detail: 'Declared India’s National Heritage Animal in 2010 to strengthen conservation corridors and safeguard its ancient cultural and ecological association with the forests of the subcontinent.',
      category: 'Fauna',
      imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Currency Symbol',
      name: 'Indian Rupee (₹)',
      detail: 'Designed by D. Udaya Kumar and adopted by the Union Cabinet in 2010. Blends the Devanagari letter "र" (Ra) and the Latin capital "R" without its vertical stem, crossed by two horizontal parallel stripes representing the Tricolour.',
      category: 'Insignia',
      imageUrl: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Calendar',
      name: 'Saka Calendar',
      detail: 'Adopted alongside the Gregorian calendar on 22 March 1957. Based on the Saka Era starting with Chaitra 1, 78 CE. Used officially in government communiqués, All India Radio news broadcasts, and parliamentary documents.',
      category: 'Calendar',
      imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'National Microbe',
      name: 'Lactobacillus delbrueckii subsp. bulgaricus',
      detail: 'Officially adopted during the Rio+20 Earth Summit in 2012 by the Ministry of Environment and Forests, celebrating beneficial bacteria essential for fermenting milk into traditional Indian curd (Dahi).',
      category: 'Science',
      imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    }
  ];

  const quickFacts = [
    { label: 'Official Name', val: 'Republic of India (Bharat Ganrajya)' },
    { label: 'Total Area', val: '3,287,263 km² (7th largest globally)' },
    { label: 'Administrative Divisions', val: '28 States & 8 Union Territories' },
    { label: 'National Capital', val: 'New Delhi' },
    { label: 'Official Language of Union', val: 'Hindi & English (plus 22 Eighth Schedule languages)' },
    { label: 'Currency', val: 'Indian Rupee (₹, INR)' },
    { label: 'Time Zone', val: 'Indian Standard Time (UTC+05:30)' },
    { label: 'Coastline', val: '7,516.6 km (Mainland & Islands)' }
  ];

  const geographicExtremes = [
    {
      point: 'Northernmost Point',
      location: 'Indira Col, Ladakh',
      desc: 'Altitude 5,764m in the Siachen Muztagh in the Karakoram Range on the northern frontier of Ladakh.',
      imageUrl: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=800&q=80'
    },
    {
      point: 'Southernmost Point',
      location: 'Indira Point, Great Nicobar',
      desc: 'Coordinates 6°45′10″N, located on Great Nicobar Island (Mainland southernmost point: Kanyakumari Cape Comorin, Tamil Nadu).',
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
    },
    {
      point: 'Easternmost Point',
      location: 'Kibithu, Arunachal Pradesh',
      desc: 'Located along the dramatic gorge bend of the Lohit River at the eastern edge of Arunachal Pradesh.',
      imageUrl: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80'
    },
    {
      point: 'Westernmost Point',
      location: 'Ghuar Mota, Gujarat',
      desc: 'Located near Koteshwar temple and the Sir Creek marsh region in the Great Kutch peninsula.',
      imageUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80'
    },
    {
      point: 'Highest Elevation',
      location: 'Kangchenjunga (8,586 m)',
      desc: 'Third-highest mountain peak on Earth, towering majestically on the Sikkim-Nepal international frontier.',
      imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
    },
    {
      point: 'Lowest Elevation',
      location: 'Kuttanad (-2.2 m), Kerala',
      desc: 'One of the rare places in the world where paddy farming is carried out 1.2 to 3 meters below sea level.',
      imageUrl: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80'
    },
  ];

  return (
    <div className="space-y-10 pb-20">
      <Breadcrumbs items={[{ label: 'India Overview' }]} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-xl">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-saffron-500/20 text-saffron-400 border border-saffron-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>National Compendium</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              The Republic of India
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              India is a sovereign socialist secular democratic republic with a parliamentary system of government. Comprising 28 States and 8 Union Territories, it unites ancient civilizations, breathtaking geography, linguistic diversity, and thriving modern innovation.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/states"
                className="px-5 py-2.5 rounded-xl bg-saffron-500 hover:bg-saffron-600 text-slate-950 font-bold text-xs transition shadow-md flex items-center space-x-2"
              >
                <span>Explore All 36 Territories</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/map"
                className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition flex items-center space-x-2"
              >
                <Compass className="w-4 h-4" />
                <span>Open Interactive Map</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Facts Grid */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Globe className="w-5 h-5 text-navy-600 dark:text-saffron-400" />
            <span>Key National Facts</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickFacts.map((fact, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-1 shadow-sm"
              >
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{fact.label}</span>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{fact.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Preamble to the Constitution */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-800/80 rounded-3xl border border-amber-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 text-amber-800 dark:text-amber-400">
            <Scale className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-widest">Supreme Constitutional Charter</span>
          </div>

          <div className="space-y-4 max-w-3xl">
            <h2 className="text-2xl font-serif font-black text-slate-900 dark:text-white">
              The Preamble to the Constitution of India
            </h2>
            <div className="font-serif text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 space-y-3 italic">
              <p>
                "WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a{' '}
                <strong className="not-italic text-navy-900 dark:text-white">
                  SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC
                </strong>{' '}
                and to secure to all its citizens:
              </p>
              <ul className="list-disc pl-6 space-y-1 not-italic font-sans text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                <li><strong>JUSTICE</strong>, social, economic and political;</li>
                <li><strong>LIBERTY</strong> of thought, expression, belief, faith and worship;</li>
                <li><strong>EQUALITY</strong> of status and of opportunity; and to promote among them all;</li>
                <li><strong>FRATERNITY</strong> assuring the dignity of the individual and the unity and integrity of the Nation;</li>
              </ul>
              <p>
                IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION."
              </p>
            </div>
          </div>
        </div>

        {/* National Symbols and Emblems */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2.5">
              <span className="p-2 rounded-xl bg-saffron-500/10 text-saffron-600 dark:text-saffron-400">
                <Award className="w-5 h-5" />
              </span>
              <span>National Emblems & Sacred Symbols of India</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Officially adopted insignias representing the ancient heritage, biodiversity, and constitutional values of the Republic of India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nationalSymbols.map((sym, idx) => (
              <div
                key={idx}
                className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-saffron-400 dark:hover:border-saffron-600 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={sym.imageUrl}
                      alt={sym.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-saffron-300 border border-white/20">
                      {sym.category}
                    </span>
                    <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-slate-200 drop-shadow">
                      {sym.title}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                      {sym.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {sym.detail}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-1 flex items-center justify-between text-[11px] font-semibold text-saffron-600 dark:text-saffron-400 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Official National Symbol</span>
                  </span>
                  <span className="text-slate-400">#0{idx + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Extremities of India */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center space-x-2.5">
              <span className="p-2 rounded-xl bg-navy-500/10 text-navy-600 dark:text-saffron-400">
                <Compass className="w-5 h-5" />
              </span>
              <span>Geographical Extremes & Frontier Points</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              The four cardinal perimeter points, highest Himalayan elevation, and lowest depression of the Indian landmass.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {geographicExtremes.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-saffron-400 dark:hover:border-saffron-600 transition-all duration-300"
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.imageUrl}
                    alt={item.point}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold">
                    <MapPin className="w-3.5 h-3.5 text-saffron-400" />
                    <span>{item.point}</span>
                  </div>
                </div>

                <div className="p-5 space-y-1.5">
                  <p className="text-sm font-bold text-saffron-600 dark:text-saffron-400">
                    {item.location}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fundamental Duties (Article 51A) */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-saffron-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center space-x-3 text-saffron-400">
            <Shield className="w-6 h-6" />
            <span className="text-xs font-bold uppercase tracking-widest">Part IVA of the Constitution</span>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-black tracking-tight">Fundamental Duties of Every Indian Citizen (Article 51A)</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              Added by the 42nd Constitutional Amendment in 1976 on the recommendations of the Swaran Singh Committee, these 11 duties serve as moral obligations for all citizens to promote patriotism and uphold unity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
            {[
              'Abide by the Constitution and respect its ideals, National Flag and National Anthem.',
              'Cherish and follow the noble ideals that inspired the national freedom struggle.',
              'Uphold and protect the sovereignty, unity, and integrity of India.',
              'Defend the country and render national service when called upon.',
              'Promote harmony and the spirit of common brotherhood among all people transcending religious or linguistic diversities.',
              'Value and preserve the rich heritage of the composite culture of India.',
              'Protect and improve the natural environment including forests, lakes, rivers, and wildlife.',
              'Develop scientific temper, humanism, and the spirit of inquiry and reform.',
              'Safeguard public property and abjure violence.',
              'Strive towards excellence in all spheres of individual and collective activity.',
              'Provide educational opportunities to one\'s child or ward between ages 6 and 14 years (86th Amendment, 2002).'
            ].map((duty, idx) => (
              <div key={idx} className="flex items-start space-x-2.5 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span className="text-xs text-slate-200 leading-snug">{duty}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Hubs Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <Link
            to="/states"
            className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-navy-500 dark:hover:border-saffron-400 transition space-y-3 shadow-sm hover:shadow"
          >
            <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-950/60 text-navy-600 dark:text-saffron-400 flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-navy-600 dark:group-hover:text-saffron-400 transition">
              36 States & UTs Directory
            </h3>
            <p className="text-xs text-slate-500">
              Dedicated encyclopedic profiles with maps, economics, timeline events, and verified data.
            </p>
          </Link>

          <Link
            to="/compare"
            className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-navy-500 dark:hover:border-saffron-400 transition space-y-3 shadow-sm hover:shadow"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-navy-600 dark:group-hover:text-saffron-400 transition">
              State Comparison Matrix
            </h3>
            <p className="text-xs text-slate-500">
              Side-by-side analysis of area, population, literacy rates, official languages, and capitals.
            </p>
          </Link>

          <Link
            to="/ask-india"
            className="group p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-navy-500 dark:hover:border-saffron-400 transition space-y-3 shadow-sm hover:shadow"
          >
            <div className="w-10 h-10 rounded-xl bg-saffron-50 dark:bg-saffron-950/60 text-saffron-600 dark:text-saffron-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-navy-600 dark:group-hover:text-saffron-400 transition">
              Ask India AI Guide
            </h3>
            <p className="text-xs text-slate-500">
              Interactive AI assistant grounded in RashtraLink verified historical and geographic data.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};
