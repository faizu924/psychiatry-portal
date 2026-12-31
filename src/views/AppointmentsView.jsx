import React, { useState, useMemo } from 'react';
import {
  CalendarDays,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  Stethoscope,
  X,
} from 'lucide-react';
import { PatientAvatar, StatusPill } from '../components/Badges';

function getPriorityStyle(priority = 'Medium') {
  if (priority === 'High') return { bg: 'bg-[#fee2e2]', text: 'text-[#dc2626]' };
  if (priority === 'Low') return { bg: 'bg-[#dcfce7]', text: 'text-[#15803d]' };
  return { bg: 'bg-[#fef3c7]', text: 'text-[#d97706]' };
}

export default function AppointmentsView({
  appointments,
  onOpenBookModal,
  onOpenPatientOmr,
  onCycleStatus,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(appointments[0]?.id || null);

  const enrichedAppointments = useMemo(() => {
    return appointments.map((apt, idx) => ({
      ...apt,
      gender: apt.gender || (apt.patientName === 'Priya Kumar' ? 'Female' : 'Male'),
      priority: apt.priority || (idx === 1 ? 'High' : idx === 0 ? 'Medium' : 'Low'),
      reason: apt.reason || apt.type || 'Consultation',
      date: apt.date || '2026-12-21',
    }));
  }, [appointments]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return enrichedAppointments.filter((a) => {
      const matchStatus = statusFilter === 'All' || a.status === statusFilter;
      const matchSearch =
        !q ||
        a.patientName.toLowerCase().includes(q) ||
        a.uhid.toLowerCase().includes(q) ||
        a.reason.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [enrichedAppointments, search, statusFilter]);

  const handleStatusAction = (e, apt, newStatus, openEmr = false) => {
    e.stopPropagation();
    if (onCycleStatus) {
      onCycleStatus(apt.id, newStatus);
    }
    if (openEmr && onOpenPatientOmr) {
      onOpenPatientOmr({ ...apt, status: newStatus });
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="soft-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#132240]">
              Appointments
            </h1>
            <p className="text-xs sm:text-sm text-[#475569]">
              Select a patient from the queue or click any appointment card, then click Start Consultation to open their EMR
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenBookModal}
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Appointment
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex items-center gap-2 bg-white border border-[#dce6f4] rounded-xl px-3.5 py-2.5 flex-1 max-w-md shadow-2xs">
          <Search className="w-4 h-4 text-[#64748b] shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by patient name, UHID or consultation reason"
            className="w-full bg-transparent text-sm text-[#132240] placeholder:text-[#94a3b8] focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by appointment status"
          className="bg-white border border-[#dce6f4] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#132240] focus:outline-none cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="Consultation">Consultation</option>
          <option value="In Progress">In Progress</option>
          <option value="In Consultation">In Consultation</option>
          <option value="Waiting">Waiting</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Completed">Completed</option>
          <option value="Not Came">Not Came</option>
        </select>
      </div>

      {/* Split Layout: Left Patient List + Right Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Patient Queue */}
        <aside
          aria-label="Patient Queue"
          className="lg:col-span-3 soft-card rounded-2xl p-3.5 space-y-2"
        >
          <div className="text-xs font-bold text-[#64748b] tracking-wide px-1 pb-1">
            PATIENT LIST ({filtered.length})
          </div>
          {filtered.length === 0 ? (
            <div className="py-6 text-center text-xs text-[#64748b]">
              No patients match your search or filter.
            </div>
          ) : (
            <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-0.5">
              {filtered.map((apt, idx) => {
                const isSelected = selectedId === apt.id;
                return (
                  <button
                    key={apt.id}
                    type="button"
                    onClick={() => setSelectedId(apt.id)}
                    className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl text-left transition cursor-pointer border ${
                      isSelected
                        ? 'bg-[#e8f2ff] border-[#bfd9fc]'
                        : 'bg-white border-transparent hover:bg-[#f4f8fe]'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#2584f4] text-white'
                          : 'bg-[#eef4fb] text-[#475569]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-[13px] text-[#142033] truncate">
                        {apt.patientName}
                      </div>
                      <div className="text-[11.5px] text-[#64748b] truncate">
                        {apt.reason}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Cards Grid */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full soft-card rounded-2xl p-10 text-center text-sm text-[#64748b]">
              No appointments found.
            </div>
          ) : (
            filtered.map((apt) => {
              const isExpanded = selectedId === apt.id;
              const prio = getPriorityStyle(apt.priority);

              if (isExpanded) {
                return (
                  <div
                    key={apt.id}
                    className="sm:col-span-2 soft-card rounded-2xl p-4 border border-[#38bdf8] bg-white"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-[135px_1fr] gap-4 items-start">
                      {/* Left Section */}
                      <div className="flex flex-col items-center text-center">
                        <div className="w-28 h-24 rounded-2xl bg-[#ebf6fc] text-[#0099d6] font-display font-extrabold text-3xl flex items-center justify-center mb-2">
                          {apt.patientName.charAt(0).toUpperCase()}
                        </div>
                        <div className="font-bold text-[13.5px] text-[#142033]">
                          {apt.patientName}
                        </div>
                        <div className="mt-1">
                          <StatusPill status={apt.status} />
                        </div>
                      </div>

                      {/* Right Section */}
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#e5eaf0] mb-2.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-[15px] text-[#142033]">
                              {apt.patientName}
                            </span>
                            <StatusPill status={apt.status} />
                          </div>
                          <button
                            type="button"
                            aria-label="Close expanded card"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedId(null);
                            }}
                            className="w-7 h-7 rounded-full border border-[#e5eaf0] flex items-center justify-center hover:bg-[#f1f6fd] text-[#64748b] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* 5 Numbered Details */}
                        <div className="space-y-1 text-[12px]">
                          <div className="flex justify-between gap-2">
                            <span className="text-[#64748b]">1. Name</span>
                            <strong className="text-[#142033]">{apt.patientName}</strong>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#64748b]">2. Appointment date</span>
                            <strong className="text-[#142033]">{apt.date}</strong>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#64748b]">3. Age</span>
                            <strong className="text-[#142033]">{apt.age} Y</strong>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#64748b]">4. Patient visit</span>
                            <strong className="text-[#142033]">{apt.type}</strong>
                          </div>
                          <div className="flex justify-between gap-2">
                            <span className="text-[#64748b]">5. Status</span>
                            <strong className="text-[#142033]">{apt.status}</strong>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 border-t border-[#e5eaf0]">
                          <button
                            type="button"
                            onClick={(e) => handleStatusAction(e, apt, 'Completed')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#00bf83] text-white text-[11.5px] font-bold whitespace-nowrap hover:brightness-95 transition cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Complete
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleStatusAction(e, apt, 'Not Came')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#fee2e2] text-[#dc2626] border border-[#fecaca] text-[11.5px] font-bold whitespace-nowrap hover:bg-[#fecaca]/60 transition cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Not Came
                          </button>
                          <button
                            type="button"
                            onClick={(e) =>
                              handleStatusAction(e, apt, 'In Consultation', true)
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#00a6df] text-white text-[11.5px] font-bold whitespace-nowrap hover:brightness-95 transition cursor-pointer"
                          >
                            <Stethoscope className="w-3.5 h-3.5" /> Start Consultation
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={apt.id}
                  onClick={() => setSelectedId(apt.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(apt.id);
                    }
                  }}
                  className="soft-card rounded-2xl p-4 flex flex-col justify-between cursor-pointer hover:border-[#bfd9fc] transition"
                >
                  <div>
                    <div className="flex justify-center mb-2.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${prio.bg} ${prio.text}`}
                      >
                        {apt.priority}
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center">
                      <PatientAvatar name={apt.patientName} />
                      <div className="font-bold text-sm text-[#142033] mt-2">
                        {apt.patientName}
                      </div>
                      <div className="text-xs text-[#64748b] mt-0.5">{apt.reason}</div>
                      <div className="text-[11.5px] text-[#64748b] mt-1.5">
                        {apt.age} Y • {apt.gender}
                      </div>
                      <div className="text-[11.5px] font-semibold text-[#142033] mt-0.5">
                        {apt.uhid}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center mt-3 pt-2.5 border-t border-[#e5eaf0]">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e6f1fe] text-[#1d75e8] text-[11.5px] font-semibold">
                      <Clock className="w-3 h-3" /> {apt.time}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
