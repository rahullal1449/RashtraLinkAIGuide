import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingSpinner = ({ size = 'md', message = 'Loading facts and heritage data...' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-3" role="status" aria-live="polite">
      <div className="relative">
        <Loader2 className={`${sizeClasses[size] || sizeClasses.md} text-saffron-500 animate-spin`} />
      </div>
      {message && (
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 animate-pulse">
          {message}
        </p>
      )}
      <span className="sr-only">Loading</span>
    </div>
  );
};
