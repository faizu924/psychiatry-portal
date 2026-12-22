import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Users,
  CalendarCheck,
  RefreshCw,
  Stethoscope,
  Flower2,
  ClipboardCheck,
  MessageSquare,
  AlertTriangle,
  ArrowRight,
  Brain,
  Video,
  MapPin,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard, PatientAvatar, StatusPill } from '../components/Badges';
import { DonutChart } from '../components/Charts';
import { getScheduleForDate } from '../data/clinicalData';
import { formatFullDate, formatDayMonth, formatTime } from '../utils/dateTime';

export default function DashboardView({
  appointments,
  alerts,
  onNavigate,
  onOpenPatientOmr,
  onDismissAlert,
}) {
  const [now, setNow] = useState(() => new Date());
  const [selectedScheduleDate, setSelectedScheduleDate] = useState(() => new Date());
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const scheduleDate = formatDayMonth(selectedScheduleDate);
  const scheduleRows = getScheduleForDate(selectedScheduleDate);

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDayIdx = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarCells = [
    ...Array(firstDayIdx).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const patientOverviewSegments = [
    { label: 'Ongoing Treatment', percent: 52, color: '#2584f4' },
    { label: 'Follow-up', percent: 24, color: '#2dd4bf' },
    { label: 'New Patients', percent: 14, color: '#a78bfa' },
    { label: 'Recovered / Stable', percent: 10, color: '#fde047' },
  ];

  const commonConditions = [
    { name: 'Anxiety Disorders', count: 312, pct: 85, color: 'from-[#2584f4] to-[#60a5fa]' },
    { name: 'Depression', count: 276, pct: 74, color: 'from-[#14b8a6] to-[#34d399]' },
    { name: 'Stress & Adjustment', count: 198, pct: 55, color: 'from-[#93c5fd] to-[#bfdbfe]' },
    { name: 'Sleep Disorders', count: 126, pct: 38, color: 'from-[#a78bfa] to-[#c4b5fd]' },
    { name: 'Other (OCD, ADHD)', count: 98, pct: 28, color: 'from-[#6ee7b7] to-[#a7f3d0]' },
  ];

  const toggleScheduleDate = () => {
    setScheduleDayOffset((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <div className="space-y-5">
      {/* Greeting & Quick Summary Pills */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 text-xs font-medium text-[#475569] mb-1">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#2584f4]" />
              {formatFullDate(now)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#2584f4]" />
              {formatTime(now)}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-[28px] font-extrabold text-[#132240] tracking-tight">
            Good Morning, Dr. Ananya Rao
          </h1>
          <p className="text-sm text-[#475569] font-medium">
            Psychiatry &amp; Counselling Department
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="soft-card rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-[#e2f9f2] text-[#17b897] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-[#334155]">Active Patients</span>
            <span className="font-display text-lg font-extrabold text-[#132240]">326</span>
          </div>
          <div className="soft-card rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-[#334155]">Today&apos;s Appointments</span>
            <span className="font-display text-lg font-extrabold text-[#132240]">28</span>
          </div>
          <div className="soft-card rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-[#e4f8f8] text-[#0d9488] flex items-center justify-center">
              <RefreshCw className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-[#334155]">Follow-ups Due</span>
            <span className="font-display text-lg font-extrabold text-[#132240]">12</span>
          </div>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        <KpiCard icon={Users} tone="blue" label="Total Patients" value="1,248" trend="↑ +6%" />
        <KpiCard icon={Stethoscope} tone="pink" label="Today's Consultations" value="28" />
        <KpiCard icon={Flower2} tone="mint" label="Therapy Sessions" value="14" />
        <KpiCard icon={ClipboardCheck} tone="lavender" label="Assessments" value="18" />
        <KpiCard icon={MessageSquare} tone="teal" label="Counselling Sessions" value="12" />
        <KpiCard icon={AlertTriangle} tone="rose" label="High-Risk Cases" value="05" />
      </div>

      {/* Upper Row: Today's Appointments + Upcoming Therapy & Counselling Schedule */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Today's Appointments */}
        <div className="xl:col-span-6 soft-card rounded-3xl p-5">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#2584f4]" />
              <h2 className="font-display font-bold text-[17px] text-[#132240]">
                Today&apos;s Appointments
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#2584f4] hover:underline cursor-pointer"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f3f8fe] text-[11.5px] font-bold text-[#334155]">
                  <th className="py-2.5 px-3 rounded-l-xl">Time</th>
                  <th className="py-2.5 px-2">Patient Name</th>
                  <th className="py-2.5 px-2">Age</th>
                  <th className="py-2.5 px-2">Visit Type</th>
                  <th className="py-2.5 px-3 rounded-r-xl text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13px]">
                {appointments.slice(0, 4).map((apt) => (
                  <tr
                    key={apt.id}
                    onClick={() => onOpenPatientOmr(apt)}
                    className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-3 font-medium text-[#334155] whitespace-nowrap">
                      {apt.time}
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <PatientAvatar name={apt.patientName} />
                        <span className="font-bold text-[#132240] whitespace-nowrap">
                          {apt.patientName}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-[#475569] whitespace-nowrap">{apt.age} Y</td>
                    <td className="py-3 px-2 text-[#334155] whitespace-nowrap">{apt.visitType}</td>
                    <td className="py-3 px-3 text-right">
                      <StatusPill status={apt.dashboardStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Therapy & Counselling Schedule (Moved Up + Simple Date Button at Top) */}
        <div className="xl:col-span-6 soft-card rounded-3xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-[#17b897]" />
              <h2 className="font-display font-bold text-[17px] text-[#132240]">
                Upcoming Therapy &amp; Counselling Schedule
              </h2>
            </div>
            <div className="flex items-center gap-2.5 relative">
              <button
                type="button"
                onClick={() => setShowCalendar((prev) => !prev)}
                title="Open calendar to view schedule by date"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eaf3fe] border border-[#d6e7fd] text-xs font-bold text-[#1d75e8] hover:bg-[#dcebfb] transition cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{scheduleDate}</span>
              </button>

              {showCalendar && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setShowCalendar(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 top-10 z-40 w-64 soft-card bg-white rounded-2xl p-3.5 shadow-xl border border-[#dce6f4]">
                  <div className="flex items-center justify-between mb-2.5">
                    <button
                      type="button"
                      onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}
                      className="p-1 rounded-lg hover:bg-[#f1f6fd] text-[#475569] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-display font-bold text-xs text-[#132240]">
                      {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}
                      className="p-1 rounded-lg hover:bg-[#f1f6fd] text-[#475569] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#64748b] mb-1">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {calendarCells.map((day, idx) => {
                      if (!day) return <span key={idx} />;
                      const cellDate = new Date(year, month, day);
                      const selected = isSameDay(cellDate, selectedScheduleDate);
                      const isToday = isSameDay(cellDate, now);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSelectedScheduleDate(cellDate);
                            setShowCalendar(false);
                          }}
                          className={`h-7 rounded-lg font-semibold transition cursor-pointer ${
                            selected
                              ? 'bg-[#1d75e8] text-white'
                              : isToday
                              ? 'bg-[#e6f1fe] text-[#1d75e8]'
                              : 'text-[#334155] hover:bg-[#f1f6fd]'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
                </>
              )}

              <button
                type="button"
                onClick={() => onNavigate('counselling')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#2584f4] hover:underline cursor-pointer"
              >
                View Full Schedule <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f3f8fe] text-[11.5px] font-bold text-[#334155]">
                  <th className="py-2.5 px-3 rounded-l-xl">Time</th>
                  <th className="py-2.5 px-2">Patient Name</th>
                  <th className="py-2.5 px-2">Session Type</th>
                  <th className="py-2.5 px-2">Therapist / Counsellor</th>
                  <th className="py-2.5 px-3 rounded-r-xl text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13px]">
                {scheduleRows.map((row, idx) => (
                  <tr
                    key={idx}
                    onClick={() => onOpenPatientOmr(row)}
                    className="hover:bg-[#f8fbff] transition-colors cursor-pointer"
                  >
                    <td className="py-3 px-3 font-medium text-[#334155] whitespace-nowrap">
                      {row.time}
                    </td>
                    <td className="py-3 px-2 font-bold text-[#132240] whitespace-nowrap">
                      {row.patientName}
                    </td>
                    <td className="py-3 px-2 text-[#334155] whitespace-nowrap">
                      {row.sessionType}
                    </td>
                    <td className="py-3 px-2 text-[#475569] whitespace-nowrap">
                      {row.therapist}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <StatusPill status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Lower Row: Patient Overview (with extra clinical content), Common Conditions, Clinical Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Patient Overview */}
        <div className="xl:col-span-4 soft-card rounded-3xl p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-[#2584f4]" />
              <h2 className="font-display font-bold text-[17px] text-[#132240]">Patient Overview</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('patients')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#2584f4] hover:underline cursor-pointer"
            >
              Registry <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <DonutChart
              segments={patientOverviewSegments}
              centerValue="1,248"
              centerLabel="Patients"
              size={142}
              strokeWidth={20}
            />
            <div className="space-y-2 w-full max-w-[190px]">
              {patientOverviewSegments.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="font-medium text-[#334155]">{seg.label}</span>
                  </div>
                  <span className="font-bold text-[#132240]">{seg.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Extra Clinical Content inside Patient Overview */}
          <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#edf2f9]">
            <div className="rounded-2xl bg-[#f3f8fe] px-3 py-2 text-center">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#475569]">
                <MapPin className="w-3 h-3 text-[#2584f4]" /> In-Person
              </div>
              <p className="font-display font-extrabold text-sm text-[#132240] mt-0.5">860</p>
            </div>
            <div className="rounded-2xl bg-[#f0fbf8] px-3 py-2 text-center">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#475569]">
                <Video className="w-3 h-3 text-[#17b897]" /> Teleconsult
              </div>
              <p className="font-display font-extrabold text-sm text-[#132240] mt-0.5">388</p>
            </div>
            <div className="rounded-2xl bg-[#f6f2ff] px-3 py-2 text-center">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#475569]">
                <TrendingUp className="w-3 h-3 text-[#8b5cf6]" /> Recovery
              </div>
              <p className="font-display font-extrabold text-sm text-[#132240] mt-0.5">84%</p>
            </div>
          </div>
        </div>

        {/* Common Conditions */}
        <div className="xl:col-span-4 soft-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-5 h-5 text-[#2584f4]" />
            <h2 className="font-display font-bold text-[17px] text-[#132240]">
              Common Conditions <span className="text-xs font-medium text-[#64748b]">(This Month)</span>
            </h2>
          </div>

          <div className="space-y-3.5 my-auto">
            {commonConditions.map((cond) => (
              <div key={cond.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                <span className="col-span-5 font-medium text-[#334155] truncate" title={cond.name}>
                  {cond.name}
                </span>
                <div className="col-span-5 h-2.5 rounded-full bg-[#eef3fb] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${cond.color}`}
                    style={{ width: `${cond.pct}%` }}
                  />
                </div>
                <span className="col-span-2 text-right font-bold text-[#132240]">{cond.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Alerts */}
        <div className="xl:col-span-4 soft-card rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-3.5">
            <AlertTriangle className="w-5 h-5 text-[#ec4899]" />
            <h2 className="font-display font-bold text-[17px] text-[#132240]">Clinical Alerts</h2>
          </div>

          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#f4fbf8] border border-[#d1fae5] text-center text-xs font-medium text-[#065f46]">
                All clinical alerts have been reviewed and resolved.
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 border ${
                    alert.severity === 'high'
                      ? 'bg-[#fff2f5] border-[#ffe0e7]'
                      : 'bg-[#fff9ec] border-[#fef0cd]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        alert.severity === 'high'
                          ? 'bg-[#ffe0e8] text-[#e11d48]'
                          : 'bg-[#fef0c7] text-[#d97706]'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-[#132240]">{alert.patient}</p>
                      <p className="text-xs text-[#475569] truncate">{alert.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[11px] font-medium text-[#64748b]">{alert.time}</span>
                    <button
                      type="button"
                      onClick={() => onDismissAlert(alert.id)}
                      className="text-[11px] font-bold text-[#2584f4] hover:underline cursor-pointer"
                    >
                      Mark Reviewed
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
