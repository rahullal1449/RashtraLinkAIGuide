import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import {
  Clock,
  CheckCircle,
  XCircle,
  Award,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  AlertCircle,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const QuizPlayer = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [questionId]: selectedOptionIndex }
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes default

  useEffect(() => {
    const fetchQuizSession = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/quizzes/${id}`);
        if (response.success && response.data) {
          setQuiz(response.data.quiz);
          setQuestions(response.data.questions || []);
          setTimeLeft((response.data.quiz.timeLimitMinutes || 10) * 60);
        }
      } catch (err) {
        console.error('Failed to load quiz session:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuizSession();
  }, [id]);

  // Timer Countdown
  useEffect(() => {
    if (result || loading || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [result, loading, timeLeft]);

  const handleSelectOption = (questionId, optionIndex) => {
    if (result) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitQuiz = async () => {
    if (submitting || result) return;
    setSubmitting(true);

    const answersPayload = questions.map((q) => ({
      questionId: q._id,
      selectedOptionIndex: userAnswers[q._id] ?? null,
    }));

    try {
      const response = await api.post(`/quizzes/${id}/submit`, {
        answers: answersPayload,
        timeSpentSeconds: ((quiz?.timeLimitMinutes || 10) * 60) - timeLeft,
      });

      if (response.success && response.data) {
        setResult(response.data);
        if (response.data.passed) {
          try {
            confetti({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.6 },
            });
          } catch (e) {}
        }
      }
    } catch (err) {
      alert(`Submission error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetake = () => {
    setUserAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setTimeLeft((quiz?.timeLimitMinutes || 10) * 60);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins}:${remSecs < 10 ? '0' : ''}${remSecs}`;
  };

  if (loading) {
    return <LoadingSpinner text="Preparing quiz session..." />;
  }

  if (!isAuthenticated) {
    return (
      <div className="space-y-6 pb-20">
        <Breadcrumbs items={[{ label: 'Quizzes', path: '/quizzes' }, { label: quiz?.title || 'Knowledge Quiz' }]} />
        <div className="max-w-2xl mx-auto px-4 py-12 text-center space-y-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center shadow-inner">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 bg-saffron-50 dark:bg-saffron-950/50 px-3 py-1 rounded-full">
              Registered Member Feature
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Sign In Required to Play Quiz
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Anyone can freely explore all 28 States, 8 Union Territories, historical landmarks, and interactive maps. Participating in interactive quizzes, submitting scores, and tracking learning progress requires signing in to your account.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/login"
              state={{ from: `/quizzes/${id}` }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-saffron-600 hover:bg-saffron-700 text-white font-bold text-xs shadow-md transition-all"
            >
              Log In to Start Quiz
            </Link>
            <Link
              to="/register"
              state={{ from: `/quizzes/${id}` }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow-md transition-all"
            >
              Sign Up Free
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link to="/states" className="text-xs font-semibold text-slate-500 hover:text-saffron-600 transition-colors">
              ← Explore All 36 States & UTs (Free Public Access)
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!quiz || questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">Quiz Not Available</h2>
        <Link to="/quizzes" className="text-saffron-600 font-semibold text-xs hover:underline">
          Return to Quizzes Catalog
        </Link>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="space-y-6 pb-20">
      <Breadcrumbs
        items={[
          { label: 'Quizzes', path: '/quizzes' },
          { label: quiz.title },
        ]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Active Quiz Header / Top Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
                {quiz.category} • {quiz.difficulty}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                {quiz.title}
              </h1>
            </div>

            {!result && (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold self-start sm:self-auto">
                <Clock className="w-4 h-4 text-saffron-500" />
                <span>{formatTime(timeLeft)}</span>
              </div>
            )}
          </div>

          {/* Progress bar */}
          {!result && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500 font-medium">
                <span>Question {currentIndex + 1} of {questions.length}</span>
                <span>{progressPercent}% Complete</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-saffron-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* --- RESULTS VIEW AFTER SUBMISSION --- */}
        {result ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8 animate-fade-in">
            {/* Score Banner */}
            <div className="text-center space-y-3 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="inline-flex p-3 rounded-full bg-saffron-100 dark:bg-saffron-950/60 text-saffron-600 dark:text-saffron-300 mb-1">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {result.passed ? 'Excellent Work! Quiz Passed' : 'Practice Completed'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                You scored <strong>{result.score}</strong> out of <strong>{result.totalQuestions}</strong> questions ({result.percentage}%).
              </p>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleRetake}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-saffron-500 hover:bg-saffron-600 text-white transition-colors flex items-center space-x-1.5 shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
                <Link
                  to="/quizzes"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                >
                  More Quizzes
                </Link>
              </div>
            </div>

            {/* Detailed Question Review */}
            <div className="space-y-6">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-saffron-500" />
                <span>Question-by-Question Detailed Review</span>
              </h3>

              <div className="space-y-6">
                {result.review?.map((rev, qIdx) => (
                  <div
                    key={qIdx}
                    className={`p-5 rounded-2xl border space-y-3.5 ${
                      rev.isCorrect
                        ? 'border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/40 dark:bg-emerald-950/10'
                        : 'border-rose-200 dark:border-rose-900/40 bg-rose-50/40 dark:bg-rose-950/10'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white">
                        {qIdx + 1}. {rev.question}
                      </p>
                      {rev.isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                      )}
                    </div>

                    {/* Option Choices */}
                    <div className="space-y-1.5 text-xs">
                      {rev.options?.map((opt, oIdx) => {
                        const isCorrectOption = oIdx === rev.correctOptionIndex;
                        const isUserChoice = oIdx === rev.selectedOptionIndex;

                        let style = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300';
                        if (isCorrectOption) {
                          style = 'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (isUserChoice && !rev.isCorrect) {
                          style = 'bg-rose-100 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200 line-through';
                        }

                        return (
                          <div
                            key={oIdx}
                            className={`p-2.5 rounded-xl border flex items-center justify-between ${style}`}
                          >
                            <span>{opt}</span>
                            {isCorrectOption && <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-300">Correct Answer</span>}
                            {isUserChoice && !isCorrectOption && <span className="text-[10px] uppercase font-bold text-rose-700 dark:text-rose-300">Your Answer</span>}
                          </div>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {rev.explanation && (
                      <div className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                        <strong className="text-slate-900 dark:text-white">Explanation:</strong> {rev.explanation}
                        {rev.source?.title && (
                          <p className="text-[11px] text-slate-400 pt-1">
                            Source Citation: {rev.source.title}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* --- ACTIVE QUIZ QUESTION CARD --- */
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {currentIndex + 1}. {currentQ.question}
            </h3>

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.options?.map((option, optIdx) => {
                const isSelected = userAnswers[currentQ._id] === optIdx;

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(currentQ._id, optIdx)}
                    className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-center space-x-3 ${
                      isSelected
                        ? 'border-saffron-500 bg-saffron-50 dark:bg-saffron-950/40 text-saffron-900 dark:text-saffron-200 shadow-sm ring-1 ring-saffron-500'
                        : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs flex-shrink-0 ${
                      isSelected ? 'border-saffron-600 bg-saffron-500 text-white' : 'border-slate-300 text-slate-400'
                    }`}>
                      {String.fromCharCode(65 + optIdx)}
                    </div>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation and Submission Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1))}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 flex items-center space-x-1 shadow-sm"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-saffron-500 hover:bg-saffron-600 text-white shadow-sm transition-colors flex items-center space-x-1.5"
                >
                  {submitting ? <span>Scoring on Server...</span> : <span>Submit Quiz for Grading</span>}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
