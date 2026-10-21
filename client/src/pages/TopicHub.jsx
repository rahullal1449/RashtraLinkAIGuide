import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Palette,
  Utensils,
  History,
  Compass,
  TreePine,
  Landmark,
  ArrowRight,
  Sparkles,
  MapPin,
  CheckCircle2,
  BookOpen
} from 'lucide-react';

const TOPIC_CONFIG = {
  culture: {
    title: 'Indian Culture & Living Traditions',
    badge: 'Art, Music & Dance',
    icon: Palette,
    accent: 'text-indigo-500',
    description:
      'India’s cultural canvas is an unbroken continuum of philosophy, classical dance forms, regional folk music, indigenous textiles, and vibrant community arts practiced across centuries.',
    sections: [
      {
        title: '8 Classical Dance Traditions',
        desc: 'Recognised by Sangeet Natak Akademi: Bharatanatyam (Tamil Nadu), Kathak (Uttar Pradesh), Kathakali & Mohiniyattam (Kerala), Odissi (Odisha), Kuchipudi (Andhra Pradesh), Manipuri (Manipur), and Sattriya (Assam).'
      },
      {
        title: 'Dual Classical Music Systems',
        desc: 'Hindustani tradition (developed in North India with ragas, khyal, and dhrupad) and Carnatic tradition (revered in South India with intricate talas and kritis by Saint Tyagaraja and Muthuswami Dikshitar).'
      },
      {
        title: 'Handloom & Textile Masterpieces',
        desc: 'Varanasi silk, Kanchipuram brocades, Chanderi from Madhya Pradesh, Patola from Gujarat, Pashmina shawls from Kashmir, and Muga silk from Assam.'
      }
    ],
    statePicks: [
      { name: 'Tamil Nadu', role: 'Home of Bharatanatyam and Carnatic music', slug: 'tamil-nadu' },
      { name: 'Kerala', role: 'Kathakali theatre, Mohiniyattam, and mural arts', slug: 'kerala' },
      { name: 'Rajasthan', role: 'Ghoomar dance, puppet crafts, and desert ballads', slug: 'rajasthan' },
      { name: 'West Bengal', role: 'Baul music, Rabindra Sangeet, and terracotta temples', slug: 'west-bengal' }
    ]
  },
  food: {
    title: 'Indian Gastronomy & Regional Cuisines',
    badge: 'Flavours & Spices',
    icon: Utensils,
    accent: 'text-amber-500',
    description:
      'Indian cuisine is a symphony of indigenous spices, ancient Ayurvedic dietary principles, and rich micro-regional diversity spanning desert hearths, fertile river plains, and tropical coasts.',
    sections: [
      {
        title: 'North Indian Culinary Heritage',
        desc: 'Rich gravies, slow-cooked dal makhani, fragrant basmati biryanis, tandoori breads, and street-food culture rooted in Delhi, Punjab, and Uttar Pradesh.'
      },
      {
        title: 'South Indian Coastal & Plantain Feasts',
        desc: 'Fermented batters (idlis, crisp dosas, appams), coconut-infused coastal curries, piping hot rasam, and traditional Sadhya served on banana leaves.'
      },
      {
        title: 'East & Northeast Regional Delicacies',
        desc: 'Mustard-marinated fish (Ilish), cottage-cheese sweets (Rasgulla, Sandesh, Mishti Doi), and indigenous Northeast organic herbs, smoked meats, and bamboo shoot flavours.'
      },
      {
        title: 'West Indian Thalis & Coastal Fusions',
        desc: 'Sweet-savoury Gujarati thalis, Maharashtrian puran poli & misal pav, Goan coconut-vinegar vindaloo, and Konkani seafood specialties.'
      }
    ],
    statePicks: [
      { name: 'Punjab', role: 'Makki di Roti, Sarson da Saag, and rich dairy cuisine', slug: 'punjab' },
      { name: 'Kerala', role: 'Appam with stew, Malabar parotta, and Sadhya', slug: 'kerala' },
      { name: 'West Bengal', role: 'Fish curry, Shorshe Ilish, and heritage sweets', slug: 'west-bengal' },
      { name: 'Gujarat', role: 'Balanced vegetarian Thali, Dhokla, and Khandvi', slug: 'gujarat' }
    ]
  },
  history: {
    title: 'Chronicles of Indian History',
    badge: 'Millennia of Civilization',
    icon: History,
    accent: 'text-rose-500',
    description:
      'From the planned brick streets of the Indus Valley Civilization to the Maurya, Gupta, Chola, and Mughal epochs, India’s historical journey culminated in the world’s largest peaceful democratic freedom struggle.',
    sections: [
      {
        title: 'Ancient Foundations (c. 3300 BCE – 500 CE)',
        desc: 'Harappan urbanization and drainage engineering, Vedic philosophical texts (Upanishads), Ashoka’s ethical edicts under the Maurya Empire, and the Gupta Golden Age of astronomy and mathematics.'
      },
      {
        title: 'Medieval Dynasties & Maritime Empires',
        desc: 'The naval prowess and temple marvels of the Cholas, the Rashtrakutas, the Vijayanagara capital of Hampi, the Delhi Sultanate, and the grand Mughal synthesis of art and architecture.'
      },
      {
        title: 'Freedom Struggle & The Republic (1857 – 1950)',
        desc: 'The First War of Independence in 1857, non-violent mass satyagraha led by Mahatma Gandhi, the revolutionary martyrdom of Bhagat Singh, the INA led by Subhas Chandra Bose, and the adoption of the Constitution on 26 January 1950.'
      }
    ],
    statePicks: [
      { name: 'Bihar', role: 'Nalanda Mahavihara, Bodh Gaya, and ancient Patliputra', slug: 'bihar' },
      { name: 'Karnataka', role: 'Vijayanagara empire at Hampi and Badami cave temples', slug: 'karnataka' },
      { name: 'Uttar Pradesh', role: 'Varanasi’s ancient ghats, Sarnath, and Mughal Agra', slug: 'uttar-pradesh' },
      { name: 'Maharashtra', role: 'Chhatrapati Shivaji Maharaj’s forts and Ajanta-Ellora', slug: 'maharashtra' }
    ]
  },
  geography: {
    title: 'Physical Geography & Landscapes',
    badge: 'Mountains, Rivers & Coasts',
    icon: Compass,
    accent: 'text-sky-500',
    description:
      'Spanning 3.28 million square kilometres, India encompasses soaring Himalayan peaks, fertile alluvial floodplains, the arid Thar desert, ancient Deccan trap plateaus, and 7,516 kilometres of coastline.',
    sections: [
      {
        title: 'The Great Northern Himalayas',
        desc: 'The world’s youngest and highest mountain system, acting as a climatic barrier and source for perennial river basins including the Indus, Ganga, and Brahmaputra.'
      },
      {
        title: 'The Indo-Gangetic Alluvial Plains',
        desc: 'One of the world’s most fertile and densely populated agrarian belts, formed by millennia of rich silt deposition.'
      },
      {
        title: 'Peninsular Plateau & Coastal Belts',
        desc: 'The triangular Deccan Plateau flanked by the biodiversity-rich Western Ghats and broken Eastern Ghats, descending to fertile coastal strips and coral islands.'
      }
    ],
    statePicks: [
      { name: 'Himachal Pradesh', role: 'Alpine passes, glacier-fed rivers, and Himalayan valleys', slug: 'himachal-pradesh' },
      { name: 'Rajasthan', role: 'Thar Desert sand dunes, salt lakes, and Aravalli range', slug: 'rajasthan' },
      { name: 'Goa', role: 'Tropical Konkan coastline, estuaries, and laterite plateaus', slug: 'goa' },
      { name: 'Meghalaya', role: 'Rainiest hills in the world, living root bridges, and caves', slug: 'meghalaya' }
    ]
  },
  wildlife: {
    title: 'Wildlife & Biodiversity Sanctuaries',
    badge: 'Fauna & Conservation',
    icon: TreePine,
    accent: 'text-emerald-500',
    description:
      'India is recognized as one of the world’s 17 megadiverse nations. It provides critical habitat for over 70% of the wild global tiger population, Asiatic lions, Indian one-horned rhinoceroses, and Asian elephants.',
    sections: [
      {
        title: 'Project Tiger & Apex Predators (1973)',
        desc: 'Over 54 designated Tiger Reserves protecting royal Bengal tigers across Corbett, Ranthambore, Bandhavgarh, Sundarbans, and Kanha.'
      },
      {
        title: 'Rare Endemic Species',
        desc: 'The last wild refuge of the Asiatic Lion in Gujarat’s Gir Forest, the One-horned Rhinoceros in Kaziranga, and the elusive Snow Leopard in Ladakh and Spiti.'
      },
      {
        title: 'Global Biodiversity Hotspots',
        desc: 'The Western Ghats and the Eastern Himalayas harbor thousands of endemic flora, amphibian species, and tropical rainforest ecosystems.'
      }
    ],
    statePicks: [
      { name: 'Madhya Pradesh', role: 'The Tiger State with Kanha, Bandhavgarh, and Pench', slug: 'madhya-pradesh' },
      { name: 'Assam', role: 'Kaziranga and Manas national parks with one-horned rhinos', slug: 'assam' },
      { name: 'Gujarat', role: 'Gir National Park, the exclusive home of Asiatic lions', slug: 'gujarat' },
      { name: 'Uttarakhand', role: 'Jim Corbett National Park and Valley of Flowers', slug: 'uttarakhand' }
    ]
  },
  heritage: {
    title: 'Monuments & World Heritage Sites',
    badge: 'Architecture & Antiquity',
    icon: Landmark,
    accent: 'text-saffron-500',
    description:
      'India boasts 42 UNESCO World Heritage Sites encompassing monolithic rock-cut cave shrines, stepped wells, soaring minarets, marble mausoleums, and ancient university ruins.',
    sections: [
      {
        title: 'Monolithic Rock-Cut Masterpieces',
        desc: 'Ajanta and Ellora cave complexes in Maharashtra, Kailash Temple carved from a single basalt cliff, and the rock relief of Mahabalipuram in Tamil Nadu.'
      },
      {
        title: 'Medieval & Mughal Architectural Marvels',
        desc: 'The white marble Taj Mahal, Qutb Minar, Humayun’s Tomb, Fatehpur Sikri, and the sun-baked sandstone forts of Rajasthan.'
      },
      {
        title: 'Sacred Temple Architecture',
        desc: 'The Sun Temple at Konark designed as a colossal chariot, Khajuraho’s Nagara-style temples, Brihadisvara Temple at Thanjavur, and Meenakshi Temple in Madurai.'
      }
    ],
    statePicks: [
      { name: 'Maharashtra', role: 'Ajanta & Ellora caves, Chhatrapati Shivaji Terminus', slug: 'maharashtra' },
      { name: 'Uttar Pradesh', role: 'Taj Mahal, Agra Fort, Fatehpur Sikri, and Varanasi', slug: 'uttar-pradesh' },
      { name: 'Odisha', role: 'Konark Sun Temple and Jagannath Puri complex', slug: 'odisha' },
      { name: 'Madhya Pradesh', role: 'Khajuraho temples, Sanchi Buddhist stupa', slug: 'madhya-pradesh' }
    ]
  }
};

