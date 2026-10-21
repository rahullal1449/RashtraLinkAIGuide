import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Users,
  Compass,
  Sparkles,
  MapPin,
  Calendar,
  Layers,
  Search,
  ExternalLink,
  Activity,
  History,
  Check,
  X
} from 'lucide-react';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [corrections, setCorrections] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [statesList, setStatesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'moderation' | 'territories' | 'audit'

  // Moderation filter & action
  const [modFilter, setModFilter] = useState('pending');
  const [actionLoading, setActionLoading] = useState(null);
  const [message, setMessage] = useState(null);

  // Territory search
  const [territorySearch, setTerritorySearch] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      return;
    }

    const fetchAdminData = async () => {
      setLoading(true);
      try {
        const [dashRes, corrRes, logsRes, statesRes] = await Promise.all([
          api.get('/admin/dashboard'),
          api.get('/admin/corrections'),
          api.get('/admin/audit-logs'),
          api.get('/states')
        ]);

        if (dashRes.success) setStats(dashRes.data);
        if (corrRes.success) setCorrections(corrRes.data || []);
        if (logsRes.success) setAuditLogs(logsRes.data || []);
        if (statesRes.success) setStatesList(statesRes.data?.states || []);
      } catch (err) {
        console.error('Error loading admin dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, [user]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto my-16 p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Admin Access Required</h2>
        <p className="text-xs text-slate-500">
          This portal is restricted to authorized platform administrators. Please sign in with an administrator account to view administrative controls.
        </p>
        <Link
          to="/login"
          className="inline-block py-2 px-4 rounded-xl bg-navy-600 text-white text-xs font-semibold hover:bg-navy-700 transition"
        >
          Sign In as Administrator
        </Link>
      </div>
    );
  }

  const handleModerate = async (id, status) => {
    setActionLoading(id);
    setMessage(null);
    try {
      const res = await api.patch(`/admin/corrections/${id}`, {
        status,
        moderationNotes: `Handled via Admin CMS by ${user.name}`
      });
      if (res.success) {
        setCorrections((prev) =>
          prev.map((c) => (c._id === id ? { ...c, status } : c))
        );
        setMessage({
          type: 'success',
          text: `Correction submission marked as ${status}.`
        });
        // refresh stats
        const dashRes = await api.get('/admin/dashboard');
        if (dashRes.success) setStats(dashRes.data);
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.message || 'Failed to update correction status'
      });
    } finally {
      setActionLoading(null);
    }
  };

  const filteredCorrections = corrections.filter((c) => {
    if (modFilter === 'all') return true;
    return c.status === modFilter;
  });

  const filteredStates = statesList.filter((s) => {
    const q = territorySearch.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.capital.toLowerCase().includes(q) || s.region.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-8 pb-20">
      <Breadcrumbs items={[{ label: 'Admin CMS & Governance' }]} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Admin Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-navy-600 text-white flex items-center justify-center shadow-md">
              <ShieldCheck className="w-8 h-8 text-saffron-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Governance CMS</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Live System
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Logged in as {user.name} ({user.email}). Manage territory coverage, moderate submissions, and audit platform changes.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center space-x-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span>Full Access Mode</span>
            </span>
          </div>
        </div>

        {/* Global Notifications */}
        {message && (
          <div
            className={`p-3.5 rounded-2xl text-xs flex items-center space-x-2 ${
              message.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-2 border-b border-slate-200 dark:border-slate-800">
          {[
            { id: 'overview', label: 'Platform Metrics & Health', icon: Activity },
            { id: 'moderation', label: `Moderation Queue (${stats?.counts?.pendingCorrectionsCount || 0})`, icon: AlertTriangle },
            { id: 'territories', label: `Territories (${statesList.length})`, icon: Layers },
            { id: 'audit', label: 'Audit Trail', icon: History }
          ].map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  isCurrent
                    ? 'bg-navy-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner size="lg" message="Loading admin data..." />
          </div>
        ) : (
          <>
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && stats && (
              <div className="space-y-6">
                {/* Territory Coverage Banner */}
                <div className="p-6 rounded-3xl bg-gradient-to-r from-navy-900 to-slate-900 text-white border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-saffron-500/20 text-saffron-400 border border-saffron-500/30">
                        Territory Database Coverage
                      </span>
                      {stats.coverage.isCompleteTerritoryCoverage && (
                        <span className="flex items-center space-x-1 text-emerald-400 text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>100% Complete</span>
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold">
                      {stats.coverage.totalTerritories} / 36 Official Territories Grounded
                    </h2>
                    <p className="text-xs text-slate-300 max-w-xl">
                      {stats.coverage.statesCount} Indian States and {stats.coverage.utsCount} Union Territories are fully registered in the database with rich geography, history, culture, symbols, and citations.
                    </p>
                  </div>

                  <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="text-center px-3">
                      <div className="text-2xl font-black text-saffron-400">{stats.coverage.statesCount}</div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">States</div>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="text-center px-3">
                      <div className="text-2xl font-black text-emerald-400">{stats.coverage.utsCount}</div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">UTs</div>
                    </div>
                  </div>
                </div>

                {/* Metric Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Destinations', val: stats.counts.destinationsCount, icon: Compass, color: 'text-indigo-500' },
                    { label: 'Festivals', val: stats.counts.festivalsCount, icon: Calendar, color: 'text-rose-500' },
                    { label: 'Personalities', val: stats.counts.personalitiesCount, icon: Users, color: 'text-amber-500' },
                    { label: 'Articles', val: stats.counts.articlesCount, icon: FileText, color: 'text-sky-500' },
                    { label: 'Registered Users', val: stats.counts.usersCount, icon: Users, color: 'text-emerald-500' },
                    { label: 'Quizzes Built', val: stats.counts.quizzesCount, icon: Sparkles, color: 'text-purple-500' },
                    { label: 'Total Corrections', val: stats.counts.totalCorrectionsCount, icon: FileText, color: 'text-blue-500' },
                    { label: 'Pending Queue', val: stats.counts.pendingCorrectionsCount, icon: AlertTriangle, color: 'text-orange-500' }
                  ].map((card, i) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={i}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-1 shadow-sm"
                      >
                        <div className="flex items-center justify-between text-slate-400">
                          <span className="text-[11px] font-semibold text-slate-500">{card.label}</span>
                          <Icon className={`w-4 h-4 ${card.color}`} />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white">{card.val}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Moderation Preview */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Corrections Queue</h3>
                    <button
                      onClick={() => setActiveTab('moderation')}
                      className="text-xs font-semibold text-navy-600 dark:text-saffron-400 hover:underline"
                    >
                      View All Moderation &rarr;
                    </button>
                  </div>

                  {stats.recentCorrections?.length === 0 ? (
                    <p className="text-xs text-slate-400">No recent submissions found.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                      {stats.recentCorrections.map((item) => (
                        <div key={item._id} className="py-3 flex items-center justify-between gap-4 text-xs">
                          <div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {item.targetName} ({item.section})
                            </span>
                            <p className="text-slate-500 line-clamp-1">{item.suggestedChange}</p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              item.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : item.status === 'rejected'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: MODERATION QUEUE */}
            {activeTab === 'moderation' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">User Correction Submissions</h2>
                    <p className="text-xs text-slate-500">
                      Verify community submissions against official sources before approving.
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    {['pending', 'approved', 'rejected', 'all'].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setModFilter(filter)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                          modFilter === filter
                            ? 'bg-navy-600 text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredCorrections.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center text-xs text-slate-500">
                    No submissions found under status "{modFilter}".
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredCorrections.map((corr) => (
                      <div
                        key={corr._id}
                        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                          <div className="flex items-center space-x-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                              {corr.targetType}
                            </span>
                            <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                              {corr.targetName} &mdash; <span className="font-medium text-slate-500">{corr.section}</span>
                            </h3>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold capitalize self-start sm:self-auto ${
                              corr.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : corr.status === 'rejected'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            }`}
                          >
                            Status: {corr.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div className="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 space-y-1">
                            <span className="font-bold text-rose-700 dark:text-rose-400 uppercase text-[10px]">
                              Reported Issue:
                            </span>
                            <p className="text-slate-700 dark:text-slate-300">{corr.issueDescription}</p>
                          </div>

                          <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 space-y-1">
                            <span className="font-bold text-emerald-700 dark:text-emerald-400 uppercase text-[10px]">
                              Suggested Replacement:
                            </span>
                            <p className="text-slate-700 dark:text-slate-300">{corr.suggestedChange}</p>
                          </div>
                        </div>

                        <div className="text-xs space-y-1">
                          <span className="font-semibold text-slate-500">Source Citation Provided:</span>
                          <p className="text-slate-600 dark:text-slate-400 break-all bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg font-mono text-[11px]">
                            {corr.sourceCitation}
                          </p>
                        </div>

                        {corr.status === 'pending' && (
                          <div className="pt-2 flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleModerate(corr._id, 'rejected')}
                              disabled={actionLoading === corr._id}
                              className="px-3.5 py-1.5 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 transition flex items-center space-x-1"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Reject</span>
                            </button>
                            <button
                              onClick={() => handleModerate(corr._id, 'approved')}
                              disabled={actionLoading === corr._id}
                              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition flex items-center space-x-1 shadow-sm"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve & Verify</span>
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: TERRITORIES CMS DIRECTORY */}
            {activeTab === 'territories' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Territory Database Records ({filteredStates.length} / {statesList.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Quick overview and inspection of all 28 Indian States and 8 Union Territories.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={territorySearch}
                      onChange={(e) => setTerritorySearch(e.target.value)}
                      placeholder="Search state or capital..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-navy-500"
                    />
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200 dark:border-slate-800">
                        <tr>
                          <th className="py-3 px-4">Territory Name</th>
                          <th className="py-3 px-4">Type</th>
                          <th className="py-3 px-4">Capital</th>
                          <th className="py-3 px-4">Region</th>
                          <th className="py-3 px-4">Population</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filteredStates.map((st) => (
                          <tr key={st._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                              {st.name}
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  st.type === 'state'
                                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                    : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                }`}
                              >
                                {st.type === 'state' ? 'State' : 'Union Territory'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{st.capital}</td>
                            <td className="py-3 px-4 text-slate-500">{st.region} India</td>
                            <td className="py-3 px-4 text-slate-500 font-mono">
                              {st.demographics?.population?.toLocaleString('en-IN') || 'N/A'}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <Link
                                to={`/states/${st.slug}`}
                                className="inline-flex items-center space-x-1 text-navy-600 dark:text-saffron-400 font-semibold hover:underline"
                              >
                                <span>Inspect</span>
                                <ExternalLink className="w-3 h-3" />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: AUDIT TRAIL */}
            {activeTab === 'audit' && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Governance Audit Trail</h2>
                  <p className="text-xs text-slate-500">
                    Immutable log of administrative updates, moderation decisions, and system events.
                  </p>
                </div>

                {auditLogs.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center text-xs text-slate-500">
                    No audit records recorded yet.
                  </div>
                ) : (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 shadow-sm">
                    {auditLogs.map((log) => (
                      <div key={log._id} className="p-4 flex items-center justify-between gap-4 text-xs">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-[11px] font-bold text-navy-600 dark:text-saffron-400">
                              {log.action}
                            </span>
                            <span className="text-slate-400">•</span>
                            <span className="text-slate-700 dark:text-slate-300">{log.adminEmail}</span>
                          </div>
                          <p className="text-slate-500 font-mono text-[11px]">
                            Target: {log.targetType} #{log.targetId}
                          </p>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {new Date(log.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'short',
                            timeStyle: 'short'
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
