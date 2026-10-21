import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 max-w-7xl mx-auto w-full">
      <ol className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
        <li>
          <Link to="/" className="flex items-center hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors">
            <Home className="w-3.5 h-3.5 mr-1" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index} className="flex items-center space-x-2">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              {isLast || !item.path ? (
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-xs">
                  {item.label}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors truncate max-w-[150px]">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export const LoadingSpinner = ({ text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 space-y-3">
    <div className="w-10 h-10 border-4 border-saffron-200 border-t-saffron-600 rounded-full animate-spin" />
    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{text}</p>
  </div>
);

export const SkeletonCard = () => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-4 animate-pulse">
    <div className="h-44 bg-slate-200 dark:bg-slate-800 rounded-xl" />
    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-full" />
  </div>
);
