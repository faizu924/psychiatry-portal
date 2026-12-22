import React, { useState } from 'react';
import {
  ClipboardCheck,
  ClipboardList,
  CheckCircle2,
  FileSearch,
  AlertTriangle,
  Plus,
  Layers,
  Calendar,
  Search,
  Eye,
  FileText,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard, PatientAvatar, StatusPill } from '../components/Badges';
import { ASSESSMENT_TYPES_SUMMARY } from '../data/clinicalData';
import { formatShortDate } from '../utils/dateTime';

export default function AssessmentsView({ assessments, onOpenNewAssessment, onOpenDetail, onOpenPatientOmr, onCycleStatus }) {
  const [selectedType, setSelectedType] = useState('All Assessments');
  const [statusTab, setStatusTab] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = assessments.filter((item) => {
    const matchesType = selectedType === 'All Assessments' || item.type === selectedType;
    const matchesStatus =
      statusTab === 'All' ||
      (statusTab === 'High-Risk' ? item.riskLevel === 'High' : item.status === statusTab);
    const q = search.toLowerCase();
    const matchesSearch =
      !q || item.patientName.toLowerCase().includes(q) || item.uhid.toLowerCase().includes(q);
    return matchesType && matchesStatus && matchesSearch;
  });

  const statusTabs = [
    { id: 'All', label: 'All (1,562)' },
    { id: 'Pending', label: 'Pending (18)' },
    { id: 'Under Review', label: 'Under Review (32)' },
    { id: 'Completed', label: 'Completed (1,428)' },
    { id: 'High-Risk', label: 'High-Risk (05)' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">Assessments</h1>
            <p className="text-sm text-[#475569]">
              Conduct, review and manage psychological assessments
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenNewAssessment}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#dce6f4] text-[#1d75e8] text-sm font-bold shadow-xs hover:bg-[#f4f8fe] transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Assessment
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenDetail({
                title: 'Standardized Assessment Templates',
                subtitle: 'Validated Psychiatric & Psychological Scales',
                fields: {
                  'PHQ-9': 'Patient Health Questionnaire (Depression, 0–27)',
                  'GAD-7': 'Generalized Anxiety Disorder Scale (0–21)',
                  'PSS-10': 'Perceived Stress Scale (0–40)',
                  'ASRS v1.1': 'Adult ADHD Self-Report Scale (0–24)',
                  AUDIT: 'Alcohol Use Disorders Identification Test (0–40)',
                },
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            Assessment Templates
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KpiCard icon={ClipboardList} tone="lavender" label="Total Assessments" value="1,562" trend="↑ +8%" />
        <KpiCard icon={ClipboardCheck} tone="blue" label="Pending Assessments" value="18" />
        <KpiCard icon={CheckCircle2} tone="mint" label="Completed" value="1,428" />
        <KpiCard icon={FileSearch} tone="amber" label="Under Review" value="32" />
        <KpiCard icon={AlertTriangle} tone="rose" label="High-Risk Identified" value="05" />
      </div>

      {/* Sidebar + Table Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 soft-card rounded-3xl p-4">
          <div className="flex items-center gap-2 px-2 pb-3 border-b border-[#edf2f9] mb-2">
            <Layers className="w-4 h-4 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">Assessment Types</h2>
          </div>
          <div className="space-y-1">
            {ASSESSMENT_TYPES_SUMMARY.map((item) => {
              const active = selectedType === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSelectedType(item.label)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#e8f2ff] text-[#1d75e8]'
                      : 'text-[#334155] hover:bg-[#f6f9fe]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-bold">{item.count.toLocaleString()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Table */}
        <div className="lg:col-span-9 soft-card rounded-3xl p-5 space-y-4">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {statusTabs.map((t) => (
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
                  <th className="py-3 px-3">Assessment Type</th>
                  <th className="py-3 px-3">Score / Result</th>
                  <th className="py-3 px-3">Risk Level</th>
                  <th className="py-3 px-3">Assessment Date</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => onOpenPatientOmr(row)}
                    className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#334155] whitespace-nowrap">
                      {row.uhid}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <PatientAvatar name={row.patientName} />
                        <span className="font-bold text-[#132240] hover:text-[#1d75e8] whitespace-nowrap">
                          {row.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{row.type}</td>
                    <td className="py-3.5 px-3 font-bold text-[#132240] whitespace-nowrap">
                      {row.score}
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusPill status={row.riskLevel} />
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#64748b]" />
                        {row.date}
                      </span>
                    </td>
                    <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onCycleStatus(row.id)}
                        title="Click to update review status"
                        className="cursor-pointer"
                      >
                        <StatusPill status={row.status} />
                      </button>
                    </td>
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenDetail({
                              title: `${row.patientName} — ${row.type}`,
                              subtitle: `${row.uhid} • ${row.date}`,
                              fields: {
                                'Score / Result': row.score,
                                'Risk Stratification': row.riskLevel,
                                'Review Status': row.status,
                                Recommendation:
                                  row.riskLevel === 'High'
                                    ? 'Immediate psychiatrist review & safety plan check.'
                                    : 'Continue scheduled therapy & re-assess in 2 weeks.',
                              },
                            })
                          }
                          title="View Assessment Report"
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPatientOmr(row)}
                          title="Open Patient OMR"
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onCycleStatus(row.id)}
                          title="Advance Review Status"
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

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#475569]">
            <span>Showing 1 – {filtered.length} of 1,562 assessments</span>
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
    </div>
  );
}
