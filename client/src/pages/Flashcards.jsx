import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { flashcardsData } from '../data/flashcardsData';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import {
  Layers,
  RotateCw,
  Shuffle,
  Lightbulb,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Volume2,
  VolumeX,
  Award,
  BookOpen,
  Keyboard,
  RotateCcw
} from 'lucide-react';

export const Flashcards = () => {
  // Pre-seed decks immediately from local dataset for zero-downtime & instant rendering
  const initialDecks = flashcardsData.map((d, index) => ({
    _id: d.deck.slug || `deck-${index}`,
    slug: d.deck.slug,
    title: d.deck.title,
    category: d.deck.category,
    description: d.deck.description,
    cardCount: (d.cards || []).length,
    imageUrl: d.deck.imageUrl,
  }));

  const [decks, setDecks] = useState(initialDecks);
  const [selectedDeckId, setSelectedDeckId] = useState(initialDecks[0]?._id || 'state-capitals');
  const [cards, setCards] = useState(flashcardsData[0]?.cards || []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [loading, setLoading] = useState(false);
  const [knownCards, setKnownCards] = useState(new Set());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  // Fetch decks from server if available, seamlessly merging
  useEffect(() => {
    const fetchDecks = async () => {
      try {
        const response = await api.get('/flashcards/decks');
        if (response.success && response.data?.length > 0) {
          setDecks(response.data);
          const firstId = response.data[0]._id || response.data[0].slug;
          if (firstId && !selectedDeckId) {
            setSelectedDeckId(firstId);
          }
        }
      } catch (err) {
        console.warn('Falling back to built-in flashcard decks:', err.message);
      }
    };
    fetchDecks();
  }, []);

  // Fetch cards for selected deck
  useEffect(() => {
    if (!selectedDeckId) return;

    const fetchCards = async () => {
      try {
        const response = await api.get(`/flashcards/decks/${selectedDeckId}`);
        if (response.success && response.data) {
          const cardsList = response.data.cards || (Array.isArray(response.data) ? response.data : []);
          if (cardsList.length > 0) {
            setCards(cardsList);
            setCurrentIndex(0);
            setIsFlipped(false);
            setShowHint(false);
            setKnownCards(new Set());
            setShowCelebration(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Using local cards for deck:', selectedDeckId);
      }

      // Local fallback
      const foundEntry = flashcardsData.find(
        (d) => d.deck.slug === selectedDeckId || d.deck._id === selectedDeckId
      ) || flashcardsData[0];
      setCards(foundEntry?.cards || []);
      setCurrentIndex(0);
      setIsFlipped(false);
      setShowHint(false);
      setKnownCards(new Set());
      setShowCelebration(false);
    };

    fetchCards();
  }, [selectedDeckId]);

  // Audio pronunciation function
  const speakText = (text) => {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.lang = 'en-IN';
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Audio playback not supported:', e);
    }
  };

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setShowHint((prev) => !prev);
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        handleShuffle();
      } else if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        if (cards[currentIndex]) {
          speakText(isFlipped ? cards[currentIndex].back : cards[currentIndex].front);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cards, currentIndex, isFlipped, soundEnabled]);

  const handleNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev + 1) % Math.max(cards.length, 1));
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % Math.max(cards.length, 1));
  };

  const handleShuffle = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
  };

  const toggleKnown = (cardId) => {
    setKnownCards((prev) => {
      const updated = new Set(prev);
      if (updated.has(cardId)) {
        updated.delete(cardId);
      } else {
        updated.add(cardId);
        // Check if all cards in deck are mastered!
        if (updated.size === cards.length && cards.length > 0) {
          setShowCelebration(true);
        }
      }
      return updated;
    });
  };

  const resetMastery = () => {
    setKnownCards(new Set());
    setShowCelebration(false);
  };

  const currentCard = cards[currentIndex];
  const activeDeck = decks.find((d) => d._id === selectedDeckId || d.slug === selectedDeckId) || decks[0];
  const masteryPercentage = cards.length > 0 ? Math.round((knownCards.size / cards.length) * 100) : 0;

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'capitals':
        return '🏛️';
      case 'festivals':
        return '🎊';
      case 'geography':
        return '🏔️';
      case 'culture':
        return '🎭';
      case 'personalities':
        return '🎖️';
      default:
        return '📚';
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Study Flashcards' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider px-3 py-1 rounded-full bg-saffron-50 dark:bg-saffron-950/60 border border-saffron-200 dark:border-saffron-900/60">
              <Layers className="w-3.5 h-3.5 text-saffron-500" />
              <span>Active Recall & Spaced Repetition</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white heading-accent-line">
              Interactive India Flashcards
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl">
              Master administrative capitals, cultural arts, sacred rivers, freedom fighters, and festivals with active recall and audio pronunciation.
            </p>
          </div>

          {/* Audio Toggle & Sound Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSoundEnabled((prev) => !prev)}
              className={`p-2.5 rounded-2xl border text-xs font-bold flex items-center space-x-1.5 transition-all ${
                soundEnabled
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-200'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
              }`}
              title={soundEnabled ? 'Audio Pronunciation Enabled (Click to mute)' : 'Audio Pronunciation Muted (Click to enable)'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Voice On' : 'Voice Off'}</span>
            </button>
          </div>
        </div>

        {/* Deck Selector Tabs with Category Badges */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Choose Study Deck:
            </span>
            <span className="text-slate-400">
              {decks.length} Decks Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {decks.map((deck) => {
              const deckKey = deck._id || deck.slug;
              const isSelected = selectedDeckId === deckKey;
              return (
                <button
                  key={deckKey}
                  onClick={() => setSelectedDeckId(deckKey)}
                  className={`p-4 rounded-2xl text-left border transition-all flex items-start space-x-3 group ${
                    isSelected
                      ? 'bg-gradient-to-r from-saffron-500/10 to-amber-500/10 border-saffron-500 shadow-md ring-2 ring-saffron-500/20'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-saffron-300 dark:hover:border-slate-700 shadow-sm'
                  }`}
                >
                  <span className="text-2xl p-2 rounded-xl bg-slate-100 dark:bg-slate-800 flex-shrink-0">
                    {getCategoryIcon(deck.category)}
                  </span>
                  <div className="space-y-0.5 overflow-hidden">
                    <h3 className={`text-xs font-bold truncate ${isSelected ? 'text-saffron-700 dark:text-saffron-400' : 'text-slate-900 dark:text-white'}`}>
                      {deck.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {deck.description}
                    </p>
                    <span className="inline-block text-[10px] font-extrabold text-saffron-600 dark:text-saffron-400 pt-1">
                      {deck.cardCount} Flashcards
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-emerald-500" />
              <span>Deck Mastery Progress: {knownCards.size} / {cards.length} Cards</span>
            </span>
            <div className="flex items-center space-x-3">
              <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                {masteryPercentage}%
              </span>
              {knownCards.size > 0 && (
                <button
                  onClick={resetMastery}
                  className="text-[11px] text-slate-400 hover:text-rose-500 flex items-center space-x-1 underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Progress</span>
                </button>
              )}
            </div>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${masteryPercentage}%` }}
            />
          </div>
        </div>

        {/* Celebration Banner when 100% Mastered */}
        {showCelebration && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-emerald-500/20 border-2 border-emerald-500 dark:border-emerald-400 text-center space-y-2 animate-bounce-short">
            <span className="text-3xl">🎉 🏆 🇮🇳</span>
            <h3 className="text-lg font-black text-emerald-900 dark:text-emerald-200">
              Magnificent! You have mastered all {cards.length} cards in this deck!
            </h3>
            <p className="text-xs text-emerald-700 dark:text-emerald-300">
              Your active recall memory for this topic is primed for academic and competitive exams.
            </p>
          </div>
        )}

        {/* Active Card Container */}
        {cards.length > 0 && currentCard ? (
          <div className="space-y-6">
            
            {/* Control Bar */}
            <div className="flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono">
                  Card {currentIndex + 1} of {cards.length}
                </span>
                <span className="text-[11px] text-slate-400 capitalize">
                  • {activeDeck.category}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handleShuffle}
                  className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold transition"
                  title="Randomize card order"
                >
                  <Shuffle className="w-3.5 h-3.5 text-saffron-500" />
                  <span>Shuffle Deck</span>
                </button>
              </div>
            </div>

            {/* Flippable Card Container with 3D Depth */}
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              className="min-h-[300px] sm:min-h-[340px] rounded-3xl p-8 sm:p-12 cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between select-none relative group hover:border-saffron-500 transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-saffron-50 dark:bg-saffron-950/60 text-saffron-700 dark:text-saffron-300 border border-saffron-200 dark:border-saffron-800">
                  {isFlipped ? '💡 Verified Answer' : '❓ Question (Click or Space to flip)'}
                </span>

                <div className="flex items-center space-x-2">
                  {/* Speaker Pronounce Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(isFlipped ? currentCard.back : currentCard.front);
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-saffron-400 transition"
                    title="Pronounce aloud"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  {/* Mark as Mastered Checkbox Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleKnown(currentCard._id || `c-${currentIndex}`);
                    }}
                    className={`p-2 rounded-xl transition-all flex items-center space-x-1 text-xs font-bold ${
                      knownCards.has(currentCard._id || `c-${currentIndex}`)
                        ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-emerald-600'
                    }`}
                    title="Mark card as mastered"
                  >
                    <CheckCircle className="w-4 h-4 fill-current" />
                    <span className="hidden sm:inline">
                      {knownCards.has(currentCard._id || `c-${currentIndex}`) ? 'Mastered' : 'Mark Known'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Card Center Content */}
              <div className="text-center py-6 space-y-4">
                <h3 className={`text-xl sm:text-3xl font-extrabold leading-relaxed transition-all ${
                  isFlipped ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'
                }`}>
                  {isFlipped ? currentCard.back : currentCard.front}
                </h3>

                {!isFlipped && showHint && currentCard.hint && (
                  <div className="p-3.5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 inline-flex items-center space-x-2 text-xs text-amber-900 dark:text-amber-200 max-w-md animate-fade-in">
                    <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span><strong>Hint:</strong> {currentCard.hint}</span>
                  </div>
                )}
              </div>

              {/* Bottom Card Controls */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
                {!isFlipped && currentCard.hint ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowHint((prev) => !prev);
                    }}
                    className="flex items-center space-x-1 text-amber-600 dark:text-amber-400 font-bold hover:underline"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Hide Hint (H)' : 'Show Hint (H)'}</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-400">Click anywhere to flip</span>
                )}

                <div className="flex items-center space-x-1.5 text-slate-400 group-hover:text-saffron-500 transition-colors font-bold text-xs">
                  <RotateCw className="w-4 h-4" />
                  <span>Flip Card</span>
                </div>
              </div>
            </div>

            {/* Previous & Next Navigation Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handlePrevious}
                className="px-6 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-saffron-500 flex items-center space-x-2 shadow-sm transition-all transform hover:-translate-x-0.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous (←)</span>
              </button>

              <div className="hidden sm:flex items-center space-x-2 text-[11px] text-slate-400 font-mono bg-slate-100 dark:bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                <Keyboard className="w-3.5 h-3.5 text-slate-500" />
                <span>Space: Flip • ←/→: Navigate • H: Hint</span>
              </div>

              <button
                onClick={handleNext}
                className="px-7 py-3 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 text-white text-xs font-extrabold flex items-center space-x-2 shadow-md transition-all transform hover:translate-x-0.5"
              >
                <span>Next (→)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 text-xs text-slate-500">
            No cards found in this deck.
          </div>
        )}
      </div>
    </div>
  );
};
