import React, { useState } from 'react';
import {
  MessageSquare,
  Calendar,
  Users,
  HeartHandshake,
  Plus,
  Layers,
  Search,
  Eye,
  Pencil,
  MoreHorizontal,
  MapPin,
  Video,
  Bell,
  AlertTriangle,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard, PatientAvatar, StatusPill } from '../components/Badges';
import { DonutChart, BarTrendsChart } from '../components/Charts';
import { COUNSELLING_TYPES_SUMMARY } from '../data/clinicalData';
import { formatShortDate } from '../utils/dateTime';

const COUNSELLING_PILL = {
  Individual: 'bg-[#e6f1fe] text-[#1d75e8]',
  Family: 'bg-[#e2f9f2] text-[#15803d]',
  Group: 'bg-[#f1ebfe] text-[#7c3aed]',
};

export default function CounsellingView({ sessions, onOpenScheduleModal, onOpenDetail, onOpenPatientOmr, onCycleStatus }) {
  const [selectedType, setSelectedType] = useState('All');
  const [bucketTab, setBucketTab] = useState("Today's Sessions");
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = sessions.filter((s) => {
    const matchesType = selectedType === 'All' || s.fullType === selectedType;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      s.patientName.toLowerCase().includes(q) ||
      s.counsellor.toLowerCase().includes(q) ||
      s.focusArea.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const displaySessions = filtered.length > 0 ? filtered : sessions;

  const outcomeSegments = [
    { label: 'Improved', percent: 56, color: '#14b8a6' },
    { label: 'Stable', percent: 28, color: '#2584f4' },
    { label: 'Needs Further Support', percent: 16, color: '#fbbf24' },
  ];

  const weeklyTrends = [
    { label: 'W1', value: 14 },
    { label: 'W2', value: 18 },
    { label: 'W3', value: 21 },
    { label: 'W4', value: 25 },
    { label: 'W5', value: 29 },
    { label: 'W6', value: 36 },
  ];

  const bucketTabs = [
    { id: "Today's Sessions", label: "Today's Sessions (12)" },
    { id: 'Upcoming', label: 'Upcoming (48)' },
    { id: 'In Progress', label: 'In Progress (04)' },
    { id: 'Completed', label: 'Completed (1,196)' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">Counselling</h1>
            <p className="text-sm text-[#475569]">
              Manage individual, family, group and specialized counselling sessions
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenScheduleModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#dce6f4] text-[#1d75e8] text-sm font-bold shadow-xs hover:bg-[#f4f8fe] transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Schedule Counselling
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenDetail({
                title: 'Counselling Session Templates',
                subtitle: 'Structured Intake & Progress Note Guides',
                fields: {
                  'Individual Intake': '50-min Bio-Psycho-Social Formulation',
                  'Family Session': '60-min Systemic Communication & Caregiver Guide',
                  'Group Therapy': '75-min Coping Skills & Peer Support Agenda',
                  'Crisis Intervention': 'Immediate Safety Planning & De-escalation Protocol',
                },
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            Session Templates
          </button>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        <KpiCard icon={Users} tone="teal" label="Total Counselling Sessions" value="1,248" trend="↑ +8%" />
        <KpiCard icon={Calendar} tone="blue" label="Today's Sessions" value="12" />
        <KpiCard icon={Users} tone="mint" label="Individual Counselling" value="682" />
        <KpiCard icon={Users} tone="lavender" label="Group Counselling" value="214" />
        <KpiCard icon={Users} tone="teal" label="Family Counselling" value="176" />
        <KpiCard icon={HeartHandshake} tone="pink" label="Crisis Counselling" value="36" />
      </div>

      {/* Sidebar + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-3 soft-card rounded-3xl p-4">
          <div className="flex items-center justify-between px-2 pb-3 border-b border-[#edf2f9] mb-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#2584f4]" />
              <h2 className="font-display font-bold text-base text-[#132240]">Counselling Types</h2>
            </div>
            {selectedType !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedType('All')}
                className="text-[11px] font-bold text-[#2584f4] hover:underline cursor-pointer"
              >
                All
              </button>
            )}
          </div>
          <div className="space-y-1">
            {COUNSELLING_TYPES_SUMMARY.map((c) => {
              const active = selectedType === c.label;
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setSelectedType(active ? 'All' : c.label)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'bg-[#e8f2ff] text-[#1d75e8]' : 'text-[#334155] hover:bg-[#f6f9fe]'
                  }`}
                >
                  <span>{c.label}</span>
                  <span className="font-bold">{c.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-9 soft-card rounded-3xl p-5 space-y-4">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {bucketTabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setBucketTab(t.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    bucketTab === t.id
                      ? 'bg-[#1d75e8] text-white shadow-xs'
                      : 'bg-[#f4f8fe] text-[#334155] hover:bg-[#e8f1fc]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs font-semibold text-[#132240]">
                <Calendar className="w-3.5 h-3.5 text-[#475569]" />
                <span>{formatShortDate()}</span>
              </div>
              <div className="relative w-full sm:w-auto">
                <Search className="w-4 h-4 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by Patient / Counsellor"
                  className="pl-9 pr-3.5 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs text-[#132240] w-full sm:w-56 focus:outline-none focus:border-[#2584f4]"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f3f8fe] text-xs font-bold text-[#132240]">
                  <th className="py-3 px-4 rounded-l-xl">Time</th>
                  <th className="py-3 px-3">Patient Name</th>
                  <th className="py-3 px-3">Age / Gender</th>
                  <th className="py-3 px-3">Counselling Type</th>
                  <th className="py-3 px-3">Focus Area</th>
                  <th className="py-3 px-3">Counsellor</th>
                  <th className="py-3 px-3">Mode</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {displaySessions.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => onOpenPatientOmr(s)}
                    className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#334155] whitespace-nowrap">
                      {s.time}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <PatientAvatar name={s.patientName} />
                        <span className="font-bold text-[#132240] hover:text-[#1d75e8] whitespace-nowrap">
                          {s.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      {s.age} Y / {s.gender}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          COUNSELLING_PILL[s.type] || 'bg-[#e6f1fe] text-[#1d75e8]'
                        }`}
                      >
                        <Users className="w-3.5 h-3.5" />
                        {s.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{s.focusArea}</td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{s.counsellor}</td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        {s.mode === 'Teleconsult' ? (
                          <Video className="w-3.5 h-3.5 text-[#2584f4]" />
                        ) : (
                          <MapPin className="w-3.5 h-3.5 text-[#2584f4]" />
                        )}
                        {s.mode}
                      </span>
                    </td>
                    <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onCycleStatus(s.id)}
                        title="Click to update session status"
                        className="cursor-pointer"
                      >
                        <StatusPill status={s.status} />
                      </button>
                    </td>
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenDetail({
                              title: `${s.patientName} — ${s.fullType}`,
                              subtitle: `${s.time} • ${s.mode}`,
                              fields: {
                                'Focus Area': s.focusArea,
                                Counsellor: s.counsellor,
                                Mode: s.mode,
                                Status: s.status,
                              },
                            })
                          }
                          title="View Session Details"
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onCycleStatus(s.id)}
                          title="Advance Session Status"
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPatientOmr(s)}
                          title="Open Patient OMR"
                          className="p-1.5 rounded-full text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#475569]">
            <span>Showing 1 – {displaySessions.length} of 12 counselling sessions</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 rounded-xl border border-[#dce6f4] flex items-center justify-center hover:bg-[#f4f8fe] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`w-8 h-8 rounded-xl font-bold cursor-pointer ${
                    page === n
                      ? 'bg-[#1d75e8] text-white'
                      : 'border border-[#dce6f4] text-[#334155] hover:bg-[#f4f8fe]'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(3, p + 1))}
                className="w-8 h-8 rounded-xl border border-[#dce6f4] flex items-center justify-center hover:bg-[#f4f8fe] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Outcomes, Session Trends, Alerts & Follow-ups */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 soft-card rounded-3xl p-5">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <DonutChart
              segments={outcomeSegments}
              centerValue="1,248"
              centerLabel="Sessions"
              size={136}
              strokeWidth={20}
            />
            <div className="flex-1 space-y-2.5 w-full">
              <h3 className="font-display font-bold text-sm text-[#132240]">
                Counselling Outcomes <span className="text-xs font-medium text-[#64748b]">(This Month)</span>
              </h3>
              {outcomeSegments.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="font-medium text-[#334155]">{seg.label}</span>
                  </div>
                  <span className="font-bold text-[#132240]">{seg.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 soft-card rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[#17b897]" />
            <h3 className="font-display font-bold text-sm text-[#132240]">
              Session Trends <span className="text-xs font-medium text-[#64748b]">(Last 6 Weeks)</span>
            </h3>
          </div>
          <BarTrendsChart data={weeklyTrends} />
        </div>

        <div className="lg:col-span-4 soft-card rounded-3xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#2584f4]" />
            <h3 className="font-display font-bold text-sm text-[#132240]">Alerts &amp; Follow-ups</h3>
          </div>

          <div className="rounded-2xl bg-[#fff2f5] border border-[#ffe0e7] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#ffe0e8] text-[#e11d48] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <p className="text-xs text-[#132240]">
                <strong className="font-bold">3 Clients</strong> – Missed last counselling session
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  title: 'Missed Counselling Follow-up Queue',
                  subtitle: '3 Clients Requiring Outreach',
                  fields: {
                    'Sudha R (26 Y)': 'Missed Dec 20 CBT/Counselling — Call pending',
                    'Vikram S (31 Y)': 'Missed Dec 19 Stress Session — SMS sent',
                    'Neha M (24 Y)': 'Reschedule requested for Dec 23',
                  },
                })
              }
              className="px-3 py-1 rounded-lg bg-white text-xs font-semibold text-[#132240] border border-[#f1e4e8] hover:bg-[#f8fafc] cursor-pointer"
            >
              Review
            </button>
          </div>

          <div className="rounded-2xl bg-[#fff9ec] border border-[#fef0cd] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#fef0c7] text-[#d97706] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </span>
              <p className="text-xs text-[#132240]">
                <strong className="font-bold">8 Follow-ups</strong> – Due this week
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenDetail({
                  title: 'Weekly Follow-up Schedule',
                  subtitle: '8 Counselling Follow-ups Due',
                  fields: {
                    'Dec 22 (Tue)': '3 Individual follow-ups (Ms. Kavitha)',
                    'Dec 23 (Wed)': '2 Family follow-ups (Ms. Divya)',
                    'Dec 24 (Thu)': '3 Medication + Counselling reviews',
                  },
                })
              }
              className="px-3 py-1 rounded-lg bg-white text-xs font-semibold text-[#132240] border border-[#f3ebd8] hover:bg-[#f8fafc] cursor-pointer"
            >
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
