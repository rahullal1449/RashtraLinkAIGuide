import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Mail, ArrowRight, CheckCircle2, AlertCircle, KeyRound } from 'lucide-react';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('loading');

    try {
      const response = await api.post('/auth/forgot-password', { email });
      setStatus('success');
      setMessage(response.message || 'If an account exists, reset instructions have been dispatched.');
      if (response.data?.resetToken) {
        setDevToken(response.data.resetToken);
      }
    } catch (err) {
      setError(err.message || 'Failed to request password reset. Please try again.');
      setStatus('idle');
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Forgot Password' }]} />

      <div className="max-w-md mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-saffron-50 dark:bg-saffron-950/40 border border-saffron-200 dark:border-saffron-800/60 flex items-center justify-center text-saffron-600 dark:text-saffron-400">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reset Password</h1>
            <p className="text-xs text-slate-500">
              Enter your registered email address and we will provide you with a secure password reset link.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {status === 'success' ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs space-y-2">
                <div className="flex items-center space-x-2 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Request Processed</span>
                </div>
                <p>{message}</p>
              </div>

              {devToken && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs space-y-2">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-amber-700 dark:text-amber-400">
                    Development Mode Notice:
                  </span>
                  <p>In local test environments without an SMTP mailer, your active reset token is:</p>
                  <code className="block p-2 rounded bg-black/10 dark:bg-black/40 font-mono text-xs break-all">
                    {devToken}
                  </code>
                  <button
                    onClick={() => navigate(`/reset-password?token=${devToken}`)}
                    className="w-full mt-2 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-medium text-xs transition"
                  >
                    Proceed with Token Directly &rarr;
                  </button>
                </div>
              )}

              <div className="text-center pt-2">
                <Link to="/login" className="text-xs font-semibold text-navy-600 dark:text-saffron-400 hover:underline">
                  Back to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Registered Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-navy-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-2.5 px-4 rounded-xl bg-navy-600 hover:bg-navy-700 text-white font-medium text-sm transition shadow-sm hover:shadow flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{status === 'loading' ? 'Dispatching...' : 'Send Reset Instructions'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-2">
                <Link to="/login" className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-300">
                  Return to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
