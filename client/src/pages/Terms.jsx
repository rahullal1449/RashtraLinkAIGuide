import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const Terms = () => {
  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Terms of Service' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm space-y-8">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400">
              User Agreement
            </span>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Terms of Service</h1>
            <p className="text-xs text-slate-500">Effective Date: October 2026 | RashtraLink AI Guide</p>
          </div>

          <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-400 space-y-6 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the RashtraLink AI Guide web platform, you agree to comply with and be bound by these Terms of Service. If you disagree with any portion, please refrain from using the platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">2. Educational & Informational Purpose</h2>
              <p>
                RashtraLink provides educational and cultural information about India's 28 States and 8 Union Territories. While content is rigorously curated and cross-referenced with authorized census and archaeological publications, users preparing for official travel or civil services exams should also verify critical dates and regulatory guidelines with primary governmental notices.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">3. Acceptable Use & Conduct</h2>
              <p>
                Users agree not to attempt security penetration, flood AI inquiry APIs, submit false or defamatory historical claims, or distribute malicious scripts across the platform.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">4. User Contributions & Corrections</h2>
              <p>
                Any correction submissions provided by users remain subject to editorial moderation and verification prior to inclusion in the public database.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