export const TopicHub = ({ topicKey }) => {
  const location = useLocation();

  // If topicKey not explicitly passed as prop, determine from pathname (e.g. /culture, /food)
  const path = location.pathname.replace('/', '').toLowerCase();
  const currentKey = topicKey || path || 'culture';
  const data = TOPIC_CONFIG[currentKey] || TOPIC_CONFIG.culture;
  const Icon = data.icon;

  return (
    <div className="space-y-10 pb-20">
      <Breadcrumbs items={[{ label: data.title }]} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Hero Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm space-y-5">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white">
              <Icon className={`w-8 h-8 ${data.accent}`} />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
                {data.badge}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                {data.title}
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {data.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            {Object.keys(TOPIC_CONFIG).map((key) => {
              const item = TOPIC_CONFIG[key];
              const isActive = key === currentKey;
              return (
                <Link
                  key={key}
                  to={`/${key}`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                    isActive
                      ? 'bg-navy-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {key}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Detailed Curated Themes */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-saffron-500" />
            <span>Key Pillars & Curated Insights</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.sections.map((sec, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-700 dark:text-slate-300">
                    0{idx + 1}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">{sec.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{sec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prominent State Hubs */}
        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Featured State Profiles for this Topic
              </h2>
              <p className="text-xs text-slate-500">
                Dive into state encyclopedias renowned for their signature contributions.
              </p>
            </div>
            <Link
              to="/states"
              className="text-xs font-semibold text-navy-600 dark:text-saffron-400 hover:underline flex items-center space-x-1"
            >
              <span>Explore All 36 Territories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.statePicks.map((state, i) => (
              <Link
                key={i}
                to={`/states/${state.slug}`}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-navy-500 dark:hover:border-saffron-400 hover:shadow-md transition space-y-2 group"
              >
                <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-navy-600 dark:group-hover:text-saffron-400 flex items-center justify-between">
                  <span>{state.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" />
                </span>
                <p className="text-[11px] text-slate-500 leading-relaxed">{state.role}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
