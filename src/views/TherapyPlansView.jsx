import React, { useState } from 'react';
import {
  Layers,
  Users,
  Calendar,
  RefreshCw,
  CheckSquare,
  Clock,
  Plus,
  Search,
  Eye,
  Pencil,
  MoreHorizontal,
  Flower2,
  Brain,
  BarChart2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard, PatientAvatar, StatusPill } from '../components/Badges';
import { THERAPY_MODALITIES_SUMMARY } from '../data/clinicalData';
import { formatShortDate } from '../utils/dateTime';

const THERAPY_PILL_TONES = {
  CBT: 'bg-[#e6f1fe] text-[#1d75e8]',
  Counselling: 'bg-[#e6f1fe] text-[#1d75e8]',
  Behaviour: 'bg-[#e2f9f2] text-[#15803d]',
  Mindfulness: 'bg-[#f1ebfe] text-[#7c3aed]',
};

export default function TherapyPlansView({ plans, onOpenCreateModal, onOpenDetail, onOpenPatientOmr, onAdvanceProgress }) {
  const [selectedModality, setSelectedModality] = useState('All');
  const [statusTab, setStatusTab] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = plans.filter((p) => {
    const matchesModality = selectedModality === 'All' || p.modality === selectedModality;
    const matchesStatus =
      statusTab === 'All' ||
      (statusTab === 'Review Due' ? p.status === 'Under Review' : p.status === statusTab);
    const q = search.toLowerCase();
    const matchesSearch =
      !q || p.patientName.toLowerCase().includes(q) || p.uhid.toLowerCase().includes(q);
    return matchesModality && matchesStatus && matchesSearch;
  });

  const tabs = [
    { id: 'All', label: 'All Plans (326)' },
    { id: 'Active', label: 'Active (214)' },
    { id: 'Review Due', label: 'Review Due (18)' },
    { id: 'Completed', label: 'Completed (96)' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">Therapy Plans</h1>
            <p className="text-sm text-[#475569]">
              Create, manage and track personalized therapy and treatment plans
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#dce6f4] text-[#1d75e8] text-sm font-bold shadow-xs hover:bg-[#f4f8fe] transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create Therapy Plan
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenDetail({
                title: 'Evidence-Based Therapy Plan Templates',
                subtitle: 'Standard Department Protocols',
                fields: {
                  'CBT Protocol': '8-Week Cognitive Restructuring & Exposure',
                  'DBT Protocol': '10-Week Distress Tolerance & Emotion Regulation',
                  'Mindfulness-Based': '6-Week MBSR & Sleep Hygiene',
                  'Family Systems': '12-Week Caregiver & Family Alignment',
                },
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            Plan Templates
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KpiCard icon={Users} tone="teal" label="Active Therapy Plans" value="326" trend="↑ +9%" />
        <KpiCard icon={Calendar} tone="blue" label="New Plans" sublabel="(This Month)" value="42" />
        <KpiCard icon={RefreshCw} tone="mint" label="Ongoing Sessions" value="214" />
        <KpiCard icon={CheckSquare} tone="mint" label="Completed Plans" value="96" />
        <KpiCard icon={Clock} tone="pink" label="Plan Reviews Due" value="18" />
      </div>

      {/* Sidebar + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-3 soft-card rounded-3xl p-4">
          <div className="flex items-center justify-between px-2 pb-3 border-b border-[#edf2f9] mb-2">
            <div className="flex items-center gap-2">
              <Flower2 className="w-4 h-4 text-[#17b897]" />
              <h2 className="font-display font-bold text-base text-[#132240]">Therapy Modalities</h2>
            </div>
            {selectedModality !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedModality('All')}
                className="text-[11px] font-bold text-[#2584f4] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
          <div className="space-y-1">
            {THERAPY_MODALITIES_SUMMARY.map((m) => {
              const active = selectedModality === m.label;
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setSelectedModality(active ? 'All' : m.label)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'bg-[#e8f2ff] text-[#1d75e8]' : 'text-[#334155] hover:bg-[#f6f9fe]'
                  }`}
                >
                  <span>{m.label}</span>
                  <span className="font-bold">{m.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-9 soft-card rounded-3xl p-5 space-y-4">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setStatusTab(t.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    statusTab === t.id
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
                  placeholder="Search by Patient / UHID"
                  className="pl-9 pr-3.5 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs text-[#132240] w-full sm:w-52 focus:outline-none focus:border-[#2584f4]"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f3f8fe] text-xs font-bold text-[#132240]">
                  <th className="py-3 px-4 rounded-l-xl">UHID</th>
                  <th className="py-3 px-3">Patient Name</th>
                  <th className="py-3 px-3">Diagnosis / Concern</th>
                  <th className="py-3 px-3">Therapy Type</th>
                  <th className="py-3 px-3">Plan Duration</th>
                  <th className="py-3 px-3">Progress</th>
                  <th className="py-3 px-3">Next Session</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {filtered.map((plan) => (
                  <tr
                    key={plan.id}
                    onClick={() => onOpenPatientOmr(plan)}
                    className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#334155] whitespace-nowrap">
                      {plan.uhid}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <PatientAvatar name={plan.patientName} />
                        <span className="font-bold text-[#132240] hover:text-[#1d75e8] whitespace-nowrap">
                          {plan.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      {plan.diagnosis}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          THERAPY_PILL_TONES[plan.shortType] || 'bg-[#e6f1fe] text-[#1d75e8]'
                        }`}
                      >
                        <Brain className="w-3.5 h-3.5" />
                        {plan.shortType}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      {plan.duration}
                    </td>
                    <td className="py-3.5 px-3 min-w-[110px]">
                      <div className="space-y-1">
                        <span className="text-xs font-bold text-[#132240]">{plan.progress}%</span>
                        <div className="w-24 h-2 rounded-full bg-[#eef3fb] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              plan.progress >= 60
                                ? 'bg-[#17b897]'
                                : 'bg-[#2584f4]'
                            }`}
                            style={{ width: `${plan.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#64748b]" />
                        {plan.nextSession}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusPill status={plan.status} />
                    </td>
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenDetail({
                              title: `${plan.patientName} — ${plan.modality}`,
                              subtitle: `${plan.uhid} • ${plan.duration}`,
                              fields: {
                                Diagnosis: plan.diagnosis,
                                'Completion Progress': `${plan.progress}%`,
                                'Next Session': plan.nextSession,
                                Status: plan.status,
                              },
                            })
                          }
                          title="View Plan Details"
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onAdvanceProgress(plan.id)}
                          title="Log Session Progress (+15%)"
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPatientOmr(plan)}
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
            <span>Showing 1 – {filtered.length} of 326 therapy plans</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="w-8 h-8 rounded-xl border border-[#dce6f4] flex items-center justify-center hover:bg-[#f4f8fe] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3, 4, 5].map((n) => (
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
                onClick={() => setPage((p) => Math.min(5, p + 1))}
                className="w-8 h-8 rounded-xl border border-[#dce6f4] flex items-center justify-center hover:bg-[#f4f8fe] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Plan Progress Overview + Review & Follow-up */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 soft-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-5 h-5 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">
              Plan Progress Overview
            </h2>
          </div>

          <div className="space-y-4">
            <div className="h-4 w-full rounded-full overflow-hidden flex bg-[#eef3fb]">
              <div className="bg-[#2dd4bf] h-full" style={{ width: '62%' }} />
              <div className="bg-[#60a5fa] h-full" style={{ width: '24%' }} />
              <div className="bg-[#c084fc] h-full" style={{ width: '14%' }} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#334155]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf]" /> On Track – 62%
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#60a5fa]" /> Needs Attention – 24%
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c084fc]" /> Delayed – 14%
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 soft-card rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <CalendarCheck className="w-5 h-5 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">
              Review &amp; Follow-up
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#fff9ec] border border-[#fef0cd] p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#fef0c7] text-[#d97706] flex items-center justify-center shrink-0">
                <CheckSquare className="w-4 h-4" />
              </div>
              <div>
                <p className="font-display font-extrabold text-lg text-[#132240] leading-none">18</p>
                <p className="text-[11.5px] font-medium text-[#475569] mt-1">Plans Due for Review</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#effaf6] border border-[#d1fae5] p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#d1fae5] text-[#0d9488] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="font-display font-extrabold text-lg text-[#132240] leading-none">12</p>
                <p className="text-[11.5px] font-medium text-[#475569] mt-1">Follow-ups Scheduled</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#f7f3ff] border border-[#ede9fe] p-3.5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#ede9fe] text-[#7c3aed] flex items-center justify-center shrink-0">
                <Pencil className="w-4 h-4" />
              </div>
              <div>
                <p className="font-display font-extrabold text-lg text-[#132240] leading-none">05</p>
                <p className="text-[11.5px] font-medium text-[#475569] mt-1">Plan Modifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
