import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  RefreshCw,
  CalendarCheck,
  Star,
  Plus,
  Upload,
  Search,
  Calendar,
  Eye,
  Pencil,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard, PatientAvatar, StatusPill } from '../components/Badges';

export default function PatientsView({ patients, onOpenRegisterModal, onOpenDetail, onOpenPatientOmr, onCycleStatus }) {
  const [tab, setTab] = useState('All');
  const [conditionFilter, setConditionFilter] = useState('All Conditions');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = patients.filter((p) => {
    const matchesTab = tab === 'All' || p.category === tab;
    const matchesCondition =
      conditionFilter === 'All Conditions' || p.concern === conditionFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.uhid.toLowerCase().includes(q) ||
      (p.mobile && p.mobile.includes(q));
    return matchesTab && matchesCondition && matchesSearch;
  });

  const tabs = [
    { id: 'All', label: 'All Patients (1,248)' },
    { id: 'Active', label: 'Active (326)' },
    { id: 'Follow-up', label: 'Follow-up (214)' },
    { id: 'New', label: 'New (42)' },
    { id: 'Discharged', label: 'Discharged (666)' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">Patients</h1>
            <p className="text-sm text-[#475569]">
              Manage patient records, clinical details and treatment progress
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#dce6f4] text-[#1d75e8] text-sm font-bold shadow-xs hover:bg-[#f4f8fe] transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Register Patient
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenDetail({
                title: 'Bulk Patient Import',
                subtitle: 'UHID CSV / HL7 FHIR Sync',
                fields: {
                  'Supported Formats': 'CSV, XLSX, Hospital HIS Sync',
                  'Department Prefix': 'BLH-PSY-XXX',
                  'Last Synced': 'Dec 21, 2026 • 09:45 AM',
                  Status: 'Connected to BloomLife Central HIS',
                },
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Import / Bulk
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KpiCard icon={Users} tone="blue" label="Total Patients" value="1,248" trend="↑ +6%" />
        <KpiCard icon={UserPlus} tone="blue" label="New Patients" sublabel="(This Month)" value="42" />
        <KpiCard icon={RefreshCw} tone="mint" label="Ongoing Treatment" value="326" />
        <KpiCard icon={CalendarCheck} tone="lavender" label="Follow-up Patients" value="214" />
        <KpiCard icon={Star} tone="amber" label="Discharged / Stable" value="666" />
      </div>

      {/* Table Card */}
      <div className="soft-card rounded-3xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#1d75e8] text-white shadow-xs'
                    : 'bg-[#f4f8fe] text-[#334155] hover:bg-[#e8f1fc]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={conditionFilter}
              onChange={(e) => setConditionFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs font-semibold text-[#132240] focus:outline-none focus:border-[#2584f4]"
            >
              <option>All Conditions</option>
              <option>Anxiety Disorder</option>
              <option>Depressive Symptoms</option>
              <option>Stress &amp; Anger Management</option>
              <option>Sleep Disorder</option>
              <option>Relationship Concerns</option>
            </select>
            <div className="relative w-full sm:w-auto">
              <Search className="w-4 h-4 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Name / UHID / Mobile"
                className="pl-9 pr-3.5 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs text-[#132240] w-full sm:w-60 focus:outline-none focus:border-[#2584f4]"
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
                <th className="py-3 px-3">Age / Gender</th>
                <th className="py-3 px-3">Primary Concern</th>
                <th className="py-3 px-3">Treatment Status</th>
                <th className="py-3 px-3">Next Visit</th>
                <th className="py-3 px-3">Assigned To</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
              {filtered.map((p) => (
                <tr
                  key={p.uhid}
                  onClick={() => onOpenPatientOmr(p)}
                  className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                >
                  <td className="py-3.5 px-4 font-semibold text-[#334155] whitespace-nowrap">
                    {p.uhid}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2.5">
                      <PatientAvatar name={p.name} />
                      <span className="font-bold text-[#132240] hover:text-[#1d75e8] whitespace-nowrap">
                        {p.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                    {p.age} Y / {p.gender}
                  </td>
                  <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{p.concern}</td>
                  <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => onCycleStatus(p.uhid)}
                      title="Click to update treatment status"
                      className="cursor-pointer"
                    >
                      <StatusPill status={p.status} withDot />
                    </button>
                  </td>
                  <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#64748b]" />
                      {p.nextVisit}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{p.assignedTo}</td>
                  <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenPatientOmr(p)}
                        className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        title="Open Patient OMR"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onCycleStatus(p.uhid)}
                        className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                        title="Update Treatment Status"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenDetail({
                            title: p.name,
                            subtitle: `${p.uhid} • ${p.age} Y / ${p.gender}`,
                            fields: {
                              'Primary Concern': p.concern,
                              'Treatment Status': p.status,
                              'PHQ-9 / GAD-7': `${p.phq9} / ${p.gad7}`,
                              'Next Visit': p.nextVisit,
                              'Assigned Clinician': p.assignedTo,
                              'Clinical Notes': p.notes,
                            },
                          })
                        }
                        className="p-1.5 rounded-full text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
                        title="Quick Clinical Summary"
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
          <span>Showing 1 – {filtered.length} of 1,248 patients</span>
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
  );
}
