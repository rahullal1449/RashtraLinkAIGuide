import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ShieldCheck, Lock, Eye, Database } from 'lucide-react';

export const PrivacyPolicy = () => {
  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm space-y-8">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
              Transparency & Security
            </span>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Privacy Policy</h1>
            <p className="text-xs text-slate-500">Effective Date: October 2026 | RashtraLink AI Guide</p>
          </div>

          <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-6 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Core Commitment</h2>
              <p>
                RashtraLink AI Guide is committed to educational privacy. We do not sell, rent, or monetize your personal information or study patterns. We only collect data necessary to enable account bookmarks, quiz histories, and itinerary saves.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Information We Collect</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Account Credentials:</strong> Full name, email address, and securely salted/hashed passwords (using bcrypt).</li>
                <li><strong>Activity Data:</strong> State bookmarks, completed quiz scores, and saved custom itineraries.</li>
                <li><strong>Community Submissions:</strong> Fact corrections and source citation URLs submitted for review.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Artificial Intelligence Queries</h2>
              <p>
                Questions asked via the "Ask India AI" guide are processed strictly to retrieve relevant cultural and factual context from the RashtraLink knowledge base. Prompts are not used to train third-party foundation models.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">4. Cookies and Sessions</h2>
              <p>
                We use secure, HTTP-only cookies and standard browser local storage solely to maintain authenticated user sessions and preserve dark/light theme preferences.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">5. Account Deletion Rights</h2>
              <p>
                Users maintain full control over their data and can request complete account and associated private data deletion at any time via their profile settings.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
