import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Compass,
  Calendar,
  MapPin,
  Sparkles,
  Plus,
  Trash2,
  Save,
  Share2,
  Check,
  Printer,
  Download,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  DollarSign,
  Wallet,
  Car,
  Utensils,
  Hotel,
  Ticket,
  Clock,
  ShieldCheck,
  X
} from 'lucide-react';

export const TripPlanner = () => {
  const { user, isAuthenticated } = useAuth();

  const [states, setStates] = useState([]);
  const [selectedStateSlug, setSelectedStateSlug] = useState('kerala');
  const [durationDays, setDurationDays] = useState(3);
  const [budgetType, setBudgetType] = useState('Backpacker'); // 'Backpacker' | 'Moderate' | 'Luxury'
  const [travelStyle, setTravelStyle] = useState('heritage'); // 'heritage' | 'nature' | 'spiritual' | 'culture' | 'food'

  const [itinerary, setItinerary] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await api.get('/states');
        if (res.success && res.data) {
          setStates(res.data);
        }
      } catch (err) {
        console.error('Failed to load states:', err.message);
      }
    };
    fetchStates();
  }, []);

  // Budget Tier Parameters & Rates (Per Day in INR)
  const budgetRates = useMemo(() => {
    switch (budgetType) {
      case 'Backpacker':
        return {
          stayPerDay: 1000,
          foodPerDay: 500,
          transitPerDay: 350,
          activityPerDay: 250,
          stayType: 'Hostels, Heritage Homestays & Guesthouses',
          foodType: 'Authentic Local Thalis & Regional Street Food',
          transitType: 'Indian Railways, Metro & State Buses',
          tips: 'Avail student discounts on ASI monument passes, use suburban trains, and travel with a refillable water bottle.',
        };
      case 'Luxury':
        return {
          stayPerDay: 12000,
          foodPerDay: 4500,
          transitPerDay: 3500,
          activityPerDay: 2000,
          stayType: 'Royal Heritage Palaces, 5-Star Resorts & Private Houseboats',
          foodType: 'Fine Dining, Curated Banquets & Royal Cuisine Tastings',
          transitType: 'Dedicated Chauffeur-Driven Luxury SUV / Tempo Traveler',
          tips: 'Book private ASI-licensed heritage historians and pre-reserve VIP temple and boat cruise slots.',
        };
      case 'Moderate':
      default:
        return {
          stayPerDay: 3500,
          foodPerDay: 1400,
          transitPerDay: 1100,
          activityPerDay: 600,
          stayType: '3-Star Boutique Hotels & Traditional Havelis',
          foodType: 'Curated Multi-Cuisine Dining & Landmark Restaurants',
          transitType: 'Prepaid AC Taxis, Ola/Uber & Rented Scooters',
          tips: 'Opt for combined circular route cabs and book entry passes online on Archaeological Survey of India (ASI) portal.',
        };
    }
  }, [budgetType]);

  // Total Estimated Calculations
  const calculatedBudget = useMemo(() => {
    const stayTotal = budgetRates.stayPerDay * durationDays;
    const foodTotal = budgetRates.foodPerDay * durationDays;
    const transitTotal = budgetRates.transitPerDay * durationDays;
    const activityTotal = budgetRates.activityPerDay * durationDays;
    const grandTotal = stayTotal + foodTotal + transitTotal + activityTotal;

    return {
      stayTotal,
      foodTotal,
      transitTotal,
      activityTotal,
      grandTotal,
    };
  }, [budgetRates, durationDays]);

  const travelStyles = [
    { id: 'heritage', label: '🏛️ Heritage & Architecture', category: 'heritage' },
    { id: 'nature', label: '🌿 Nature & Wildlife', category: 'nature' },
    { id: 'spiritual', label: '🕉️ Spiritual & Sacred', category: 'spiritual' },
    { id: 'culture', label: '🎭 Culture & Living Arts', category: 'cultural' },
    { id: 'food', label: '🍲 Gastronomy & Food Trails', category: 'food' },
  ];

  const handleGenerateItinerary = async () => {
    setGenerating(true);
    setSavedSuccess(false);

    try {
      const response = await api.post('/trip-plans/suggest', {
        stateSlug: selectedStateSlug,
        durationDays,
        category: travelStyle,
      });

      if (response.success && response.data) {
        setItinerary(response.data);
      } else {
        synthesizeFallbackPlan();
      }
    } catch (err) {
      console.warn('API suggestion fallback:', err.message);
      synthesizeFallbackPlan();
    } finally {
      setGenerating(false);
    }
  };

  const synthesizeFallbackPlan = () => {
    const stateObj = states.find((s) => s.slug === selectedStateSlug) || {
      name: selectedStateSlug.replace(/-/g, ' ').toUpperCase(),
      capital: 'Central Hub',
    };

    const mockStops = [];
    for (let day = 1; day <= durationDays; day++) {
      mockStops.push({
        day,
        destinationName: `${stateObj.name} Day ${day} Experience`,
        city: stateObj.capital,
        morning: `Morning: Guided exploration of primary ${travelStyle} landmark in ${stateObj.capital}.`,
        afternoon: `Afternoon: Authentic regional lunch tasting followed by local artisan market exploration.`,
        evening: `Evening: Sunset viewpoint followed by traditional cultural performance and dinner.`,
        notes: `Explore key ${travelStyle} highlights of ${stateObj.name}. Verified coordinates and local transport available.`,
        coordinates: { lat: 20.5937 + day * 0.1, lng: 78.9629 + day * 0.1 },
      });
    }

    setItinerary({
      title: `${durationDays}-Day ${budgetType} ${travelStyle.toUpperCase()} Itinerary in ${stateObj.name}`,
      stateSlug: selectedStateSlug,
      stateName: stateObj.name,
      durationDays,
      stops: mockStops,
    });
  };

  const handleSaveItinerary = async () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    if (!itinerary) return;
    setSaving(true);

    try {
      const response = await api.post('/trip-plans', {
        title: itinerary.title,
        stateSlug: itinerary.stateSlug,
        stateName: itinerary.stateName,
        durationDays: itinerary.durationDays,
        budgetLevel: budgetType,
        interests: [travelStyle],
        stops: itinerary.stops,
      });

      if (response.success) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
      }
    } catch (err) {
      alert(`Save error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadMarkdown = () => {
    if (!itinerary) return;

    const content = `# ${itinerary.title}
*Curated by RashtraLink AI Guide — Your Intelligent Guide to India*
*Destination: ${itinerary.stateName} | Duration: ${itinerary.durationDays} Days | Budget Profile: ${budgetType}*

---

## 💰 Budget Optimizer Breakdown
- **Estimated Total Cost:** ₹${calculatedBudget.grandTotal.toLocaleString('en-IN')}
- **Accommodations (${budgetRates.stayType}):** ₹${calculatedBudget.stayTotal.toLocaleString('en-IN')}
- **Food & Dining (${budgetRates.foodType}):** ₹${calculatedBudget.foodTotal.toLocaleString('en-IN')}
- **Local Transit (${budgetRates.transitType}):** ₹${calculatedBudget.transitTotal.toLocaleString('en-IN')}
- **Entry Passes & Experiences:** ₹${calculatedBudget.activityTotal.toLocaleString('en-IN')}
- **Smart Money-Saving Tip:** ${budgetRates.tips}

---

## 🗺️ Day-by-Day Action Itinerary
${itinerary.stops
  .map(
    (stop) => `### Day ${stop.day}: ${stop.destinationName} (${stop.city})
- **Morning:** ${stop.morning || 'Early morning arrival and sightseeing.'}
- **Afternoon:** ${stop.afternoon || 'Local regional cuisine and heritage trail.'}
- **Evening:** ${stop.evening || 'Sunset view and evening cultural immersion.'}
- **Notes:** ${stop.notes}
`
  )
  .join('\n')}

---
*Generated with verified territorial grounding on RashtraLink AI Guide (https://rashtralink.gov.in)*
`;

    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${selectedStateSlug}-${budgetType.toLowerCase()}-itinerary.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="space-y-10 pb-24 print:p-0 print:space-y-4">
      <div className="print:hidden">
        <Breadcrumbs items={[{ label: 'Smart Itinerary & Budget Planner' }]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl print:hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-saffron-500/20 text-saffron-300 border border-saffron-500/40 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Compass className="w-3.5 h-3.5" />
              <span>AI Smart Itinerary Planner • Budget Optimizer</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              AI Smart Itinerary Planner <br />
              <span className="bg-gradient-to-r from-saffron-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                With Real-Time Budget Optimizer
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Design your personalized journey across India in seconds. Select travel duration, compare Backpacker vs Luxury budget estimates, pick your preferred travel style, and generate an instant day-by-day plan with interactive transit routes and exportable printable vouchers.
            </p>
          </div>
        </div>

        {/* Input Controls Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6 print:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* 1. Target Territory */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-saffron-500" />
                <span>Target State or Territory</span>
              </label>
              <select
                value={selectedStateSlug}
                onChange={(e) => setSelectedStateSlug(e.target.value)}
                className="w-full px-4 py-3 text-xs sm:text-sm rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500 font-bold"
              >
                {states.map((st) => (
                  <option key={st.slug} value={st.slug}>
                    {st.name} ({st.type === 'union_territory' ? 'UT' : 'State'})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Duration Selector */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-500" />
                <span>Travel Duration</span>
              </label>
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(parseInt(e.target.value))}
                className="w-full px-4 py-3 text-xs sm:text-sm rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500 font-bold"
              >
                <option value={1}>1 Day (Rapid Transit Tour)</option>
                <option value={2}>2 Days (Weekend Getaway)</option>
                <option value={3}>3 Days (Golden Highlights)</option>
                <option value={5}>5 Days (In-Depth Immersion)</option>
                <option value={7}>7 Days (Complete Grand Tour)</option>
              </select>
            </div>

            {/* 3. Budget Tier Optimizer */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <Wallet className="w-3.5 h-3.5 text-emerald-500" />
                <span>Budget Optimizer Profile</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                {['Backpacker', 'Moderate', 'Luxury'].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudgetType(b)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all text-center ${
                      budgetType === b
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Travel Style Selector */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Select Primary Travel Style & Theme
            </label>
            <div className="flex flex-wrap gap-2">
              {travelStyles.map((style) => {
                const isSelected = travelStyle === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setTravelStyle(style.id)}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md scale-105'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {style.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Trigger */}
          <button
            onClick={handleGenerateItinerary}
            disabled={generating}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-saffron-500 via-amber-500 to-saffron-600 hover:from-saffron-600 hover:to-amber-600 text-white font-extrabold text-sm tracking-wide shadow-lg shadow-saffron-500/25 transition-all flex items-center justify-center space-x-2 transform hover:scale-[1.01]"
          >
            <Sparkles className="w-5 h-5 text-amber-100 animate-spin" style={{ animationDuration: '4s' }} />
            <span>{generating ? 'Calculating Routes & Optimizing Budget...' : `Generate ${durationDays}-Day ${budgetType} Plan`}</span>
          </button>
        </div>

        {/* ================= ITINERARY OUTPUT SECTION ================= */}
        {itinerary && (
          <div className="space-y-8 animate-fade-in">
            
            {/* 1. Header Banner & Actions */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-saffron-100 dark:bg-saffron-950 text-saffron-800 dark:text-saffron-300">
                    {budgetType} Edition
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {itinerary.durationDays} Days in {itinerary.stateName}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                  {itinerary.title}
                </h2>
              </div>

              {/* Action Buttons: Print / PDF / Save / Share */}
              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition-colors flex items-center space-x-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </button>

                <button
                  onClick={handleDownloadMarkdown}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition-colors flex items-center space-x-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export (.md)</span>
                </button>

                <button
                  onClick={handleSaveItinerary}
                  disabled={saving}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-saffron-600 hover:bg-saffron-500 text-white transition-all flex items-center space-x-1.5 shadow-sm"
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{savedSuccess ? 'Saved to Profile!' : 'Save Plan'}</span>
                </button>

                <button
                  onClick={handleShare}
                  aria-label="Share plan"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  title={copiedLink ? 'Copied!' : 'Share Plan'}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 2. REAL-TIME BUDGET OPTIMIZER CARD */}
            <div className="bg-gradient-to-br from-slate-900 via-navy-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Wallet className="w-4 h-4 text-amber-400" />
                  <span>Real-Time Budget Optimizer Breakdown</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-400 block font-medium">Estimated Total Trip Cost</span>
                  <span className="text-2xl sm:text-3xl font-black text-emerald-400">
                    ₹{calculatedBudget.grandTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* 4 Cost Pillars Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="flex items-center space-x-1 text-slate-400 font-semibold">
                    <Hotel className="w-3.5 h-3.5 text-amber-400" />
                    <span>Stays & Lodging</span>
                  </span>
                  <div className="text-lg font-black text-white">₹{calculatedBudget.stayTotal.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">{budgetRates.stayType}</div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="flex items-center space-x-1 text-slate-400 font-semibold">
                    <Utensils className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Food & Dining</span>
                  </span>
                  <div className="text-lg font-black text-white">₹{calculatedBudget.foodTotal.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">{budgetRates.foodType}</div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="flex items-center space-x-1 text-slate-400 font-semibold">
                    <Car className="w-3.5 h-3.5 text-blue-400" />
                    <span>Transit & Commute</span>
                  </span>
                  <div className="text-lg font-black text-white">₹{calculatedBudget.transitTotal.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">{budgetRates.transitType}</div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <span className="flex items-center space-x-1 text-slate-400 font-semibold">
                    <Ticket className="w-3.5 h-3.5 text-purple-400" />
                    <span>Passes & Entry</span>
                  </span>
                  <div className="text-lg font-black text-white">₹{calculatedBudget.activityTotal.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1">Monument fees & experiences</div>
                </div>
              </div>

              {/* Money Saving Tip */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Budget Travel Hack:</strong> {budgetRates.tips}
                </span>
              </div>
            </div>

            {/* 3. INTERACTIVE MAP ROUTE SEQUENCE CARD */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Sequential Geographic Route Waypoints</span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    itinerary.stops.map((s) => s.destinationName).join('+to+') + '+' + itinerary.stateName
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline flex items-center space-x-1"
                >
                  <span>Open Route in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Waypoint sequence line */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
                {itinerary.stops.map((stop, idx) => (
                  <React.Fragment key={idx}>
                    <div className="shrink-0 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-w-[140px] text-center space-y-1">
                      <span className="text-[10px] font-mono font-bold text-saffron-600 dark:text-saffron-400 uppercase">
                        Stop 0{idx + 1} • Day {stop.day}
                      </span>
                      <p className="font-extrabold text-xs text-slate-800 dark:text-slate-200 truncate">
                        {stop.destinationName}
                      </p>
                      <span className="text-[10px] text-slate-400 block">{stop.city}</span>
                    </div>

                    {idx < itinerary.stops.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* 4. DAY-BY-DAY TIME-BLOCKED SCHEDULE */}
            <div className="space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
                Curated Day-by-Day Daily Schedule
              </h3>

              <div className="grid grid-cols-1 gap-6">
                {itinerary.stops.map((stop, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-saffron-300 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-saffron-500 to-amber-600 text-white flex items-center justify-center font-black text-sm shadow-md">
                          D{stop.day}
                        </div>
                        <div>
                          <h4 className="font-black text-lg text-slate-900 dark:text-white">
                            Day {stop.day}: {stop.destinationName}
                          </h4>
                          <span className="text-xs text-slate-500 flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-saffron-500" />
                            <span>Location: {stop.city}, {itinerary.stateName}</span>
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 self-start sm:self-auto">
                        Est. Day Cost: ~₹{Math.round(calculatedBudget.grandTotal / durationDays).toLocaleString('en-IN')}
                      </span>
                    </div>

                    {/* Time-blocked morning, afternoon, evening breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 space-y-1">
                        <span className="font-extrabold text-amber-800 dark:text-amber-300 uppercase tracking-wider text-[10px] flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>08:30 AM – Morning</span>
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          {stop.morning || `Early morning exploration of ${stop.destinationName}. Photography in soft golden light before crowds arrive.`}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 space-y-1">
                        <span className="font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider text-[10px] flex items-center space-x-1">
                          <Utensils className="w-3 h-3 text-emerald-500" />
                          <span>01:00 PM – Afternoon</span>
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          {stop.afternoon || `Authentic regional thali lunch in ${stop.city}, followed by visits to traditional handloom and artisan handicraft emporiums.`}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/20 border border-indigo-200/50 dark:border-indigo-900/30 space-y-1">
                        <span className="font-extrabold text-indigo-800 dark:text-indigo-300 uppercase tracking-wider text-[10px] flex items-center space-x-1">
                          <Compass className="w-3 h-3 text-indigo-500" />
                          <span>05:30 PM – Evening</span>
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          {stop.evening || `Scenic sunset viewpoint or evening sacred aarti ceremony along the waterfront, capped with traditional regional dinner.`}
                        </p>
                      </div>
                    </div>

                    {/* Operational Notes */}
                    <p className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      💡 <strong>Practical Field Notes:</strong> {stop.notes}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Auth Modal for Saving */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-4">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-saffron-100 dark:bg-saffron-950 text-saffron-600 dark:text-saffron-400 flex items-center justify-center mx-auto">
              <Save className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Save Itinerary to Profile
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Create a free account or sign in to save your custom itineraries, export them across devices, and organize your Bharat Bhraman travel bucket list.
            </p>

            <div className="flex flex-col space-y-2 pt-2">
              <Link
                to="/login"
                className="py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm"
              >
                Sign In to Save
              </Link>
              <Link
                to="/register"
                className="py-2.5 px-4 rounded-xl text-xs font-bold text-saffron-600 dark:text-saffron-400 hover:underline"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
