import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { INDIA_SVG_STATES } from '../data/indiaSvgData';
import { GEO_CHALLENGES } from '../data/geoGuesserData';
import { statesData } from '../data/statesData';
import {
  Compass,
  Trophy,
  Timer,
  Flame,
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Share2,
  ChevronRight,
  ExternalLink,
  MapPin,
  Sparkles,
  Award,
  Layers
} from 'lucide-react';

const ROUNDS_PER_GAME = 5;
const TIME_LIMIT_SECONDS = 15;

export const GeoGuesser = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [challenges, setChallenges] = useState([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [selectedStateSlug, setSelectedStateSlug] = useState(null);
  const [roundResult, setRoundResult] = useState(null); // 'correct' | 'incorrect' | 'timeout'
  const [roundHistory, setRoundHistory] = useState([]);
  const [activeRegionFilter, setActiveRegionFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedResult, setCopiedResult] = useState(false);

  const timerRef = useRef(null);

  // Initialize randomized game session
  const startNewGame = () => {
    const shuffled = [...GEO_CHALLENGES].sort(() => 0.5 - Math.random()).slice(0, ROUNDS_PER_GAME);
    setChallenges(shuffled);
    setRoundIndex(0);
    setScore(0);
    setStreak(0);
    setRoundHistory([]);
    setSelectedStateSlug(null);
    setRoundResult(null);
    setShowHint(false);
    setTimeLeft(TIME_LIMIT_SECONDS);
    setGameOver(false);
    setGameStarted(true);
  };

  // Timer countdown hook
  useEffect(() => {
    if (!gameStarted || gameOver || roundResult !== null) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStarted, gameOver, roundResult, roundIndex]);

  // Handle timeout
  const handleTimeOut = () => {
    const currentChallenge = challenges[roundIndex];
    setRoundResult('timeout');
    setStreak(0);

    const historyItem = {
      challenge: currentChallenge,
      userGuess: null,
      correct: false,
      isTimeout: true,
      pointsEarned: 0,
      timeTaken: TIME_LIMIT_SECONDS,
    };
    setRoundHistory((prev) => [...prev, historyItem]);
  };

  // Handle user state selection
  const handleGuess = (stateSlug) => {
    if (roundResult !== null || !gameStarted || gameOver) return;

    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedStateSlug(stateSlug);

    const currentChallenge = challenges[roundIndex];
    const isCorrect = stateSlug.toLowerCase() === currentChallenge.targetStateSlug.toLowerCase();
    const timeTaken = TIME_LIMIT_SECONDS - timeLeft;

    let pointsEarned = 0;
    if (isCorrect) {
      // Speed multiplier: earlier guesses get higher score (500 base + up to 350 speed bonus)
      const basePoints = 500;
      const speedBonus = Math.max(0, timeLeft * 25);
      const hintPenalty = showHint ? 150 : 0;
      const streakMultiplier = 1 + streak * 0.2; // 20% bonus per streak

      pointsEarned = Math.round((basePoints + speedBonus - hintPenalty) * streakMultiplier);
      setScore((prev) => prev + pointsEarned);
      setStreak((prev) => prev + 1);
      setRoundResult('correct');

      // Mini confetti on correct
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FF9933', '#138808', '#000088'],
      });
    } else {
      setStreak(0);
      setRoundResult('incorrect');
    }

    const historyItem = {
      challenge: currentChallenge,
      userGuess: stateSlug,
      correct: isCorrect,
      isTimeout: false,
      pointsEarned,
      timeTaken,
    };
    setRoundHistory((prev) => [...prev, historyItem]);
  };

  // Progress to next round or finish game
  const handleNextRound = () => {
    if (roundIndex + 1 < ROUNDS_PER_GAME) {
      setRoundIndex((prev) => prev + 1);
      setTimeLeft(TIME_LIMIT_SECONDS);
      setSelectedStateSlug(null);
      setRoundResult(null);
      setShowHint(false);
      setSearchQuery('');
    } else {
      // End of Game
      setGameOver(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#FF9933', '#FFFFFF', '#138808', '#FFD700'],
      });
    }
  };

  // Current challenge pointer
  const currentChallenge = challenges[roundIndex];

  // Filtered states for selector
  const filteredStates = statesData.filter((s) => {
    const matchesRegion =
      activeRegionFilter === 'all' ||
      s.region.toLowerCase() === activeRegionFilter.toLowerCase() ||
      (activeRegionFilter === 'ut' && s.type === 'union_territory');
    const matchesSearch =
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.capital.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const getRankTitle = (totalScore) => {
    if (totalScore >= 3500) return { title: 'Bharat Bhraman Champion 🇮🇳🏆', desc: 'Flawless geographical mastery of India’s states & monuments!' };
    if (totalScore >= 2200) return { title: 'Senior Heritage Scholar 📜', desc: 'Impressive cultural and territorial understanding across India!' };
    if (totalScore >= 1200) return { title: 'Enthusiastic Explorer 🧭', desc: 'Great familiarity with India’s top destinations and regions.' };
    return { title: 'Apprentice Traveler 🎒', desc: 'Keep exploring states and landmark profiles to boost your score!' };
  };

  const handleShareScore = () => {
    const shareText = `🗺️ I scored ${score} pts on RashtraLink Geo-Guesser: India Edition! Rank: ${getRankTitle(score).title}. Can you beat my score? 🇮🇳`;
    navigator.clipboard.writeText(shareText);
    setCopiedResult(true);
    setTimeout(() => setCopiedResult(false), 2000);
  };

  return (
    <div className="space-y-6 pb-24">
      <Breadcrumbs items={[{ label: 'Learning Hub', path: '/learning' }, { label: 'Geo-Guesser: India Edition' }]} />

      {/* Hero Welcome Screen (Before game start) */}
      {!gameStarted && (
        <div className="max-w-4xl mx-auto text-center space-y-6 py-10 px-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-saffron-100 dark:bg-saffron-950/60 border border-saffron-300 dark:border-saffron-800 text-saffron-700 dark:text-saffron-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Gamified Discovery</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Geo-Guesser: <span className="bg-gradient-to-r from-saffron-500 via-amber-500 to-emerald-600 bg-clip-text text-transparent">India Edition</span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Test your visual knowledge of India! In each round, inspect a photo of an iconic landmark, architectural wonder, or cultural silhouette. You have <strong>15 seconds</strong> to identify the correct State or Union Territory!
          </p>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left pt-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-saffron-500/10 text-saffron-600 flex items-center justify-center font-bold">
                📸
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Landmark Visuals</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">High-definition UNESCO monuments, natural wonders, and cultural heritage.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                ⏱️
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">15-Second Rush</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Fast answers unlock speed multipliers and consecutive streak bonuses.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                🗺️
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Interactive Map Pin</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Identify states directly on the vector SVG map or use regional fast-pick tiles.</p>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={startNewGame}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white font-extrabold text-base shadow-xl shadow-saffron-500/25 transform hover:scale-105 transition-all cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Start 5-Round Challenge</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Active Game Screen */}
      {gameStarted && !gameOver && currentChallenge && (
        <div className="max-w-5xl mx-auto space-y-6 px-4">
          
          {/* Top Status & Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                Round {roundIndex + 1} of {ROUNDS_PER_GAME}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-saffron-50 dark:bg-saffron-950/40 text-saffron-700 dark:text-saffron-400 border border-saffron-200 dark:border-saffron-900/50">
                {currentChallenge.category}
              </span>
            </div>

            {/* Streak & Score Counter */}
            <div className="flex items-center space-x-4 text-xs font-bold">
              {streak > 1 && (
                <div className="flex items-center space-x-1 text-amber-500 animate-pulse">
                  <Flame className="w-4 h-4 fill-amber-500" />
                  <span>{streak}x Streak!</span>
                </div>
              )}
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40">
                <Trophy className="w-3.5 h-3.5" />
                <span>{score} pts</span>
              </div>
            </div>

            {/* 15-Second Timer Bar */}
            <div className="flex items-center space-x-2">
              <Timer className={`w-4 h-4 ${timeLeft <= 4 ? 'text-red-500 animate-bounce' : 'text-slate-400'}`} />
              <div className="w-28 sm:w-36 h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                <div
                  className={`h-full transition-all duration-1000 ease-linear rounded-full ${
                    timeLeft > 8 ? 'bg-emerald-500' : timeLeft > 4 ? 'bg-amber-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(timeLeft / TIME_LIMIT_SECONDS) * 100}%` }}
                />
              </div>
              <span className={`text-xs font-extrabold ${timeLeft <= 4 ? 'text-red-500 animate-pulse' : 'text-slate-700 dark:text-slate-200'}`}>
                {timeLeft}s
              </span>
            </div>
          </div>

          {/* Main Round Layout: Left Image Mystery, Right Guess Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left: Mystery Challenge Card (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-950">
                  <img
                    src={currentChallenge.imageUrl}
                    alt={currentChallenge.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xs font-semibold text-white/90 drop-shadow flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-saffron-400" />
                    <span>Somewhere in India</span>
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                    {currentChallenge.title}
                  </h3>

                  {/* Clue Button */}
                  {!showHint && roundResult === null && (
                    <button
                      onClick={() => setShowHint(true)}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Need a clue? (-150 pts)</span>
                    </button>
                  )}

                  {showHint && (
                    <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                      💡 <strong>Clue:</strong> {currentChallenge.hint}
                    </div>
                  )}

                  {/* Feedback Banner if Round Ended */}
                  {roundResult !== null && (
                    <div className={`p-4 rounded-2xl border space-y-2 animate-fade-in ${
                      roundResult === 'correct'
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                        : 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                    }`}>
                      <div className="flex items-center space-x-2 font-black text-sm">
                        {roundResult === 'correct' ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span>Correct! It’s {currentChallenge.targetStateName}!</span>
                          </>
                        ) : roundResult === 'timeout' ? (
                          <>
                            <Timer className="w-5 h-5 text-rose-600" />
                            <span>Time’s up! Correct answer: {currentChallenge.targetStateName}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-rose-600" />
                            <span>Incorrect! It was {currentChallenge.targetStateName}</span>
                          </>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed opacity-90">
                        {currentChallenge.fact}
                      </p>
                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={handleNextRound}
                          className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 shadow-sm cursor-pointer inline-flex items-center space-x-1"
                        >
                          <span>{roundIndex + 1 === ROUNDS_PER_GAME ? 'Finish Game' : 'Next Round'}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: State Selection Interface (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
                
                {/* Header & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                      Where is this located in India?
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Select the State or Union Territory from the catalog below:
                    </p>
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search state..."
                    className="px-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500 w-full sm:w-40"
                  />
                </div>

                {/* Regional Filter Chips */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
                  {['all', 'North', 'South', 'West', 'East', 'Central', 'Northeast', 'ut'].map((reg) => (
                    <button
                      key={reg}
                      onClick={() => setActiveRegionFilter(reg)}
                      className={`px-3 py-1 rounded-full font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        activeRegionFilter === reg
                          ? 'bg-saffron-500 text-white shadow-xs'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {reg === 'all' ? 'All India' : reg === 'ut' ? 'Union Territories' : `${reg} India`}
                    </button>
                  ))}
                </div>

                {/* State Tiles Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {filteredStates.map((st) => {
                    const isSelected = selectedStateSlug === st.slug;
                    const isTarget = currentChallenge.targetStateSlug.toLowerCase() === st.slug.toLowerCase();
                    const isRevealed = roundResult !== null;

                    let btnStyle = 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-saffron-500 hover:bg-saffron-50/50 dark:hover:bg-slate-750';

                    if (isRevealed) {
                      if (isTarget) {
                        btnStyle = 'bg-emerald-500 text-white border-emerald-400 font-extrabold shadow-md ring-2 ring-emerald-300 animate-pulse';
                      } else if (isSelected) {
                        btnStyle = 'bg-rose-500 text-white border-rose-400 font-bold opacity-80';
                      } else {
                        btnStyle = 'bg-slate-50 dark:bg-slate-850/40 text-slate-400 border-slate-100 dark:border-slate-800 opacity-40';
                      }
                    }

                    return (
                      <button
                        key={st.slug}
                        disabled={roundResult !== null}
                        onClick={() => handleGuess(st.slug)}
                        className={`p-3 rounded-2xl border text-left transition-all duration-200 transform active:scale-95 cursor-pointer flex flex-col justify-between ${btnStyle}`}
                      >
                        <span className="font-bold text-xs leading-tight line-clamp-1">{st.name}</span>
                        <span className="text-[10px] opacity-70 mt-1 line-clamp-1">Cap: {st.capital}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {gameOver && (
        <div className="max-w-3xl mx-auto space-y-8 py-8 px-4 text-center animate-fade-in">
          <div className="inline-flex p-4 rounded-3xl bg-amber-500/10 text-amber-500 shadow-inner">
            <Trophy className="w-16 h-16" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-saffron-600 dark:text-saffron-400">
              Challenge Complete!
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {getRankTitle(score).title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              {getRankTitle(score).desc}
            </p>
          </div>

          {/* Score Stats Cards */}
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Total Score</span>
              <p className="text-2xl font-black text-saffron-600 dark:text-saffron-400">{score}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Correct</span>
              <p className="text-2xl font-black text-emerald-600">
                {roundHistory.filter((r) => r.correct).length} / {ROUNDS_PER_GAME}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Accuracy</span>
              <p className="text-2xl font-black text-blue-600">
                {Math.round((roundHistory.filter((r) => r.correct).length / ROUNDS_PER_GAME) * 100)}%
              </p>
            </div>
          </div>

          {/* Round-by-Round Breakdown */}
          <div className="space-y-3 max-w-xl mx-auto text-left">
            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
              Round Breakdown
            </h4>
            <div className="space-y-2">
              {roundHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs shadow-2xs"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-slate-400">#{idx + 1}</span>
                    <img
                      src={item.challenge.imageUrl}
                      alt={item.challenge.title}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white line-clamp-1">{item.challenge.title}</p>
                      <p className="text-[11px] text-slate-500">
                        Target: <Link to={`/states/${item.challenge.targetStateSlug}`} className="text-saffron-600 hover:underline font-semibold">{item.challenge.targetStateName}</Link>
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`font-extrabold ${item.correct ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {item.correct ? `+${item.pointsEarned} pts` : '0 pts'}
                    </span>
                    <p className="text-[10px] text-slate-400">{item.timeTaken}s</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-center space-x-4 pt-4">
            <button
              onClick={startNewGame}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white font-extrabold text-sm shadow-md transition-all cursor-pointer flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>
            <button
              onClick={handleShareScore}
              className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-extrabold text-sm shadow-sm transition-all cursor-pointer flex items-center space-x-2"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedResult ? 'Copied to Clipboard!' : 'Share Score'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
