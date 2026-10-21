import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Sparkles,
  ShieldCheck,
  Compass,
  Code2,
  GraduationCap,
  Layers,
  BookOpen,
  ArrowRight
} from 'lucide-react';

export const About = () => {
  return (
    <div className="space-y-10 pb-20">
      <Breadcrumbs items={[{ label: 'About RashtraLink' }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Hero */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm space-y-5">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-saffron-50 text-saffron-700 dark:bg-saffron-950/60 dark:text-saffron-300 border border-saffron-200 dark:border-saffron-800">
            <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
            <span>Academic & Portfolio Project</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            Connecting India's Heritage with Intelligent Discovery
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            <strong>RashtraLink AI Guide</strong> is an educational, cultural, historical, geographical, and tourism discovery platform designed to help students, travelers, and citizens explore India in one place.
          </p>
        </div>

        {/* The Evolution Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-navy-50 dark:bg-navy-950/60 text-navy-600 dark:text-saffron-400 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Project Evolution</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              What began as a first-year college web concept has been systematically engineered into a full-stack, production-grade application suitable for a final-year engineering capstone and professional software portfolio.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We replaced static HTML mockups with dynamic database persistence, responsive Leaflet mapping, server-side scored quiz engines, and grounded Retrieval-Augmented Generation (RAG).
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-4 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Factual Integrity Principle</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              RashtraLink does not fabricate statistics, historical timelines, or tourist advice. All 28 States and 8 Union Territories are grounded in official census references, Archaeological Survey of India (ASI) records, and ministry portals.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Furthermore, the entire application operates seamlessly even in offline or local test environments without requiring third-party API dependencies.
            </p>
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Engineering Architecture</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
                Frontend
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">React 18 + Vite + Tailwind</h3>
              <p className="text-xs text-slate-500">
                Single-page architecture with React Router, Lucide icons, accessible light/dark theme toggle, and responsive layouts.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Backend
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Node.js + Express + Zod</h3>
              <p className="text-xs text-slate-500">
                Strict input validation, rate limiting, role-based access control, centralized error handling, and comprehensive REST APIs.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Persistence & AI
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">MongoDB + RAG Engine</h3>
              <p className="text-xs text-slate-500">
                Idempotent seeding, multi-collection text retrieval, and multi-provider AI abstraction with offline fallback synthesis.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link
            to="/states"
            className="inline-flex items-center space-x-2 py-3 px-6 rounded-2xl bg-navy-600 hover:bg-navy-700 text-white font-bold text-xs transition shadow-md"
          >
            <span>Start Exploring India</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
