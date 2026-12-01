import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Common Components
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { LoadingSpinner } from './components/common/LoadingSpinner';

// Eagerly loaded landing page & lightweight fallback
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

// Route-level code splitting for heavy modules (Maps, Charts, Games, Explorer archives)
const lazyNamed = (loader, exportName) =>
  lazy(() => loader().then((mod) => ({ default: mod[exportName] })));

const About = lazyNamed(() => import('./pages/About'), 'About');
const IndiaOverview = lazyNamed(() => import('./pages/IndiaOverview'), 'IndiaOverview');
const StatesDirectory = lazyNamed(() => import('./pages/StatesDirectory'), 'StatesDirectory');
const StateProfile = lazyNamed(() => import('./pages/StateProfile'), 'StateProfile');
const InteractiveMap = lazyNamed(() => import('./pages/InteractiveMap'), 'InteractiveMap');
const Destinations = lazyNamed(() => import('./pages/Destinations'), 'Destinations');
const DestinationDetail = lazyNamed(() => import('./pages/DestinationDetail'), 'DestinationDetail');
const Festivals = lazyNamed(() => import('./pages/Festivals'), 'Festivals');
const Personalities = lazyNamed(() => import('./pages/Personalities'), 'Personalities');
const TopicHub = lazyNamed(() => import('./pages/TopicHub'), 'TopicHub');
const CompareStates = lazyNamed(() => import('./pages/CompareStates'), 'CompareStates');
const TripPlanner = lazyNamed(() => import('./pages/TripPlanner'), 'TripPlanner');
const LearningHub = lazyNamed(() => import('./pages/LearningHub'), 'LearningHub');
const QuizList = lazyNamed(() => import('./pages/QuizList'), 'QuizList');
const QuizPlayer = lazyNamed(() => import('./pages/QuizPlayer'), 'QuizPlayer');
const Flashcards = lazyNamed(() => import('./pages/Flashcards'), 'Flashcards');
const GeoGuesser = lazyNamed(() => import('./pages/GeoGuesser'), 'GeoGuesser');
const UnescoExplorer = lazyNamed(() => import('./pages/UnescoExplorer'), 'UnescoExplorer');
const HistoryTimeline = lazyNamed(() => import('./pages/HistoryTimeline'), 'HistoryTimeline');
const GlobalSearch = lazyNamed(() => import('./pages/GlobalSearch'), 'GlobalSearch');
const AskIndiaAI = lazyNamed(() => import('./pages/AskIndiaAI'), 'AskIndiaAI');
const Profile = lazyNamed(() => import('./pages/Profile'), 'Profile');
const AdminDashboard = lazyNamed(() => import('./pages/AdminDashboard'), 'AdminDashboard');
const Login = lazyNamed(() => import('./pages/Login'), 'Login');
const Register = lazyNamed(() => import('./pages/Register'), 'Register');
const ForgotPassword = lazyNamed(() => import('./pages/ForgotPassword'), 'ForgotPassword');
const ResetPassword = lazyNamed(() => import('./pages/ResetPassword'), 'ResetPassword');
const Contact = lazyNamed(() => import('./pages/Contact'), 'Contact');
const PrivacyPolicy = lazyNamed(() => import('./pages/PrivacyPolicy'), 'PrivacyPolicy');
const Terms = lazyNamed(() => import('./pages/Terms'), 'Terms');

// Scroll to top helper on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Route protection for signed-in users
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" message="Authenticating session..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// Route protection for platform administrators
const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" message="Verifying administrative rights..." />
      </div>
    );
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
            <a
              href="#main-content"
              className="visually-hidden fixed top-3 left-3 z-[100] px-4 py-2 rounded-xl bg-saffron-600 text-white text-xs font-bold shadow-lg"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 focus:outline-none">
              <Suspense
                fallback={
                  <div className="min-h-[60vh] flex items-center justify-center">
                    <LoadingSpinner size="lg" message="Loading India archives..." />
                  </div>
                }
              >
                <Routes>
                {/* Public General & Exploration */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/india" element={<IndiaOverview />} />
                <Route path="/states" element={<StatesDirectory />} />
                <Route path="/states/:slug" element={<StateProfile />} />
                <Route path="/union-territories" element={<StatesDirectory />} />
                <Route path="/union-territories/:slug" element={<StateProfile />} />
                <Route path="/map" element={<InteractiveMap />} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/destinations/:slug" element={<DestinationDetail />} />
                <Route path="/personalities" element={<Personalities />} />
                <Route path="/personalities/:slug" element={<Personalities />} />
                <Route path="/festivals" element={<Festivals />} />
                <Route path="/festivals/:slug" element={<Festivals />} />

                {/* Cultural, Historical & Geographical Hubs */}
                <Route path="/culture" element={<TopicHub topicKey="culture" />} />
                <Route path="/food" element={<TopicHub topicKey="food" />} />
                <Route path="/history" element={<TopicHub topicKey="history" />} />
                <Route path="/geography" element={<TopicHub topicKey="geography" />} />
                <Route path="/wildlife" element={<TopicHub topicKey="wildlife" />} />
                <Route path="/heritage" element={<TopicHub topicKey="heritage" />} />

                {/* Discovery & Study Tools */}
                <Route path="/compare" element={<CompareStates />} />
                <Route path="/trip-planner" element={<TripPlanner />} />
                <Route path="/learning" element={<LearningHub />} />
                <Route path="/quizzes" element={<QuizList />} />
                <Route path="/quizzes/:id" element={<QuizPlayer />} />
                <Route path="/flashcards" element={<Flashcards />} />
                <Route path="/geo-guesser" element={<GeoGuesser />} />
                <Route path="/unesco-heritage" element={<UnescoExplorer />} />
                <Route path="/unesco" element={<Navigate to="/unesco-heritage" replace />} />
                <Route path="/history-timeline" element={<HistoryTimeline />} />
                <Route path="/timeline" element={<Navigate to="/history-timeline" replace />} />
                <Route path="/search" element={<GlobalSearch />} />
                <Route path="/ask-india" element={<AskIndiaAI />} />

                {/* Articles fallback */}
                <Route path="/articles/:slug" element={<TopicHub topicKey="heritage" />} />

                {/* Authentication Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Authenticated User Routes */}
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile/bookmarks"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile/history"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile/quiz-results"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile/progress"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile/suggest-correction"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Admin CMS & Governance Routes */}
                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/*"
                  element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  }
                />

                {/* Static & Compliance */}
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />

                {/* 404 Catch-All */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
