import React, { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Mail,
  MessageSquare,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Globe
} from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate contact dispatch with instantaneous feedback
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 600);
  };

  return (
    <div className="space-y-10 pb-20">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Get in Touch
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Have questions about RashtraLink AI Guide, educational partnerships, or research contributions? We’d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Details Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Project Information</h2>

            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-saffron-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white block">Email Inquiries</span>
                  <span>contact@rashtralink.edu.in</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-saffron-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white block">Academic Hub</span>
                  <span>New Delhi / Bengaluru, India</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Globe className="w-4 h-4 text-saffron-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-semibold text-slate-900 dark:text-white block">Availability</span>
                  <span>24/7 Grounded Knowledge Base</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300 block">Corrections Notice:</span>
              <p>
                To suggest factual updates for specific states or monuments, please use the{' '}
                <strong>Suggest Correction</strong> tool in your user profile for tracking.
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Send a Message</h2>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Thank you! Your inquiry has been received. Our team will review it shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Subject Category</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Educational Collaboration">Educational Collaboration</option>
                  <option value="Research & Content Sourcing">Research & Content Sourcing</option>
                  <option value="Technical Feedback">Technical Feedback / Bug Report</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we assist you?"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-navy-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="py-2.5 px-6 rounded-xl bg-navy-600 hover:bg-navy-700 text-white font-medium text-xs transition shadow-sm flex items-center space-x-2 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{loading ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
