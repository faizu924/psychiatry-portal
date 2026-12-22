import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  Users,
  Flower2,
  MessageSquare,
  CalendarClock,
  Search,
  Eye,
  Pencil,
  MoreHorizontal,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard, PatientAvatar, StatusPill } from '../components/Badges';
import { formatShortDate } from '../utils/dateTime';

const TYPE_PILL = {
  Consultation: { bg: 'bg-[#e6f1fe] text-[#1d75e8]', icon: Stethoscope, label: 'Consultation' },
  Therapy: { bg: 'bg-[#e2f9f2] text-[#15803d]', icon: Flower2, label: 'Therapy Session' },
  Counselling: { bg: 'bg-[#fdebf3] text-[#db2777]', icon: MessageSquare, label: 'Counselling' },
  'Follow-up': { bg: 'bg-[#f1ebfe] text-[#7c3aed]', icon: CalendarClock, label: 'Follow-up' },
};

export default function AppointmentsView({ appointments, onOpenBookModal, onOpenPatientOmr, onOpenDetail, onCycleStatus }) {
  const [filterType, setFilterType] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = appointments.filter((a) => {
    const matchesType = filterType === 'All' || a.type === filterType;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      a.patientName.toLowerCase().includes(q) ||
      a.uhid.toLowerCase().includes(q) ||
      (a.mobile && a.mobile.includes(q));
    return matchesType && matchesSearch;
  });

  const tabs = [
    { id: 'All', label: `All Appointments (${28 + Math.max(0, appointments.length - 8)})` },
    { id: 'Consultation', label: 'Consultation (14)' },
    { id: 'Therapy', label: 'Therapy (08)' },
    { id: 'Counselling', label: 'Counselling (06)' },
    { id: 'Follow-up', label: 'Follow-up (12)' },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">Appointments</h1>
            <p className="text-sm text-[#475569]">
              Manage patient consultations, therapy and counselling sessions
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenBookModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Book Appointment
        </button>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KpiCard icon={Calendar} tone="blue" label="Today's Appointments" value="28" trend="↑ +12%" />
        <KpiCard icon={Users} tone="teal" label="Consultations" value="14" />
        <KpiCard icon={Flower2} tone="mint" label="Therapy Sessions" value="08" />
        <KpiCard icon={MessageSquare} tone="pink" label="Counselling Sessions" value="06" />
        <KpiCard icon={CalendarClock} tone="lavender" label="Follow-ups" value="12" />
      </div>

      {/* Table Card */}
      <div className="soft-card rounded-3xl p-5 space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterType === tab.id
                    ? 'bg-[#1d75e8] text-white shadow-xs'
                    : 'bg-[#f4f8fe] text-[#334155] hover:bg-[#e8f1fc]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs font-semibold text-[#132240]">
              <Calendar className="w-3.5 h-3.5 text-[#475569]" />
              <span>{formatShortDate()}</span>
            </div>
            <div className="relative w-full sm:w-auto">
              <Search className="w-4 h-4 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Patient / UHID / Mobile"
                className="pl-9 pr-3.5 py-2 rounded-xl border border-[#dce6f4] bg-white text-xs text-[#132240] w-full sm:w-64 focus:outline-none focus:border-[#2584f4]"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f3f8fe] text-xs font-bold text-[#132240]">
                <th className="py-3 px-4 rounded-l-xl">Time</th>
                <th className="py-3 px-3">Patient Name</th>
                <th className="py-3 px-3">Age / Gender</th>
                <th className="py-3 px-3">Appointment Type</th>
                <th className="py-3 px-3">Reason / Concern</th>
                <th className="py-3 px-3">Consultant / Counsellor</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-4 rounded-r-xl text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
              {filtered.map((apt) => {
                const pill = TYPE_PILL[apt.type] || TYPE_PILL.Consultation;
                const PillIcon = pill.icon;
                return (
                  <tr
                    key={apt.id}
                    onClick={() => onOpenPatientOmr(apt)}
                    className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-medium text-[#334155] whitespace-nowrap">
                      {apt.time}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <PatientAvatar name={apt.patientName} />
                        <span className="font-bold text-[#132240] hover:text-[#1d75e8] whitespace-nowrap">
                          {apt.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">
                      {apt.age} Y / {apt.gender}
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${pill.bg}`}
                      >
                        <PillIcon className="w-3.5 h-3.5" />
                        {pill.label}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{apt.reason}</td>
                    <td className="py-3.5 px-3 text-[#334155] whitespace-nowrap">{apt.clinician}</td>
                    <td className="py-3.5 px-3" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onCycleStatus(apt.id)}
                        title="Click to update status"
                        className="cursor-pointer"
                      >
                        <StatusPill status={apt.status} />
                      </button>
                    </td>
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenPatientOmr(apt)}
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                          title="Open Patient OMR"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onCycleStatus(apt.id)}
                          className="p-1.5 rounded-full bg-[#e6f1fe] text-[#2584f4] hover:bg-[#d5e7fd] cursor-pointer"
                          title="Advance Status"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenDetail({
                              title: `${apt.patientName} — Appointment Summary`,
                              subtitle: `${apt.uhid} • ${apt.time} • ${apt.date}`,
                              fields: {
                                'Appointment Type': pill.label,
                                'Age / Gender': `${apt.age} Y / ${apt.gender}`,
                                'Reason / Concern': apt.reason,
                                Clinician: apt.clinician,
                                Mobile: apt.mobile || '98401 22310',
                                Status: apt.status,
                              },
                            })
                          }
                          className="p-1.5 rounded-full text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
                          title="Quick Summary"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs text-[#475569]">
          <span>Showing 1 – {filtered.length} of 28 appointments</span>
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
