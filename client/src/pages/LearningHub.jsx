import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import {
  BookOpen,
  Layers,
  Sparkles,
  Award,
  CheckCircle,
  ArrowRight,
  Clock,
  Compass,
  Download,
  FileText,
  Volume2,
  Check
} from 'lucide-react';
import { getHindiState, getHindiOverview, hindiUI } from '../data/hindiTranslations';

export const LearningHub = () => {
  const [states, setStates] = useState([]);
  const [selectedStateSlug, setSelectedStateSlug] = useState('rajasthan');
  const [summaryData, setSummaryData] = useState(null);
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [triviaAnswer, setTriviaAnswer] = useState(null);
  const [notesLang, setNotesLang] = useState('en'); // 'en' | 'hi'
  const [isSpeakingNotes, setIsSpeakingNotes] = useState(false);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await api.get('/states');
        if (res.success) setStates(res.data || []);
      } catch (err) {
        console.error('Failed to load states:', err.message);
      }
    };
    fetchStates();
  }, []);

  const handleGenerateStudyNotes = async () => {
    setGeneratingSummary(true);
    try {
      const response = await api.post('/ai/summary', { stateSlug: selectedStateSlug });
      if (response.success && response.data) {
        setSummaryData(response.data);
      }
    } catch (err) {
      alert(`Study note error: ${err.message}`);
    } finally {
      setGeneratingSummary(false);
    }
  };

  const handleDownloadFactsheet = () => {
    if (!summaryData) return;
    setDownloading(true);

    const markdownDoc = `# ${summaryData.title}
*Curated & Grounded Study Factsheet — RashtraLink AI Guide*
*Territory: ${summaryData.stateName} | Administrative Capital: ${summaryData.capital}*

---

## 1. Crucial Statistical Metrics
${summaryData.keyFacts?.map((f) => `- ${f}`).join('\n')}

## 2. Geography & Natural Terrain
${summaryData.geographySummary}

## 3. Cultural Heritage, Dances & Arts
${summaryData.culturalSummary}

## 4. Gastronomy & Living Celebrations
${summaryData.foodAndFestivals || 'Refer to the verified state profile for detailed regional dishes and sacred festivals.'}

## 5. Economic & Industrial Drivers
${summaryData.economicHighlights || 'Refer to the verified state profile for agricultural and industrial indicators.'}

---
*Verified Official References:*
${(summaryData.sources || []).map((s) => `- [${s.title}](${s.url || '#'})`).join('\n') || '- National Portal of India (india.gov.in)\n- Archaeological Survey of India (asi.nic.in)'}
`;

    const blob = new Blob([markdownDoc], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${selectedStateSlug}-exam-factsheet.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setTimeout(() => setDownloading(false), 1500);
  };

  const handleSpeakNotes = () => {
    if (!('speechSynthesis' in window)) {
      alert(notesLang === 'hi' ? hindiUI.audio.unsupported : 'Speech synthesis not supported in this browser.');
      return;
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeakingNotes(false);
      return;
    }
    if (!summaryData) return;

    const isH = notesLang === 'hi';
    const hInfo = getHindiState(selectedStateSlug);
    const textToSpeak = isH
      ? `${hInfo?.name || summaryData.stateName} परीक्षा अध्ययन नोट्स। राजधानी ${hInfo?.capital || summaryData.capital}। ${getHindiOverview(selectedStateSlug, summaryData.geographySummary)}`
      : `${summaryData.title}. Capital is ${summaryData.capital}. Key highlights: ${summaryData.keyFacts?.slice(0, 3).join('. ')}. ${summaryData.geographySummary}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = isH ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.92;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find((v) => v.lang.startsWith(isH ? 'hi' : 'en'));
    if (matchedVoice) utterance.voice = matchedVoice;

    utterance.onend = () => setIsSpeakingNotes(false);
    utterance.onerror = () => setIsSpeakingNotes(false);
    setIsSpeakingNotes(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-12 pb-24">
      <Breadcrumbs items={[{ label: 'Student Learning Hub' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-800 dark:text-saffron-300 text-xs font-bold uppercase tracking-wider border border-saffron-300 dark:border-saffron-900/60">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academic & Competitive Exam Preparation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight heading-accent-line">
            India Student Learning Center
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Prepare for academic courses and competitive examinations (UPSC, State PSC, SSC, CUET) with verified state profiles, timed quizzes, active recall flashcards, and syllabus-oriented revision summaries.
          </p>
        </div>

        {/* Feature Cards Grid with High-Res Photographic Headers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 1. Quizzes Card */}
          <div className="interactive-card bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between group">
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80"
                  alt="Knowledge Quizzes"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500 text-white shadow-sm backdrop-blur-md">
                    Timed Quizzes • Scoring
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-extrabold text-xl text-white drop-shadow-md">Knowledge Quizzes</h3>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  Server-graded multi-level tests on Indian constitution, geography, rivers, and cultural arts. Review every question with comprehensive factual explanations.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                to="/quizzes"
                className="w-full py-3 px-4 rounded-2xl text-xs font-extrabold bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-center hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <span>Take Practice Quizzes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 2. Flashcards Card */}
          <div className="interactive-card bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between group">
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80"
                  alt="Active Recall Flashcards"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white shadow-sm backdrop-blur-md">
                    5 Decks • Audio Pronunciation
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-extrabold text-xl text-white drop-shadow-md">Active Recall Flashcards</h3>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  3D flip cards covering 36 capitals, classical dances, freedom fighters, and festivals. Features audio pronunciation, keyboard controls, and mastery tracking.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                to="/flashcards"
                className="w-full py-3 px-4 rounded-2xl text-xs font-extrabold bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white text-center transition-all flex items-center justify-center space-x-1.5 shadow-md"
              >
                <span>Study 5 Flashcard Decks</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 3. State Comparison Tool Card */}
          <div className="interactive-card bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between group">
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80"
                  alt="State Comparison"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-600 text-white shadow-sm backdrop-blur-md">
                    Dynamic Matrix • Presets
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-extrabold text-xl text-white drop-shadow-md">State Comparison Tool</h3>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  Compare 2 to 4 states side-by-side with 6 curated thematic presets, normalized literacy and area progress meters, and categorical deep dives.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                to="/compare"
                className="w-full py-3 px-4 rounded-2xl text-xs font-extrabold bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-center hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <span>Compare Indian States</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 4. Geo-Guesser: India Edition Card */}
          <div className="interactive-card bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between group">
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80"
                  alt="Geo-Guesser India Edition"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-rose-600 text-white shadow-sm backdrop-blur-md">
                    15s Rapid Game • Streaks
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-extrabold text-xl text-white drop-shadow-md">Geo-Guesser: India</h3>
                </div>
              </div>

              <div className="p-6 space-y-2">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  Gamified spatial challenge! Identify states & UTs from iconic photos, geographic silhouettes, and clues under a 15-second timer with streak multipliers.
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                to="/geo-guesser"
                className="w-full py-3 px-4 rounded-2xl text-xs font-extrabold bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white text-center transition-all flex items-center justify-center space-x-1.5 shadow-md"
              >
                <span>Play Geo-Guesser Game</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* INTERACTIVE DAILY TRIVIA DRILL */}
        <div className="bg-gradient-to-r from-slate-900 via-navy-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Interactive Daily Competitive Exam Drill</span>
            </div>
            <span className="text-[11px] px-3 py-1 rounded-full bg-white/10 text-slate-300 font-mono">
              UPSC / State PSC Rapid Recall
            </span>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg sm:text-2xl font-black text-white leading-snug">
              Question: Which Indian state possesses the longest mainland coastline, stretching over 1,600 km?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
              {[
                { name: 'Andhra Pradesh', isCorrect: false },
                { name: 'Gujarat', isCorrect: true },
                { name: 'Tamil Nadu', isCorrect: false },
                { name: 'Maharashtra', isCorrect: false },
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setTriviaAnswer(opt.name)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                    triviaAnswer === opt.name
                      ? opt.isCorrect
                        ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg ring-2 ring-emerald-400/50'
                        : 'bg-rose-600 text-white border-rose-400 shadow-lg'
                      : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border-slate-700'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <span className="font-mono text-slate-400">0{i + 1}.</span>
                    <span>{opt.name}</span>
                  </span>
                  {triviaAnswer === opt.name && (
                    <span className="text-xs uppercase font-extrabold">
                      {opt.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {triviaAnswer && (
              <div
                className={`p-4 rounded-2xl border text-xs leading-relaxed animate-fade-in ${
                  triviaAnswer === 'Gujarat'
                    ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
                    : 'bg-amber-950/60 border-amber-500/50 text-amber-200'
                }`}
              >
                {triviaAnswer === 'Gujarat' ? (
                  <p>
                    🎉 <strong>Spot on!</strong> Gujarat boasts the longest mainland coastline in India (~1,600 km), bounded by the Arabian Sea and the gulfs of Kutch and Khambhat. Andhra Pradesh ranks second nationally with ~974 km.
                  </p>
                ) : (
                  <p>
                    💡 <strong>Factual Clarification:</strong> The correct answer is <strong>Gujarat</strong> with ~1,600 km. Andhra Pradesh has the second longest coastline (~974 km) and Tamil Nadu ranks third (~906 km).
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* AI STUDY REVISION NOTE GENERATOR */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Grounded Revision Summarizer</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
              Instant State Exam Revision Notes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Select any of India's 28 States or 8 Union Territories to generate structured, syllabus-oriented revision bullet points synthesized directly from the verified database.
            </p>
          </div>

          {/* Select and generate bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-xl">
            <select
              value={selectedStateSlug}
              onChange={(e) => setSelectedStateSlug(e.target.value)}
              className="w-full sm:flex-1 px-4 py-3 text-xs rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500 font-bold shadow-xs"
            >
              {states.map((st) => (
                <option key={st.slug} value={st.slug}>
                  {st.name} ({st.type === 'union_territory' ? 'UT' : 'State'})
                </option>
              ))}
            </select>
            <button
              onClick={handleGenerateStudyNotes}
              disabled={generatingSummary}
              className="w-full sm:w-auto px-7 py-3 rounded-2xl text-xs font-extrabold bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white transition-all flex items-center justify-center space-x-2 whitespace-nowrap shadow-md transform hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>{generatingSummary ? 'Synthesizing...' : 'Generate Notes'}</span>
            </button>
          </div>

          {/* Generated Study Notes Display */}
          {summaryData && (
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-6 animate-fade-in shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
                <div>
                  <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
                    {notesLang === 'hi'
                      ? `${getHindiState(selectedStateSlug)?.name || summaryData.stateName} परीक्षा अध्ययन सारांश`
                      : summaryData.title}
                  </h3>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center space-x-1 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{notesLang === 'hi' ? 'सत्यापित अभिलेखागार डेटाबेस • प्रामाणिक विवरण' : 'Verified Database Grounding • Zero Hallucination'}</span>
                  </span>
                </div>

                {/* Multilingual Toggle & Action Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {/* Language Toggle */}
                  <div className="inline-flex items-center p-0.5 rounded-full bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600">
                    <button
                      onClick={() => setNotesLang('en')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                        notesLang === 'en' ? 'bg-saffron-500 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      onClick={() => setNotesLang('hi')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                        notesLang === 'hi' ? 'bg-saffron-500 text-white shadow-xs' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>

                  {/* Audio Guide Button */}
                  <button
                    onClick={handleSpeakNotes}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-1.5 shadow-sm ${
                      isSpeakingNotes
                        ? 'bg-saffron-500 text-white border-saffron-400 animate-pulse'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-saffron-300'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{isSpeakingNotes ? (notesLang === 'hi' ? 'ऑडियो रोकें' : 'Stop Audio') : (notesLang === 'hi' ? 'ऑडियो गाइड' : 'Audio Guide')}</span>
                  </button>

                  {/* 📥 DOWNLOAD FACTSHEET BUTTON */}
                  <button
                    onClick={handleDownloadFactsheet}
                    disabled={downloading}
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold hover:bg-slate-800 transition-all flex items-center space-x-2 shadow-sm"
                  >
                    {downloading ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Download className="w-3.5 h-3.5 text-saffron-500" />}
                    <span>{downloading ? 'Factsheet Ready!' : 'Download (.md)'}</span>
                  </button>
                </div>
              </div>

              {/* Key facts list */}
              <div className="space-y-2">
                <h4 className="font-extrabold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Crucial Metrics & Exam Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {summaryData.keyFacts?.map((fact, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 font-medium flex items-center space-x-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-saffron-500" />
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Geography and Culture summaries */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <span className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] text-saffron-600 dark:text-saffron-400">
                    Geography & Natural Terrain:
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {summaryData.geographySummary}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <span className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-[11px] text-emerald-600 dark:text-emerald-400">
                    Culture, Arts & Living Traditions:
                  </span>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {summaryData.culturalSummary}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
