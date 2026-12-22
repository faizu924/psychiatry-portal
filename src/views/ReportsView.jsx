import React from 'react';
import {
  BarChart3,
  Users,
  CalendarCheck,
  Flower2,
  MessageSquare,
  Flag,
  Calendar,
  Download,
  TrendingUp,
  CheckCircle2,
  Clock,
  Lightbulb,
  AlertTriangle,
} from 'lucide-react';
import { KpiCard } from '../components/Badges';
import { DonutChart, AreaTrendChart, StackedVolumeChart } from '../components/Charts';
import { formatShortDate } from '../utils/dateTime';

export default function ReportsView({ onExportReport }) {
  const patientTrendData = [
    { label: 'Jul', value: 440 },
    { label: 'Aug', value: 600 },
    { label: 'Sep', value: 690 },
    { label: 'Oct', value: 810 },
    { label: 'Nov', value: 940 },
    { label: 'Dec', value: 1120 },
  ];

  const conditionSegments = [
    { label: 'Anxiety Disorders', percent: 25, color: '#2584f4' },
    { label: 'Depression', percent: 22, color: '#14b8a6' },
    { label: 'Stress & Adjustment', percent: 16, color: '#60a5fa' },
    { label: 'Sleep Disorders', percent: 10, color: '#93c5fd' },
    { label: 'Other (OCD, ADHD, etc.)', percent: 27, color: '#fde047' },
  ];

  const therapyOutcomes = [
    { label: 'Improved', pct: 56, color: '#14b8a6', icon: CheckCircle2, iconBg: 'bg-[#e2f9f2] text-[#14b8a6]' },
    { label: 'Stable', pct: 28, color: '#3b82f6', icon: TrendingUp, iconBg: 'bg-[#e6f1fe] text-[#2584f4]' },
    { label: 'Needs Further Support', pct: 16, color: '#fcd34d', icon: Clock, iconBg: 'bg-[#fef3c7] text-[#d97706]' },
  ];

  const performanceRows = [
    { service: 'Individual Counselling', sessions: 682, patients: 640, improvement: '59%' },
    { service: 'Group Counselling', sessions: 214, patients: 196, improvement: '52%' },
    { service: 'Family Counselling', sessions: 176, patients: 164, improvement: '55%' },
    { service: 'Behavioural Therapy', sessions: 52, patients: 49, improvement: '61%' },
    { service: 'Stress Management', sessions: 48, patients: 45, improvement: '58%' },
  ];

  const sessionVolume = [
    { label: 'W1', counselling: 78, therapy: 42 },
    { label: 'W2', counselling: 88, therapy: 52 },
    { label: 'W3', counselling: 96, therapy: 62 },
    { label: 'W4', counselling: 108, therapy: 64 },
    { label: 'W5', counselling: 120, therapy: 74 },
    { label: 'W6', counselling: 140, therapy: 84 },
  ];

  const insights = [
    {
      text: 'Anxiety cases increased by 14% this month.',
      bg: 'bg-[#ebf9f5] border-[#d2f3e8]',
      icon: TrendingUp,
      iconColor: 'text-[#14b8a6]',
    },
    {
      text: 'Group counselling shows 52% positive outcome.',
      bg: 'bg-[#edf5ff] border-[#d9e9fe]',
      icon: Users,
      iconColor: 'text-[#2584f4]',
    },
    {
      text: '16% of patients need extended therapy support.',
      bg: 'bg-[#fff9ec] border-[#fef0cd]',
      icon: Clock,
      iconColor: 'text-[#d97706]',
    },
    {
      text: '5 high-risk cases were identified and are under active review.',
      bg: 'bg-[#fff2f5] border-[#ffe0e7]',
      icon: AlertTriangle,
      iconColor: 'text-[#e11d48]',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0 mt-0.5">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">Reports</h1>
            <p className="text-sm text-[#475569]">
              Clinical, therapy, counselling and departmental insights
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#dce6f4] bg-white text-xs font-bold text-[#132240] shadow-xs">
            <Calendar className="w-4 h-4 text-[#475569]" />
            <span>Dec 01, 2026 – {formatShortDate()}</span>
          </div>
          <button
            type="button"
            onClick={onExportReport}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <KpiCard icon={Users} tone="blue" label="Total Patients" value="1,248" trend="↑ +6%" />
        <KpiCard icon={CalendarCheck} tone="blue" label="Assessments" value="1,562" trend="↑ +8%" />
        <KpiCard icon={Flower2} tone="mint" label="Therapy Sessions" value="1,426" trend="↑ +12%" />
        <KpiCard icon={MessageSquare} tone="pink" label="Counselling Sessions" value="1,248" trend="↑ +9%" />
        <KpiCard icon={Flag} tone="mint" label="Improved Outcomes" value="698" trend="56%" />
      </div>

      {/* Middle Row: Patient Trend, Condition Distribution, Therapy Outcome */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 soft-card rounded-3xl p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#2584f4]" />
              <h2 className="font-display font-bold text-base text-[#132240]">Patient Trend</h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#dcfce7] text-[#15803d]">
              ↑ +18%
            </span>
          </div>
          <AreaTrendChart data={patientTrendData} />
        </div>

        <div className="lg:col-span-4 soft-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">
              Condition Distribution
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 my-auto">
            <DonutChart
              segments={conditionSegments}
              centerValue="1,248"
              centerLabel="Patients"
              size={142}
              strokeWidth={22}
            />
            <div className="space-y-2 w-full max-w-[195px]">
              {conditionSegments.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="font-medium text-[#334155] truncate">{seg.label}</span>
                  </div>
                  <span className="font-bold text-[#132240]">{seg.percent}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 soft-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">Therapy Outcome</h2>
          </div>

          <div className="space-y-4 my-auto">
            {therapyOutcomes.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="grid grid-cols-12 items-center gap-2 text-xs">
                  <div className="col-span-5 flex items-center gap-2 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${item.iconBg}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-semibold text-[#132240] truncate">{item.label}</span>
                  </div>
                  <div className="col-span-5 h-3 rounded-full bg-[#eef3fb] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${item.pct}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <span className="col-span-2 text-right font-bold text-[#132240]">
                    {item.pct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Department Performance, Session Volume, Top Clinical Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 soft-card rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">
              Department Performance
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f3f8fe] text-[11.5px] font-bold text-[#132240]">
                  <th className="py-2 px-3 rounded-l-xl">Service</th>
                  <th className="py-2 px-2 text-right">Sessions</th>
                  <th className="py-2 px-2 text-right">Patients</th>
                  <th className="py-2 px-3 rounded-r-xl text-right">Improvement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-xs">
                {performanceRows.map((row) => (
                  <tr key={row.service} className="hover:bg-[#f8fbff]">
                    <td className="py-2.5 px-3 font-semibold text-[#132240]">{row.service}</td>
                    <td className="py-2.5 px-2 text-right font-medium text-[#334155]">
                      {row.sessions}
                    </td>
                    <td className="py-2.5 px-2 text-right font-medium text-[#334155]">
                      {row.patients}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span className="inline-flex px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#15803d] font-bold">
                        ↑ {row.improvement}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 soft-card rounded-3xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <CalendarCheck className="w-4 h-4 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">
              Session Volume <span className="text-xs font-medium text-[#64748b]">(Last 6 Weeks)</span>
            </h2>
          </div>

          <StackedVolumeChart data={sessionVolume} />

          <div className="flex items-center justify-center gap-5 pt-2 text-xs font-semibold text-[#334155]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#77b8fb]" /> Counselling Sessions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1ad1a3]" /> Therapy Sessions
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 soft-card rounded-3xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-[#2584f4]" />
            <h2 className="font-display font-bold text-base text-[#132240]">
              Top Clinical Insights
            </h2>
          </div>

          <div className="space-y-2.5">
            {insights.map((ins, i) => {
              const Icon = ins.icon;
              return (
                <div
                  key={i}
                  className={`rounded-2xl border px-3.5 py-2.5 flex items-center gap-3 text-xs font-semibold text-[#132240] ${ins.bg}`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${ins.iconColor}`} />
                  <span>{ins.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
