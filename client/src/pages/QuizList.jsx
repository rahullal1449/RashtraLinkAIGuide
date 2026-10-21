import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Breadcrumbs, LoadingSpinner } from '../components/common/Breadcrumbs';
import { BookOpen, Clock, Award, CheckCircle, ArrowRight, Layers, HelpCircle, Lock } from 'lucide-react';

export const QuizList = () => {
  const { isAuthenticated } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await api.get('/quizzes');
        if (res.success) {
          setQuizzes(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load quizzes:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  const categories = ['all', 'general', 'geography', 'culture', 'history'];

  const filteredQuizzes = quizzes.filter((q) => {
    if (selectedCategory === 'all') return true;
    return q.category === selectedCategory;
  });

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Knowledge Quizzes' }]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-saffron-600 dark:text-saffron-400 uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Interactive Assessment</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            India Knowledge Quizzes
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
            Test your knowledge across Indian administration, geography, classical arts, and freedom struggle. Quizzes feature server-side scoring, instant explanations, and verified citations.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full font-medium capitalize transition-colors ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat === 'all' ? 'All Quizzes' : `${cat}`}
            </button>
          ))}
        </div>

        {/* Quizzes Grid */}
        {loading ? (
          <LoadingSpinner text="Loading quizzes..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map((quiz) => (
              <div
                key={quiz._id}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-card transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-700 dark:text-saffron-300">
                      {quiz.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400 capitalize">
                      {quiz.difficulty} Level
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-snug">
                    {quiz.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {quiz.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center space-x-1">
                      <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>{quiz.questionCount || 5} Questions</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{quiz.timeLimitMinutes || 10} Mins</span>
                    </span>
                  </div>

                  <Link
                    to={`/quizzes/${quiz._id}`}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center bg-saffron-500 hover:bg-saffron-600 text-white transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                  >
                    {!isAuthenticated && <Lock className="w-3.5 h-3.5 opacity-80" />}
                    <span>{isAuthenticated ? 'Start Practice Quiz' : 'Sign In & Play Quiz'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
