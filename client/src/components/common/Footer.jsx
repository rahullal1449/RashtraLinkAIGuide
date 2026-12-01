import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ExternalLink, Heart, ShieldCheck, BookOpen, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center space-x-3">
              <img src="/logo.svg" alt="RashtraLink Logo" className="w-8 h-8 rounded-lg" />
              <span className="font-bold text-xl text-white">RashtraLink AI Guide</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Your intelligent educational discovery platform for India. Explore verified cultural, historical, geographical, and tourism knowledge covering all 28 States and 8 Union Territories.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Grounded in verified institutional and government archives</span>
            </div>
          </div>

          {/* Directory Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Explore India</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/states" className="hover:text-saffron-400 transition-colors">28 Indian States</Link></li>
              <li><Link to="/states?type=union_territory" className="hover:text-saffron-400 transition-colors">8 Union Territories</Link></li>
              <li><Link to="/map" className="hover:text-saffron-400 transition-colors">Interactive India Map</Link></li>
              <li><Link to="/unesco-heritage" className="hover:text-saffron-400 transition-colors">UNESCO Heritage (43)</Link></li>
              <li><Link to="/destinations" className="hover:text-saffron-400 transition-colors">Monuments & Landmarks</Link></li>
              <li><Link to="/festivals" className="hover:text-saffron-400 transition-colors">Festivals Calendar</Link></li>
              <li><Link to="/compare" className="hover:text-saffron-400 transition-colors">State Comparison Tool</Link></li>
            </ul>
          </div>

          {/* Student Learning Tools */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Learning Hub</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/learning" className="hover:text-saffron-400 transition-colors">Study Paths & Audio</Link></li>
              <li><Link to="/geo-guesser" className="hover:text-saffron-400 transition-colors">GeoGuesser Game</Link></li>
              <li><Link to="/history-timeline" className="hover:text-saffron-400 transition-colors">History Timeline</Link></li>
              <li><Link to="/quizzes" className="hover:text-saffron-400 transition-colors">Knowledge Quizzes</Link></li>
              <li><Link to="/flashcards" className="hover:text-saffron-400 transition-colors">Interactive Flashcards</Link></li>
              <li><Link to="/trip-planner" className="hover:text-saffron-400 transition-colors">AI Itinerary Planner</Link></li>
              <li><Link to="/ask-india" className="hover:text-saffron-400 transition-colors">AI India Assistant</Link></li>
            </ul>
          </div>

          {/* Verification & Trust */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Verification & Citations</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 hover:text-saffron-400 transition-colors">
                  <span>National Portal of India</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://asi.nic.in" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 hover:text-saffron-400 transition-colors">
                  <span>Archaeological Survey (ASI)</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://www.incredibleindia.org" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 hover:text-saffron-400 transition-colors">
                  <span>Ministry of Tourism</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li><Link to="/about" className="hover:text-saffron-400 transition-colors">Methodology & Sources</Link></li>
              <li><Link to="/profile/suggest-correction" className="hover:text-saffron-400 transition-colors">Suggest a Correction</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} RashtraLink AI Guide. Educational Project for India Discovery.</p>
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="hover:text-slate-400 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-slate-400 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
