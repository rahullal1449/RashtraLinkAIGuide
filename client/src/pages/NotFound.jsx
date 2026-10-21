import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 text-center space-y-6 shadow-sm">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-saffron-50 dark:bg-saffron-950/40 border border-saffron-200 dark:border-saffron-800/60 flex items-center justify-center text-saffron-600 dark:text-saffron-400">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
            Error 404
          </span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Destination Not Found</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            The page or territory you are looking for does not exist or has been relocated in the guide.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto py-2.5 px-5 rounded-xl bg-navy-600 hover:bg-navy-700 text-white font-medium text-xs transition flex items-center justify-center space-x-2 shadow-sm"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/states"
            className="w-full sm:w-auto py-2.5 px-5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-xs transition flex items-center justify-center space-x-2"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Browse 36 Territories</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
