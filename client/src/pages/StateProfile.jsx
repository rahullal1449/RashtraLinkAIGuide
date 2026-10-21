import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { DestinationCard } from '../components/common/DestinationCard';
import { BookmarkButton } from '../components/common/BookmarkButton';
import { StateMap } from '../components/map/StateMap';
import { StateCarousel } from '../components/common/StateCarousel';
import { festivalsData } from '../data/festivalsData';
import { personalitiesData } from '../data/personalitiesData';
import {
  getEmblemAnimalImage,
  getEmblemBirdImage,
  getEmblemFlowerImage,
  getEmblemTreeImage,
  getDanceImage,
  getCuisineImage
} from '../data/emblemsData';
import { getHindiState, getHindiOverview, hindiUI } from '../data/hindiTranslations';
import {
  MapPin,
  Calendar,
  Layers,
  BookOpen,
  Users,
  Compass,
  Sparkles,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Utensils,
  Music,
  Briefcase,
  Share2,
  TreeDeciduous,
  Clock,
  Landmark,
  Award,
  Globe,
  Sun,
  Droplets,
  Plane,
  Train,
  CheckCircle2,
  Heart,
  Volume2
} from 'lucide-react';

export const StateProfile = () => {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lang, setLang] = useState('en'); // 'en' | 'hi'

  useEffect(() => {
    const fetchStateData = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/states/${slug}`);
        if (response.success && response.data) {
          setData(response.data);
        }
      } catch (err) {
        console.error('Failed to load state profile:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStateData();
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return <LoadingSpinner text="Retrieving verified state archives..." />;
  }

  if (!data || !data.state) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">State or Territory Not Found</h2>
        <p className="text-sm text-slate-500">We could not find a verified record matching "{slug}".</p>
        <Link to="/states" className="inline-block py-2 px-4 rounded-xl bg-saffron-500 text-white font-semibold text-xs">
          Return to States Directory
        </Link>
      </div>
    );
  }

  const { state, destinations = [], personalities = [], festivals = [] } = data;
  const isUT = state.type === 'union_territory';

  // Multilingual derivations
  const hindiState = getHindiState(state?.slug);
  const isHindi = lang === 'hi';
  const displayName = isHindi && hindiState?.name ? hindiState.name : state.name;
  const displayCapital = isHindi && hindiState?.capital ? hindiState.capital : state.capital;
  const displayRegion = isHindi && hindiState?.region ? hindiState.region : `${state.region} India`;
  const displayOverview = isHindi ? getHindiOverview(state.slug, state.overview) : state.overview;

  // Merge festivals from API and local verified dataset to ensure photos are ALWAYS present
  const allStateFestivals = [
    ...festivals,
    ...festivalsData.filter(
      (f) => f.stateSlugs && f.stateSlugs.includes(state.slug) && !festivals.some((ef) => ef.slug === f.slug)
    ),
  ];

  // If still empty, synthesize rich festival cards from state.festivalsSummary.majorFestivals with photos
  const displayFestivals = allStateFestivals.length > 0
    ? allStateFestivals
    : (state.festivalsSummary?.majorFestivals || ['State Cultural Festival', 'Harvest Celebration']).map((festName, idx) => {
        const samplePhotos = [
          'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
        ];
        return {
          name: festName,
          slug: festName.toLowerCase().replace(/\s+/g, '-'),
          typicalMonthOrSeason: 'Seasonal Festival (Annual Celebration)',
          description: `${festName} is celebrated with immense cultural reverence, community feasts, traditional attire, and classical folk music throughout ${state.name}.`,
          culturalSignificance: `Preserves the ancient heritage, sacred values, and community solidarity of ${state.name}.`,
          traditions: ['Community prayers and processions', 'Traditional regional dance and folk music', 'Sharing signature festive sweets and delicacies'],
          imageUrl: samplePhotos[idx % samplePhotos.length],
        };
      });

  // Merge personalities from API and local verified dataset
  const displayPersonalities = [
    ...personalities,
    ...personalitiesData.filter(
      (p) => p.stateSlug === state.slug && !personalities.some((ep) => ep.slug === p.slug)
    ),
  ];

  const tabs = [
    { id: 'overview', label: isHindi ? hindiUI.tabs.overview : 'Overview', icon: Compass },
    { id: 'geography', label: isHindi ? hindiUI.tabs.geography : 'Geography & Maps', icon: Layers },
    { id: 'history', label: isHindi ? hindiUI.tabs.history : 'History & Timeline', icon: Clock },
    { id: 'culture', label: isHindi ? hindiUI.tabs.culture : 'Culture & Arts', icon: Music },
    { id: 'festivals', label: isHindi ? hindiUI.tabs.festivals : 'Festivals', icon: Calendar, badge: displayFestivals.length },
    { id: 'food', label: isHindi ? hindiUI.tabs.food : 'Food & Cuisine', icon: Utensils },
    { id: 'tourism', label: isHindi ? hindiUI.tabs.tourism : 'Tourism & Landmarks', icon: Landmark, badge: destinations.length },
    { id: 'personalities', label: isHindi ? hindiUI.tabs.personalities : 'Personalities', icon: Users, badge: displayPersonalities.length },
    { id: 'economy', label: isHindi ? hindiUI.tabs.economy : 'Economy & Industry', icon: Briefcase },
    { id: 'sources', label: isHindi ? hindiUI.tabs.sources : 'Sources & Citations', icon: ShieldCheck },
  ];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePronounce = () => {
    if (!('speechSynthesis' in window)) {
      alert(isHindi ? hindiUI.audio.unsupported : 'Speech synthesis not supported in this browser.');
      return;
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const textToSpeak = isHindi
      ? `${displayName}। राजधानी ${displayCapital} है। यह ${displayRegion} में स्थित है। ${displayOverview}`
      : `${state.name}. Capital is ${state.capital}. Located in ${state.region} India. ${state.overview}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = isHindi ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.92;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find((v) => v.lang.startsWith(isHindi ? 'hi' : 'en'));
    if (matchedVoice) utterance.voice = matchedVoice;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { label: isUT ? 'Union Territories' : 'States', path: '/states' },
          { label: state.name },
        ]}
      />

      {/* Hero Banner Section with Rich Visuals and Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-900 text-white">
          <div className="relative h-80 sm:h-96 md:h-[420px] w-full">
            <img
              src={state.bannerImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80'}
              alt={state.name}
              className="w-full h-full object-cover opacity-60 transform hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/40" />

            {/* Top Badges & Actions */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${
                  isUT ? 'bg-amber-500 text-white' : 'bg-saffron-600 text-white'
                }`}>
                  {isUT ? (isHindi ? hindiUI.metrics.typeUT : 'Union Territory') : (isHindi ? hindiUI.metrics.typeState : 'Indian State')}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20">
                  {displayRegion}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {/* Multilingual Toggle: English | हिन्दी */}
                <div className="inline-flex items-center p-0.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20">
                  <button
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                      lang === 'en' ? 'bg-saffron-500 text-white shadow-sm' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLang('hi')}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                      lang === 'hi' ? 'bg-saffron-500 text-white shadow-sm' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>

                <button
                  onClick={handleShare}
                  aria-label="Share State Profile"
                  className="p-2.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 transition-all transform hover:scale-105"
                  title="Copy link to clipboard"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <div className="bg-black/40 backdrop-blur-md rounded-full p-0.5 border border-white/20">
                  <BookmarkButton itemType="state" itemId={state._id || state.slug} title={state.name} slug={state.slug} />
                </div>
              </div>
            </div>

            {/* Bottom Title, Capital, and Quick Facts */}
            <div className="absolute bottom-6 left-6 right-6 z-10 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-saffron-300 font-semibold tracking-wide">
                <MapPin className="w-4 h-4 text-saffron-400" />
                <span>{isHindi ? hindiUI.metrics.capital : 'Capital'}: <strong className="text-white">{displayCapital}</strong></span>
                {state.formationDate && (
                  <>
                    <span className="text-slate-400">•</span>
                    <span>{isHindi ? 'स्थापना' : 'Formed'}: <strong className="text-white">{state.formationDate}</strong></span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-lg">
                  {displayName}
                </h1>
                {isHindi && hindiState?.name && (
                  <span className="text-sm sm:text-base font-semibold text-slate-300 drop-shadow">
                    ({state.name})
                  </span>
                )}

                {/* Interactive Audio Guide Pill Button */}
                <button
                  onClick={handlePronounce}
                  title={isSpeaking ? (isHindi ? 'ऑडियो गाइड रोकें' : 'Stop Audio Guide') : (isHindi ? 'ऑडियो गाइड सुनें' : 'Listen to Audio Guide')}
                  aria-label="Listen to audio guide"
                  className={`px-3.5 py-1.5 rounded-full border backdrop-blur-md transition-all flex items-center space-x-1.5 text-xs font-bold shadow-lg transform hover:scale-105 ${
                    isSpeaking 
                      ? 'bg-saffron-500 text-white border-saffron-300 animate-pulse' 
                      : 'bg-black/40 hover:bg-black/60 text-white border-white/25'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isSpeaking ? (isHindi ? 'ऑडियो रोकें' : 'Stop Audio') : (isHindi ? 'ऑडियो गाइड' : 'Audio Guide')}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl line-clamp-2 leading-relaxed drop-shadow">
                {displayOverview}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated State Rotating Visual Gallery Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StateCarousel state={state} destinations={destinations} />
      </div>

      {/* Navigation Tabs Bar with Active Highlighting */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer transform hover:scale-105 ${
                  isActive
                    ? 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-md shadow-saffron-500/20'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          
          {/* ================= A. OVERVIEW TAB ================= */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  {isHindi ? 'सामान्य अवलोकन एवं प्रमुख संकेतक' : 'General Overview & Key Indicators'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {displayOverview}
                </p>
              </div>

              {/* 4 Primary Statistical Cards with Interactive Hover */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="stat-box-hover p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {isHindi ? hindiUI.metrics.totalArea : 'Total Area'}
                  </span>
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {state.areaKm2 ? `${state.areaKm2.toLocaleString('en-IN')} km²` : 'N/A'}
                  </p>
                  <span className="text-[11px] text-slate-400">{isHindi ? 'आधिकारिक भौगोलिक क्षेत्रफल' : 'Official geographical area'}</span>
                </div>

                <div className="stat-box-hover p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {isHindi ? hindiUI.metrics.population : 'Population'}
                  </span>
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {state.population ? state.population.toLocaleString('en-IN') : 'N/A'}
                  </p>
                  <span className="text-[11px] text-slate-400">{isHindi ? 'भारत की जनगणना के अनुसार' : 'Census of India enumeration'}</span>
                </div>

                <div className="stat-box-hover p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {isHindi ? hindiUI.metrics.literacyRate : 'Literacy Rate'}
                  </span>
                  <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {state.literacyRate ? `${state.literacyRate}%` : 'N/A'}
                  </p>
                  {/* Visual progress bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-saffron-500 to-indiagreen-500 h-full rounded-full"
                      style={{ width: `${Math.min(state.literacyRate || 0, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="stat-box-hover p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {isHindi ? hindiUI.metrics.officialLanguages : 'Official Languages'}
                  </span>
                  <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1 truncate">
                    {state.officialLanguages?.join(', ') || 'N/A'}
                  </p>
                  <span className="text-[11px] text-slate-400">{isHindi ? 'संविधान की 8वीं अनुसूची' : 'Constitution 8th Schedule'}</span>
                </div>
              </div>

              {/* Dedicated Interactive State Map */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-saffron-500" />
                    <span>{isHindi ? 'राज्य मानचित्र, राजधानी एवं प्रमुख केंद्र' : 'Territory Map, Capital & Major Hubs'}</span>
                  </h4>
                  <button
                    onClick={() => setActiveTab('geography')}
                    className="text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline"
                  >
                    {isHindi ? 'विस्तृत भूगोल देखें →' : 'View Detailed Geography →'}
                  </button>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
                  <StateMap state={state} destinations={destinations} height="420px" />
                </div>
              </div>

              {/* Official State Emblems with Real Imagery */}
              {state.stateEmblems && (
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                    <TreeDeciduous className="w-4 h-4 text-emerald-500" />
                    <span>{isHindi ? 'राजकीय प्रतीक: वन्यजीव, वनस्पति एवं धरोहर' : 'State Symbols, Fauna & Flora'}</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    {/* State Animal */}
                    <div className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                      <div className="h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                        <img
                          src={getEmblemAnimalImage(state.stateEmblems.stateAnimal)}
                          alt={state.stateEmblems.stateAnimal || 'State Animal'}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=400&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full">
                          {isHindi ? hindiUI.emblems.animal : 'State Animal'}
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="font-extrabold text-slate-900 dark:text-white text-xs">{state.stateEmblems.stateAnimal || 'Official Animal'}</p>
                      </div>
                    </div>

                    {/* State Bird */}
                    <div className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                      <div className="h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                        <img
                          src={getEmblemBirdImage(state.stateEmblems.stateBird)}
                          alt={state.stateEmblems.stateBird || 'State Bird'}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=400&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full">
                          {isHindi ? hindiUI.emblems.bird : 'State Bird'}
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="font-extrabold text-slate-900 dark:text-white text-xs">{state.stateEmblems.stateBird || 'Official Bird'}</p>
                      </div>
                    </div>

                    {/* State Flower */}
                    <div className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                      <div className="h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                        <img
                          src={getEmblemFlowerImage(state.stateEmblems.stateFlower)}
                          alt={state.stateEmblems.stateFlower || 'State Flower'}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=400&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full">
                          {isHindi ? hindiUI.emblems.flower : 'State Flower'}
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="font-extrabold text-slate-900 dark:text-white text-xs">{state.stateEmblems.stateFlower || 'Official Flower'}</p>
                      </div>
                    </div>

                    {/* State Tree */}
                    <div className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                      <div className="h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                        <img
                          src={getEmblemTreeImage(state.stateEmblems.stateTree)}
                          alt={state.stateEmblems.stateTree || 'State Tree'}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=400&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                        />
                        <span className="absolute bottom-1.5 left-2 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full">
                          {isHindi ? hindiUI.emblems.tree : 'State Tree'}
                        </span>
                      </div>
                      <div className="p-3">
                        <p className="font-extrabold text-slate-900 dark:text-white text-xs">{state.stateEmblems.stateTree || 'Official Tree'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Official Portals Link */}
              {state.officialWebsite && (
                <div className="pt-2 flex items-center justify-between p-4 rounded-2xl bg-saffron-50/70 dark:bg-saffron-950/20 border border-saffron-200 dark:border-saffron-900/40 text-xs">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-saffron-600" />
                    <span className="font-bold text-slate-800 dark:text-slate-200">Official Government Web Portal:</span>
                  </div>
                  <a
                    href={state.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 font-bold text-saffron-600 dark:text-saffron-400 hover:underline"
                  >
                    <span>{state.officialWebsite}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          )}

          {/* ================= B. GEOGRAPHY TAB ================= */}
          {activeTab === 'geography' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Physical Geography, Topography & River Basins
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Comprehensive topographical landscape, river systems, climate classifications, and recorded forest reserves.
                </p>
              </div>

              {/* State Leaflet Map */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
                <StateMap state={state} destinations={destinations} height="460px" />
              </div>

              {/* Detailed Geography Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="interactive-card p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <Layers className="w-4 h-4 text-saffron-500" />
                    <span>Terrain & Topography</span>
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {state.geography?.terrain || 'Diverse physical relief comprising river plains, plateau formations, and undulating hill tracts.'}
                  </p>
                </div>

                <div className="interactive-card p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-2">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Climate & Seasonal Weather</span>
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {state.geography?.climate || 'Subtropical to tropical monsoon variations across seasons.'}
                  </p>
                </div>
              </div>

              {/* Rivers, Mountains, and Forests Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="interactive-card p-4.5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-blue-700 dark:text-blue-300 font-bold uppercase tracking-wider">
                    <Droplets className="w-4 h-4" />
                    <span>Major River Basins</span>
                  </div>
                  <p className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {state.geography?.majorRivers?.join(', ') || 'Various perennial and seasonal rivers'}
                  </p>
                  <p className="text-slate-500 text-[11px]">Key water resources & irrigation lifelines</p>
                </div>

                <div className="interactive-card p-4.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-amber-700 dark:text-amber-300 font-bold uppercase tracking-wider">
                    <Layers className="w-4 h-4" />
                    <span>Mountain Ranges & Hills</span>
                  </div>
                  <p className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {state.geography?.mountainRanges?.join(', ') || 'Plateaus, hills, and foothills'}
                  </p>
                  <p className="text-slate-500 text-[11px]">Primary orographic and watershed features</p>
                </div>

                <div className="interactive-card p-4.5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-emerald-700 dark:text-emerald-300 font-bold uppercase tracking-wider">
                    <TreeDeciduous className="w-4 h-4" />
                    <span>Recorded Forest Cover</span>
                  </div>
                  <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {state.geography?.forestCoverKm2 ? `${state.geography.forestCoverKm2.toLocaleString('en-IN')} km²` : 'Protected forest zones'}
                  </p>
                  <p className="text-slate-500 text-[11px]">Forest Survey of India assessment</p>
                </div>
              </div>
            </div>
          )}

          {/* ================= C. HISTORY TAB ================= */}
          {activeTab === 'history' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Historical Heritage & Chronological Milestones
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  From ancient settlements and medieval kingdoms to colonial resistance and state formation.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {state.history?.summary}
                </p>
              </div>

              {/* Vertical Interactive Timeline */}
              {state.history?.timeline && state.history.timeline.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-saffron-500" />
                    <span>Key Chronological Eras</span>
                  </h4>
                  <div className="space-y-6 pl-4 border-l-2 border-saffron-400 dark:border-saffron-600">
                    {state.history.timeline.map((item, idx) => (
                      <div key={idx} className="relative space-y-1.5 group">
                        <div className="absolute -left-[23px] top-1.5 w-3 h-3 rounded-full bg-saffron-500 border-2 border-white dark:border-slate-900 group-hover:scale-125 transition-transform" />
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xs px-2 py-0.5 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-800 dark:text-saffron-300">
                            {item.era}
                          </span>
                          {item.century && <span className="text-[11px] text-slate-400 font-mono">({item.century})</span>}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                          {item.event}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Historic Landmarks List */}
              {/* Historic Landmarks Photo Grid */}
              {state.history?.keySites && state.history.keySites.length > 0 && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                    <Landmark className="w-4 h-4 text-saffron-500" />
                    <span>Key Archaeological Sites & Historic Fortresses</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {state.history.keySites.map((site, i) => {
                      const siteImages = [
                        'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80',
                        'https://images.unsplash.com/photo-1608958435020-e8a7109ba809?auto=format&fit=crop&w=600&q=80',
                        'https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=600&q=80',
                        'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
                      ];
                      return (
                        <div key={i} className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                          <div className="h-32 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                            <img
                              src={siteImages[i % siteImages.length]}
                              alt={site}
                              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                            <span className="absolute bottom-2 left-2 right-2 text-xs font-bold text-white drop-shadow truncate">
                              🏛️ {site}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= D. CULTURE TAB (WITH PHOTOS) ================= */}
          {activeTab === 'culture' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Living Culture, Traditional Costumes & Folk Arts
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Centuries-old performing arts, indigenous textiles, folk instruments, and living social traditions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                {/* Dance Forms */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                  <div className="h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                    <img
                      src={getDanceImage(state.culture?.danceForms)}
                      alt={state.culture?.danceForms?.join(', ') || 'Dance & Performing Arts'}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                      <Music className="w-3.5 h-3.5 text-saffron-400" />
                      <span>Dance & Performing Arts</span>
                    </span>
                  </div>
                  <div className="p-5 space-y-1">
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                      {state.culture?.danceForms?.join(', ') || 'Traditional folk and classical dance forms.'}
                    </p>
                  </div>
                </div>

                {/* Traditional Clothing */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                  <div className="h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                    <img
                      src="https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80"
                      alt="Traditional Costumes"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Traditional Clothing & Handlooms</span>
                    </span>
                  </div>
                  <div className="p-5 space-y-1">
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                      {state.culture?.traditionalClothing || 'Regional ethnic handwoven textiles.'}
                    </p>
                  </div>
                </div>

                {/* Handicrafts */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                  <div className="h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                    <img
                      src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=600&q=80"
                      alt="Handicrafts"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Handicrafts & GI-Tagged Arts</span>
                    </span>
                  </div>
                  <div className="p-5 space-y-1">
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                      {state.culture?.artsAndCrafts?.join(', ') || 'Indigenous local crafts and handlooms.'}
                    </p>
                  </div>
                </div>

                {/* Music Forms */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition">
                  <div className="h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                    <img
                      src="https://images.unsplash.com/photo-1511185307590-3c29c11275ca?auto=format&fit=crop&w=600&q=80"
                      alt="Folk Music"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                      <Music className="w-3.5 h-3.5 text-blue-400" />
                      <span>Music & Folk Melodies</span>
                    </span>
                  </div>
                  <div className="p-5 space-y-1">
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
                      {state.culture?.musicForms?.join(', ') || 'Classical and indigenous folk music traditions.'}
                    </p>
                  </div>
                </div>
              </div>

              {state.culture?.customs && (
                <div className="p-4.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                  <strong className="text-amber-800 dark:text-amber-400">Living Customs & Social Practices:</strong> {state.culture.customs}
                </div>
              )}
            </div>
          )}

          {/* ================= E. FESTIVALS TAB (WITH RICH PHOTOS) ================= */}
          {activeTab === 'festivals' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Festivals & Cultural Celebrations
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {state.festivalsSummary?.summary || 'Festivals mark agricultural harvests, seasonal cycles, and sacred traditions.'}
                </p>
              </div>

              {/* Rich Festival Cards with Real Photography */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                {displayFestivals.map((fest, idx) => (
                  <div
                    key={fest.slug || idx}
                    className="interactive-card rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-sm flex flex-col justify-between group"
                  >
                    <div>
                      {/* Festival Photo with month badge */}
                      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                        <img
                          src={fest.imageUrl || 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80'}
                          alt={fest.name}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                        <div className="absolute top-3 left-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-saffron-600/90 text-white shadow-md backdrop-blur-md border border-saffron-400/30">
                            {fest.typicalMonthOrSeason || 'Annual Celebration'}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <h4 className="text-lg font-extrabold text-white drop-shadow-md">{fest.name}</h4>
                        </div>
                      </div>

                      {/* Content Description & Significance */}
                      <div className="p-5 space-y-3">
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {fest.description}
                        </p>

                        {fest.culturalSignificance && (
                          <div className="p-3 rounded-xl bg-saffron-50/70 dark:bg-saffron-950/20 border border-saffron-200/80 dark:border-saffron-900/40 text-[11px] text-saffron-900 dark:text-saffron-300">
                            <strong>Cultural Roots:</strong> {fest.culturalSignificance}
                          </div>
                        )}

                        {fest.traditions && fest.traditions.length > 0 && (
                          <div className="space-y-1.5 pt-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Signature Traditions:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {fest.traditions.map((tr, ti) => (
                                <span key={ti} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                  ✓ {tr}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <Link
                        to="/festivals"
                        className="text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:text-saffron-700 dark:hover:text-saffron-300 hover:underline inline-flex items-center space-x-1"
                      >
                        <span>Explore All National Festivals</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= F. FOOD & CUISINE TAB ================= */}
          {activeTab === 'food' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Regional Cuisine, Signature Flavours & Sweets
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Gastronomic philosophy, staple ingredients, iconic regional dishes, and confectionery.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {state.foodSummary?.summary}
                </p>
              </div>

              {/* Signature Dishes Grid with High-Definition Photos */}
              <div className="space-y-4">
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                  <Utensils className="w-4 h-4 text-saffron-500" />
                  <span>Signature Regional Dishes & Traditional Gastronomy</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                  {(state.foodSummary?.signatureDishes || []).map((dish, i) => {
                    const imgUrl = getCuisineImage(dish, i);

                    return (
                      <div
                        key={i}
                        className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                      >
                        <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                          <img
                            src={imgUrl}
                            alt={dish}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80';
                            }}
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-saffron-300 border border-white/20">
                            Traditional Delicacy
                          </span>
                          <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-slate-200 drop-shadow">
                            {state.name} Specialty
                          </span>
                        </div>

                        <div className="p-4 space-y-1">
                          <h5 className="font-extrabold text-slate-900 dark:text-white text-sm group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                            {dish}
                          </h5>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Authentic recipe prepared with indigenous spices and heritage culinary traditions.
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================= G. TOURISM & LANDMARKS TAB ================= */}
          {activeTab === 'tourism' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                    Tourist Attractions, Monuments & Travel Guide
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {state.tourismSummary?.summary}
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-saffron-50 dark:bg-saffron-950 text-saffron-800 dark:text-saffron-300 text-xs font-bold border border-saffron-200 dark:border-saffron-800 whitespace-nowrap">
                  Best Season: {state.tourismSummary?.bestTimeToVisit || 'October to March'}
                </div>
              </div>

              {/* Destination Cards Grid */}
              {destinations && destinations.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  {destinations.map((dest) => (
                    <div key={dest.slug} className="interactive-card">
                      <DestinationCard destination={dest} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                  <Landmark className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Catalogued Monuments & Landmarks</p>
                  <p className="text-xs text-slate-500">
                    Explore curated cultural destinations across {state.name} in the National Destinations portal.
                  </p>
                  <Link to="/destinations" className="inline-block mt-2 text-xs font-bold text-saffron-600 hover:underline">
                    Browse All 25 Destinations →
                  </Link>
                </div>
              )}

              {/* Travel Connectivity Guide */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 space-y-3">
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                  <Plane className="w-4 h-4 text-blue-500" />
                  <span>How to Reach & Connectivity</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-700 dark:text-slate-300">✈️ Air Travel:</span>
                    <p className="text-slate-500 dark:text-slate-400">Regular flights operate to {state.capital} and major regional airports connecting major Indian metros.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-slate-700 dark:text-slate-300">🚆 Rail Network:</span>
                    <p className="text-slate-500 dark:text-slate-400">Extensive Indian Railways broad gauge connectivity with Rajdhani, Shatabdi, and Vande Bharat expresses.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-slate-700 dark:text-slate-300">🛣️ Road Highways:</span>
                    <p className="text-slate-500 dark:text-slate-400">Well-maintained National Highways (NH) and state expressways connecting neighbouring territories.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= H. PERSONALITIES TAB ================= */}
          {activeTab === 'personalities' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Famous Personalities & Historical Luminaries
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Freedom fighters, visionary leaders, scientists, literary figures, and reformers hailing from {state.name}.
                </p>
              </div>

              {displayPersonalities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {displayPersonalities.map((p, idx) => (
                    <div
                      key={p.slug || idx}
                      className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                          <img
                            src={p.imageUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80'}
                            alt={p.name}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80';
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-saffron-600/90 text-white shadow-md backdrop-blur-md">
                            {p.field}
                          </span>
                          {p.era && (
                            <span className="absolute top-3 right-3 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-black/60 text-slate-300 backdrop-blur-md">
                              {p.era}
                            </span>
                          )}
                          <span className="absolute bottom-2.5 left-3 text-sm font-extrabold text-white drop-shadow">
                            {p.name}
                          </span>
                        </div>

                        <div className="p-5 space-y-3">
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                            {p.shortBio}
                          </p>

                          {p.achievements && p.achievements.length > 0 && (
                            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Key Contributions:</span>
                              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                                {p.achievements.slice(0, 3).map((ach, i) => (
                                  <li key={i} className="flex items-start space-x-1.5">
                                    <span className="text-saffron-500 font-bold">•</span>
                                    <span>{ach}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                  <Users className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Illustrious Personalities of {state.name}</p>
                  <p className="text-xs text-slate-500">
                    Notable freedom fighters, scientists, and educators associated with {state.name} are featured in the National Luminaries Archive.
                  </p>
                  <Link to="/personalities" className="inline-block mt-2 text-xs font-bold text-saffron-600 hover:underline">
                    Browse National Luminaries Archive →
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* ================= I. ECONOMY & INDUSTRY TAB (WITH PHOTOS) ================= */}
          {activeTab === 'economy' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                  Economy, Agriculture & Key Industrial Sectors
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Gross State Domestic Product contribution, primary agrarian produce, and manufacturing hubs.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {state.economy?.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                {/* Major Industries */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className="h-32 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                      <img
                        src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
                        alt="Major Industries"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                        <span>Major Industries & Manufacturing</span>
                      </span>
                    </div>
                    <div className="p-4">
                      <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 font-medium">
                        {(state.economy?.majorIndustries || []).map((ind, i) => (
                          <li key={i} className="flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <span>{ind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Agricultural Produce */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className="h-32 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                      <img
                        src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80"
                        alt="Agriculture"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                        <TreeDeciduous className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Agricultural & Cash Crops</span>
                      </span>
                    </div>
                    <div className="p-4">
                      <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 font-medium">
                        {(state.economy?.agriculturalProducts || []).map((ag, i) => (
                          <li key={i} className="flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span>{ag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Notable Institutions */}
                <div className="group rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 shadow-sm hover:shadow-md transition flex flex-col justify-between">
                  <div>
                    <div className="h-32 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                      <img
                        src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"
                        alt="Institutions"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center space-x-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                        <span>Premier Institutes & Centers</span>
                      </span>
                    </div>
                    <div className="p-4">
                      <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 font-medium">
                        {(state.economy?.notableInstitutions || []).map((inst, i) => (
                          <li key={i} className="flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>{inst}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= J. SOURCES & CITATIONS TAB ================= */}
          {activeTab === 'sources' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center space-x-2 text-emerald-600 border-b border-slate-100 dark:border-slate-800 pb-4">
                <ShieldCheck className="w-6 h-6" />
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Verified Institutional Sources & Citations
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Data integrity verified against official government gazettes, Census of India, and ASI archives.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {(state.sources || []).map((src, i) => (
                  <div
                    key={i}
                    className="interactive-card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{src.title}</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">{src.publisher || 'Government of India Repository'}</p>
                    </div>
                    {src.url && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-saffron-600 dark:text-saffron-400 font-bold hover:bg-saffron-50 dark:hover:bg-saffron-950 border border-slate-200 dark:border-slate-700 flex items-center space-x-1"
                        title="Open Source URL"
                      >
                        <span>Verify Portal</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-300">
                Found a typo or recently updated administrative statistic?{' '}
                <Link to="/contact" className="font-bold underline text-amber-900 dark:text-amber-200">
                  Submit a factual verification note →
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
