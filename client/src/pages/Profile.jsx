import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import {
  User,
  Bookmark,
  Award,
  Compass,
  AlertCircle,
  CheckCircle2,
  Trash2,
  ExternalLink,
  Edit3,
  Calendar,
  Clock,
  Sparkles,
  MapPin,
  Send,
  ShieldCheck,
  LogOut
} from 'lucide-react';

export const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'account';

  const [loading, setLoading] = useState(false);
  const [actionMessage, setActionMessage] = useState(null);

  // Profile Form state
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [updatingProfile, setUpdatingProfile] = useState(false);

  // Tab Data states
  const [bookmarks, setBookmarks] = useState([]);
  const [quizHistory, setQuizHistory] = useState([]);
  const [tripPlans, setTripPlans] = useState([]);
  const [myCorrections, setMyCorrections] = useState([]);

  // Suggest Correction Form state
  const [correctionForm, setCorrectionForm] = useState({
    targetType: 'State',
    targetName: '',
    section: 'General Information',
    issueDescription: '',
    suggestedChange: '',
    sourceCitation: ''
  });
  const [submittingCorrection, setSubmittingCorrection] = useState(false);

  const setTab = (tab) => {
    setSearchParams({ tab });
  };

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.bio || '');
    }
  }, [user]);

  // Fetch relevant tab data on tab switch
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === 'bookmarks') {
          const res = await api.get('/bookmarks');
          setBookmarks(res.data || []);
        } else if (activeTab === 'quizzes') {
          const res = await api.get('/learning/history');
          setQuizHistory(res.data || []);
        } else if (activeTab === 'trips') {
          const res = await api.get('/trip-plans');
          setTripPlans(res.data || []);
        } else if (activeTab === 'corrections') {
          const res = await api.get('/corrections/mine');
          setMyCorrections(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load profile data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setUpdatingProfile(true);
    setActionMessage(null);
    try {
      await updateProfile({ name });
      setActionMessage({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message || 'Failed to update profile.' });
    } finally {
      setUpdatingProfile(false);
    }
  };

  const handleRemoveBookmark = async (id) => {
    try {
      await api.delete(`/bookmarks/${id}`);
      setBookmarks((prev) => prev.filter((b) => b._id !== id));
      setActionMessage({ type: 'success', text: 'Bookmark removed.' });
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message || 'Failed to remove bookmark.' });
    }
  };

  const handleDeleteTrip = async (id) => {
    if (!window.confirm('Are you sure you want to delete this trip plan?')) return;
    try {
      await api.delete(`/trip-plans/${id}`);
      setTripPlans((prev) => prev.filter((t) => t._id !== id));
      setActionMessage({ type: 'success', text: 'Trip plan deleted.' });
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message || 'Failed to delete trip plan.' });
    }
  };

  const handleCorrectionSubmit = async (e) => {
    e.preventDefault();
    setSubmittingCorrection(true);
    setActionMessage(null);

    try {
      const res = await api.post('/corrections', correctionForm);
      setActionMessage({
        type: 'success',
        text: 'Thank you! Your correction submission has been sent to our moderators for verification.'
      });
      setCorrectionForm({
        targetType: 'State',
        targetName: '',
        section: 'General Information',
        issueDescription: '',
        suggestedChange: '',
        sourceCitation: ''
      });
      // refresh list
      const updated = await api.get('/corrections/mine');
      setMyCorrections(updated.data || []);
    } catch (err) {
      setActionMessage({ type: 'error', text: err.message || 'Failed to submit correction.' });
    } finally {
      setSubmittingCorrection(false);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'User Profile' }]} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Profile Header Hero */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-saffron-500 to-amber-400 text-white flex items-center justify-center font-bold text-3xl shadow-md">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-navy-50 text-navy-700 dark:bg-navy-950/60 dark:text-navy-300 border border-navy-200 dark:border-navy-800">
                  {user?.role === 'admin' ? 'Platform Administrator' : 'Curator & Explorer'}
                </span>
              </div>
              <p className="text-xs text-slate-500">{user?.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 pt-1">
                <span>Joined: {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Admin CMS
                  </Link>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 hover:bg-rose-100 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Action message */}
        {actionMessage && (
          <div
            className={`mt-4 p-3.5 rounded-2xl text-xs flex items-center space-x-2 ${
              actionMessage.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
            }`}
          >
            {actionMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
            )}
            <span>{actionMessage.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-4 border-b border-slate-200 dark:border-slate-800">
          {[
            { id: 'account', label: 'Account Info', icon: User },
            { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
            { id: 'quizzes', label: 'Quiz History', icon: Award },
            { id: 'trips', label: 'Trip Plans', icon: Compass },
            { id: 'corrections', label: 'Suggest Correction', icon: Edit3 }
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  isCurrent
                    ? 'bg-navy-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {loading ? (
            <div className="py-12 flex justify-center">
              <LoadingSpinner size="lg" message="Loading profile records..." />
            </div>
          ) : (
            <>
              {/* TAB 1: Account Info */}
              {activeTab === 'account' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">Profile Preferences</h2>
                    <form onSubmit={handleProfileSave} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Display Name</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Registered Email</label>
                        <input
                          type="email"
                          disabled
                          value={user?.email}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 text-sm cursor-not-allowed"
                        />
                        <span className="text-[11px] text-slate-400">Email address cannot be changed directly.</span>
                      </div>

                      <button
                        type="submit"
                        disabled={updatingProfile}
                        className="py-2 px-5 rounded-xl bg-navy-600 hover:bg-navy-700 text-white font-medium text-xs transition shadow-sm disabled:opacity-50"
                      >
                        {updatingProfile ? 'Saving Changes...' : 'Save Profile Details'}
                      </button>
                    </form>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">Account Safeguards</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        RashtraLink protects user credentials using bcrypt hashing and HTTP-only session cookies. No telemetry or profile data is sold.
                      </p>
                      <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center space-x-2">
                        <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                        <span>Security Level: Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Bookmarks */}
              {activeTab === 'bookmarks' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Saved Bookmarks ({bookmarks.length})
                    </h2>
                  </div>

                  {bookmarks.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
                      <Bookmark className="w-10 h-10 text-slate-300 mx-auto" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Bookmarks Saved Yet</h3>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Browse states, monuments, or festivals and click the bookmark button to pin them to your profile.
                      </p>
                      <Link
                        to="/states"
                        className="inline-block mt-2 py-2 px-4 rounded-xl bg-navy-600 text-white text-xs font-semibold hover:bg-navy-700 transition"
                      >
                        Explore 36 States & UTs
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {bookmarks.map((bm) => (
                        <div
                          key={bm._id}
                          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:shadow-md transition space-y-3 flex flex-col justify-between"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                {bm.itemType}
                              </span>
                              <button
                                onClick={() => handleRemoveBookmark(bm._id)}
                                title="Remove Bookmark"
                                className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">
                              {bm.title || bm.targetId?.name || 'Saved Item'}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-2">
                              {bm.targetId?.capital
                                ? `Capital: ${bm.targetId.capital}`
                                : bm.targetId?.category || 'Curated Indian heritage entry.'}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                            <span className="text-[11px] text-slate-400">
                              {new Date(bm.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short'
                              })}
                            </span>
                            <Link
                              to={
                                bm.itemType === 'State'
                                  ? `/states/${bm.targetId?.slug}`
                                  : bm.itemType === 'Destination'
                                  ? `/destinations/${bm.targetId?.slug}`
                                  : `/${bm.itemType.toLowerCase()}s`
                              }
                              className="text-navy-600 dark:text-saffron-400 font-semibold flex items-center space-x-1 hover:underline"
                            >
                              <span>View Profile</span>
                              <ExternalLink className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: Quiz History */}
              {activeTab === 'quizzes' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Completed Quiz History ({quizHistory.length})
                    </h2>
                    <Link
                      to="/quizzes"
                      className="text-xs font-semibold text-navy-600 dark:text-saffron-400 hover:underline"
                    >
                      Browse All Quizzes &rarr;
                    </Link>
                  </div>

                  {quizHistory.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
                      <Award className="w-10 h-10 text-slate-300 mx-auto" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Quiz Attempts Yet</h3>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Test your knowledge of Indian geography, cultural heritage, and history with our interactive quiz engine.
                      </p>
                      <Link
                        to="/quizzes"
                        className="inline-block mt-2 py-2 px-4 rounded-xl bg-navy-600 text-white text-xs font-semibold hover:bg-navy-700 transition"
                      >
                        Start First Quiz
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {quizHistory.map((attempt) => {
                        const scorePct = Math.round((attempt.score / (attempt.totalQuestions || 1)) * 100);
                        const isPassing = scorePct >= 70;
                        return (
                          <div
                            key={attempt._id}
                            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                                  {attempt.quizId?.title || 'India Knowledge Quiz'}
                                </h3>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    isPassing
                                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                      : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                                  }`}
                                >
                                  {scorePct}% Score
                                </span>
                              </div>
                              <p className="text-xs text-slate-500">
                                Result: {attempt.score} correct out of {attempt.totalQuestions} questions | Completed{' '}
                                {new Date(attempt.createdAt).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric'
                                })}
                              </p>
                            </div>

                            <Link
                              to={`/quizzes/${attempt.quizId?._id || attempt.quizId}`}
                              className="py-1.5 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                            >
                              Retake Quiz
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: Trip Plans */}
              {activeTab === 'trips' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Saved Trip Itineraries ({tripPlans.length})
                    </h2>
                    <Link
                      to="/trip-planner"
                      className="text-xs font-semibold text-navy-600 dark:text-saffron-400 hover:underline"
                    >
                      Plan New Itinerary &rarr;
                    </Link>
                  </div>

                  {tripPlans.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
                      <Compass className="w-10 h-10 text-slate-300 mx-auto" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Saved Trips</h3>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto">
                        Use our smart itinerary generator to curate day-by-day travel plans grounded in authentic Indian destinations.
                      </p>
                      <Link
                        to="/trip-planner"
                        className="inline-block mt-2 py-2 px-4 rounded-xl bg-navy-600 text-white text-xs font-semibold hover:bg-navy-700 transition"
                      >
                        Open Trip Planner
                      </Link>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tripPlans.map((trip) => (
                        <div
                          key={trip._id}
                          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3 flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                                  {trip.title}
                                </h3>
                                <p className="text-xs text-slate-500 flex items-center space-x-1 mt-0.5">
                                  <MapPin className="w-3.5 h-3.5 text-saffron-500" />
                                  <span>{trip.stateName || 'Multiple Regions'}</span>
                                  <span>•</span>
                                  <span>{trip.durationDays} Days</span>
                                </p>
                              </div>
                              <button
                                onClick={() => handleDeleteTrip(trip._id)}
                                title="Delete Trip"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                              {trip.description || 'Custom generated cultural itinerary.'}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                            <span className="text-[11px] text-slate-400">
                              Pace: {trip.travelPace || 'Balanced'}
                            </span>
                            <span className="font-semibold text-navy-600 dark:text-saffron-400">
                              {trip.itineraryDays?.length || 0} Scheduled Days
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: Suggest Correction Form & List */}
              {activeTab === 'corrections' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white">Community Data Accuracy</h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Help us keep RashtraLink factual and verified. If you spotted an outdated census figure, historical inaccuracy, or updated state landmark, let our editorial team know.
                      </p>
                    </div>

                    <form onSubmit={handleCorrectionSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category</label>
                          <select
                            value={correctionForm.targetType}
                            onChange={(e) =>
                              setCorrectionForm((prev) => ({ ...prev, targetType: e.target.value }))
                            }
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                          >
                            <option value="State">State Profile</option>
                            <option value="UnionTerritory">Union Territory Profile</option>
                            <option value="Destination">Destination / Monument</option>
                            <option value="Festival">Festival</option>
                            <option value="Personality">Personality</option>
                            <option value="GeneralFact">General Platform Fact</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Target Name / Title</label>
                          <input
                            type="text"
                            required
                            value={correctionForm.targetName}
                            onChange={(e) =>
                              setCorrectionForm((prev) => ({ ...prev, targetName: e.target.value }))
                            }
                            placeholder="e.g. Kerala, Red Fort, Bihu..."
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Section</label>
                        <input
                          type="text"
                          required
                          value={correctionForm.section}
                          onChange={(e) =>
                            setCorrectionForm((prev) => ({ ...prev, section: e.target.value }))
                          }
                          placeholder="e.g. Geography, Historical Timeline, Emblems..."
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">What is Incorrect?</label>
                        <textarea
                          required
                          rows={2}
                          value={correctionForm.issueDescription}
                          onChange={(e) =>
                            setCorrectionForm((prev) => ({ ...prev, issueDescription: e.target.value }))
                          }
                          placeholder="Describe the discrepancy clearly..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Suggested Correction</label>
                        <textarea
                          required
                          rows={2}
                          value={correctionForm.suggestedChange}
                          onChange={(e) =>
                            setCorrectionForm((prev) => ({ ...prev, suggestedChange: e.target.value }))
                          }
                          placeholder="Provide the verified replacement text or figures..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Source Citation URL / Reference (Crucial)
                        </label>
                        <input
                          type="text"
                          required
                          value={correctionForm.sourceCitation}
                          onChange={(e) =>
                            setCorrectionForm((prev) => ({ ...prev, sourceCitation: e.target.value }))
                          }
                          placeholder="Official government portal, ASI publication, or census link"
                          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submittingCorrection}
                        className="py-2.5 px-5 rounded-xl bg-navy-600 hover:bg-navy-700 text-white font-medium text-xs transition shadow-sm flex items-center space-x-2 disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{submittingCorrection ? 'Dispatching...' : 'Submit Suggestion'}</span>
                      </button>
                    </form>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        My Submissions ({myCorrections.length})
                      </h3>
                      {myCorrections.length === 0 ? (
                        <p className="text-xs text-slate-400">You haven't submitted any corrections yet.</p>
                      ) : (
                        <div className="space-y-3">
                          {myCorrections.map((item) => (
                            <div
                              key={item._id}
                              className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-xs space-y-1"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                  {item.targetName} ({item.section})
                                </span>
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                    item.status === 'approved'
                                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                      : item.status === 'rejected'
                                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                  }`}
                                >
                                  {item.status}
                                </span>
                              </div>
                              <p className="text-slate-500 line-clamp-2">{item.suggestedChange}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
