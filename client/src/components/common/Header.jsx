import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  Map,
  BookOpen,
  Sparkles,
  Search,
  Sun,
  Moon,
  User,
  Menu,
  X,
  Layers,
  Calendar,
  Navigation,
  Shield,
  LogOut,
  ChevronDown,
  Landmark,
  Flag,
  Trophy
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

export const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  // Primary direct tabs on desktop/laptop
  const primaryNavLinks = [
    { name: 'States & UTs', path: '/states', icon: Compass, badge: '36' },
    { name: 'India Map', path: '/map', icon: Map },
    { name: 'Heritage', path: '/unesco-heritage', icon: Landmark, badge: '43' },
    { name: 'GeoGuesser', path: '/geo-guesser', icon: Trophy, badge: 'Game' },
    { name: 'Trip Planner', path: '/trip-planner', icon: Compass },
  ];

  // Secondary/Explorer links under 'Explore More ▾'
  const moreNavLinks = [
    { name: 'India Overview', path: '/india', icon: Flag, desc: 'National symbols, constitution & key demographics' },
    { name: 'Destinations', path: '/destinations', icon: Navigation, desc: '26 Curated heritage monuments & landmarks' },
    { name: 'Festivals', path: '/festivals', icon: Calendar, desc: 'Pan-India festival calendar & traditions' },
    { name: 'Compare', path: '/compare', icon: Layers, desc: 'Side-by-side demographic & economic matrix' },
    { name: 'Learning', path: '/learning', icon: BookOpen, desc: 'Interactive quizzes, flashcards & exam drills' },
    { name: 'History Timeline', path: '/history-timeline', icon: Landmark, desc: '4 Major historical epochs & milestones' },
  ];

  // All links combined for mobile drawer
  const allNavLinks = [
    ...primaryNavLinks,
    ...moreNavLinks,
  ];

  const isActive = (path) => {
    if (path === '/states' && location.pathname.startsWith('/states/')) return true;
    return location.pathname === path;
  };

  const isMoreActive = moreNavLinks.some((l) => isActive(l.path));

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors shadow-sm">
      {/* Indian Flag Tricolour Ribbon at Top */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#138808] relative">
        <div className="absolute inset-0 bg-blue-700/10 mix-blend-overlay"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Title with Tiranga Motif */}
          <Link to="/" className="flex items-center space-x-2.5 sm:space-x-3 group flex-shrink-0">
            <div className="relative flex items-center justify-center">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#FF9933] via-white to-[#138808] p-0.5 shadow-md group-hover:scale-105 group-hover:shadow-saffron-500/20 transition-all duration-300">
                <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                  <span className="text-navy-900 dark:text-saffron-400 font-black text-lg sm:text-xl">🇮🇳</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-[#E65100] via-[#1E3A8A] to-[#138808] dark:from-[#FFA726] dark:via-blue-300 dark:to-[#4ADE80] bg-clip-text text-transparent group-hover:opacity-95">
                  RashtraLink
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-saffron-100 dark:bg-saffron-950 text-saffron-800 dark:text-saffron-300 border border-saffron-200 dark:border-saffron-800 shadow-xs">
                  AI GUIDE
                </span>
              </div>
              <span className="hidden 2xl:block text-[9px] tracking-wider uppercase text-slate-500 dark:text-slate-400 font-medium">
                Your Intelligent Guide to India
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Compact & Perfectly Spaced for 100% Zoom Laptops) */}
          <nav className="hidden lg:flex items-center space-x-1 flex-shrink-0">
            {primaryNavLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-pill-item relative group px-2 xl:px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center space-x-1.5 ${
                    active
                      ? 'bg-gradient-to-r from-saffron-600 to-amber-600 text-white shadow-md shadow-saffron-600/30 border border-saffron-400/50'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-gradient-to-r hover:from-saffron-500 hover:to-amber-500 hover:text-white dark:hover:text-white hover:shadow-lg hover:shadow-saffron-500/25'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110 ${
                      active ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-white'
                    }`}
                  />
                  <span>{link.name}</span>
                  {link.badge && (
                    <span
                      className={`hidden 2xl:inline-block text-[9px] px-1.5 py-0.2 rounded-full font-bold transition-colors ${
                        active
                          ? 'bg-white/25 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-white/20 group-hover:text-white'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                  {/* Bottom glowing accent bar */}
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full transition-all duration-300 ${
                      active
                        ? 'bg-white'
                        : 'bg-white opacity-0 group-hover:opacity-100 scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}

            {/* Explore More Dropdown with Hover & Click */}
            <div
              className="relative group"
              onMouseEnter={() => setMoreMenuOpen(true)}
              onMouseLeave={() => setMoreMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                className={`px-2.5 xl:px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center space-x-1.5 border ${
                  isMoreActive
                    ? 'bg-gradient-to-r from-saffron-600 to-amber-600 text-white shadow-md shadow-saffron-600/30 border-saffron-400/50'
                    : 'text-slate-700 dark:text-slate-200 border-transparent hover:border-slate-200 dark:hover:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>Explore</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu (Always in DOM for accessibility & test runner, toggled via state & hover) */}
              <div
                className={`absolute left-0 mt-1.5 w-72 rounded-2xl bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl shadow-2xl border border-slate-200/90 dark:border-slate-800 p-2 z-50 transition-all duration-200 ${
                  moreMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0'
                }`}
              >
                <div className="px-3 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  More Portals & Hubs
                </div>
                <div className="space-y-1">
                  {moreNavLinks.map((item) => {
                    const ItemIcon = item.icon;
                    const itemActive = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMoreMenuOpen(false)}
                        className={`flex items-start space-x-2.5 p-2 rounded-xl transition-all duration-150 ${
                          itemActive
                            ? 'bg-saffron-50 dark:bg-saffron-950/40 text-saffron-700 dark:text-saffron-300 font-bold border border-saffron-200/60 dark:border-saffron-900/40'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg flex-shrink-0 ${itemActive ? 'bg-saffron-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                          <ItemIcon className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold leading-tight">{item.name}</span>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal leading-tight mt-0.5">{item.desc}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* AI Assistant Pill with Radiant Glow */}
            <Link
              to="/ask-india"
              className="ml-1 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-saffron-500 via-amber-500 to-saffron-600 hover:from-saffron-600 hover:to-amber-600 shadow-sm hover:shadow-saffron-500/25 flex items-center space-x-1.5 transition-all duration-200 transform hover:scale-105 border border-saffron-300/40 flex-shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-100" />
              <span>AI Guide</span>
            </Link>
          </nav>

          {/* Right Action Icons (Search, Theme, Auth) with flex-shrink-0 so they NEVER disappear! */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
            {/* Quick Search Trigger */}
            <Link
              to="/search"
              aria-label="Search RashtraLink"
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-saffron-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transform hover:scale-105"
              title="Search States, UTs & Monuments"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>

            {/* Dark/Light Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-saffron-600 dark:hover:text-saffron-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transform hover:scale-105"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />}
            </button>

            {/* User Profile / Auth State */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 transition-all border border-slate-200/60 dark:border-slate-800 hover:border-saffron-300"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-saffron-400 to-amber-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="hidden md:inline max-w-[100px] truncate text-xs font-semibold">{user?.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 py-1.5 z-50 text-sm animate-fade-in"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 rounded-t-2xl">
                      <p className="font-bold text-slate-900 dark:text-slate-100 text-xs">{user?.name}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      to="/profile/bookmarks"
                      className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <Compass className="w-4 h-4 text-slate-400" />
                      <span>Saved Bookmarks</span>
                    </Link>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center space-x-2.5 px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-saffron-600 dark:text-saffron-400 border-t border-slate-100 dark:border-slate-800"
                      >
                        <Shield className="w-4 h-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2.5 px-4 py-2 hover:bg-red-50 dark:hover:bg-red-950/20 text-xs font-medium text-red-600 dark:text-red-400 border-t border-slate-100 dark:border-slate-800 text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-1 sm:space-x-1.5 flex-shrink-0">
                <Link
                  to="/login"
                  className="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-saffron-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-saffron-500 to-amber-600 hover:from-saffron-600 hover:to-amber-700 shadow-sm transition-all transform hover:scale-105 whitespace-nowrap"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-1.5 shadow-xl animate-fade-in">
          {allNavLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? 'text-saffron-700 dark:text-saffron-400 bg-saffron-50 dark:bg-saffron-950/60 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-saffron-600' : 'text-slate-400'}`} />
                  <span>{link.name}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <Link
              to="/ask-india"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-saffron-500 to-amber-600 shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Ask India AI Guide</span>
            </Link>

            {!isAuthenticated && (
              <div className="grid grid-cols-2 gap-2 sm:hidden">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 rounded-xl text-xs font-bold text-center text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 rounded-xl text-xs font-bold text-center text-white bg-slate-900 dark:bg-white dark:text-slate-900 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
