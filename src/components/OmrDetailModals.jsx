import React, { useState } from 'react';
import {
  X,
  User,
  FlaskConical,
  Calendar,
  Search,
  FileText,
  Pill,
  Stethoscope,
  HeartPulse,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  ArrowUpCircle,
  Trash2,
  Plus,
  Printer,
  Check,
} from 'lucide-react';
import { formatShortDate, formatTime } from '../utils/dateTime';

/* 1. Assessments / Clinical Parameters Modal (from Laboratory Test layout) */
export function AssessmentsDetailModal({ patient, onClose }) {
  const [period, setPeriod] = useState('Present');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const params = [
    {
      name: 'PHQ-9 (Depression)',
      value: period === 'Present' ? String(patient.phq9 ?? 14) : String((patient.phq9 ?? 14) + 4),
      unit: '/ 27 pts',
      ref: 'Ref: 0 – 4 (Minimal)',
      status: (patient.phq9 ?? 14) >= 10 ? 'Elevated' : 'Normal',
    },
    {
      name: 'GAD-7 (Anxiety)',
      value: period === 'Present' ? String(patient.gad7 ?? 12) : String((patient.gad7 ?? 12) + 3),
      unit: '/ 21 pts',
      ref: 'Ref: 0 – 4 (Minimal)',
      status: (patient.gad7 ?? 12) >= 10 ? 'Elevated' : 'Normal',
    },
    {
      name: 'PSS (Stress Scale)',
      value: period === 'Present' ? String(patient.pss ?? 16) : String((patient.pss ?? 16) + 5),
      unit: '/ 40 pts',
      ref: 'Ref: 0 – 13 (Low)',
      status: (patient.pss ?? 16) >= 24 ? 'Elevated' : 'Normal',
    },
    {
      name: 'ASRS (ADHD)',
      value: String(patient.asrs ?? 8),
      unit: '/ 24 pts',
      ref: 'Ref: 0 – 13',
      status: (patient.asrs ?? 8) >= 14 ? 'Elevated' : 'Normal',
    },
    {
      name: 'AUDIT (Substance)',
      value: String(patient.audit ?? 2),
      unit: '/ 40 pts',
      ref: 'Ref: 0 – 7',
      status: (patient.audit ?? 2) >= 8 ? 'Elevated' : 'Normal',
    },
    {
      name: 'Sleep Quality (PSQI)',
      value: period === 'Present' ? String(patient.psqi ?? 5) : String((patient.psqi ?? 5) + 3),
      unit: '/ 21 pts',
      ref: 'Ref: ≤ 5',
      status: (patient.psqi ?? 5) >= 8 ? 'Elevated' : 'Normal',
    },
    {
      name: 'TSH (Thyroid Screen)',
      value: patient.tsh || '2.4',
      unit: 'mIU/L',
      ref: 'Ref: 0.4 – 4.0',
      status: 'Normal',
    },
    {
      name: 'Vitamin B12',
      value: patient.b12 || '412',
      unit: 'pg/mL',
      ref: 'Ref: 200 – 900',
      status: 'Normal',
    },
  ];

  const elevatedCount = params.filter((p) => p.status === 'Elevated').length;
  const normalCount = params.filter((p) => p.status === 'Normal').length;

  const visible = params.filter((p) => {
    const matchFilter = filter === 'All' || p.status === filter;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#0f172a]/35 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-5xl p-4 sm:p-6 shadow-2xl border border-[#e2ecf8] my-auto max-h-[92vh] overflow-y-auto space-y-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2584f4]" />
            <h2 className="font-display text-lg font-extrabold text-[#132240]">
              Psychological Assessments &amp; Screening
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-full bg-[#17b897] text-white text-xs font-bold flex items-center justify-center">
              {(patient.name || 'P').charAt(0).toUpperCase()}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Patient Info Strip */}
        <div className="rounded-2xl border border-[#e6eef8] bg-[#fafcff] p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#e2f9f2] text-[#17b897] flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </span>
              <div>
                <p className="font-bold text-[#132240] text-sm">{patient.name}</p>
                <p className="text-[#64748b]">
                  UHID: {patient.uhid} | {patient.gender === 'F' ? 'Female' : 'Male'} | {patient.age} Years
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#fdebf3] text-[#ec4899] flex items-center justify-center shrink-0">
                <FlaskConical className="w-4 h-4" />
              </span>
              <div>
                <p className="font-bold text-[#132240]">PHQ-9, GAD-7 &amp; Clinical Panel</p>
                <p className="text-[#64748b]">Psychiatry &amp; Counselling</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[#64748b]">Assessment Date</p>
                <p className="font-bold text-[#132240]">
                  {formatShortDate()}, {formatTime()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="inline-flex rounded-xl bg-[#eef3fb] p-1 text-xs font-bold">
              {['Previous', 'Present'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                    period === p ? 'bg-[#2584f4] text-white shadow-2xs' : 'text-[#475569]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#132240]">
            <FlaskConical className="w-4 h-4 text-[#2584f4]" />
            <span>Scale Parameters</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search parameters..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-[#dce6f4] text-xs focus:outline-none focus:border-[#2584f4]"
              />
            </div>
            {[
              { id: 'All', label: `All (${params.length})` },
              { id: 'Elevated', label: `Elevated (${elevatedCount})` },
              { id: 'Normal', label: `Normal (${normalCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#2584f4] text-white'
                    : 'bg-[#f4f8fe] text-[#475569] hover:bg-[#e8f1fc]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Parameter Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {visible.map((p) => {
            const isElevated = p.status === 'Elevated';
            return (
              <div
                key={p.name}
                className={`rounded-2xl border p-3.5 space-y-1.5 ${
                  isElevated
                    ? 'bg-[#fff3f5] border-[#ffd6df]'
                    : 'bg-[#fafcff] border-[#e6eef8]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-bold text-[#132240]">{p.name}</p>
                  <span
                    className={`text-[10.5px] font-bold shrink-0 ${
                      isElevated ? 'text-[#e11d48]' : 'text-[#17b897]'
                    }`}
                  >
                    {isElevated ? '● Elevated' : '✓ Normal'}
                  </span>
                </div>
                <p
                  className={`font-display text-2xl font-extrabold ${
                    isElevated ? 'text-[#e11d48]' : 'text-[#132240]'
                  }`}
                >
                  {p.value}
                </p>
                <p className="text-[11px] text-[#64748b]">{p.unit}</p>
                <p className="text-[11px] text-[#64748b]">{p.ref}</p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#edf2f9]">
          <span className="text-xs text-[#64748b]">Standardized psychiatric assessment scales</span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#2584f4] text-white text-xs font-bold hover:bg-[#1d75e8] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

/* 2. Prescription Modal */
export function PrescriptionDetailModal({ patient, rxList, onClose }) {
  const [period, setPeriod] = useState('Present');

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#0f172a]/35 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-4xl p-4 sm:p-6 shadow-2xl border border-[#e2ecf8] my-auto max-h-[92vh] overflow-y-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center">
              <Pill className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#132240]">
                BloomLife Hospital
              </h2>
              <p className="text-xs font-semibold text-[#2584f4]">Psychiatry Prescription</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-xl bg-[#eef3fb] p-1 text-xs font-bold">
              {['Previous', 'Present'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                    period === p ? 'bg-[#60a5fa] text-white' : 'text-[#475569]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Meta Strip */}
        <div className="rounded-2xl border border-[#e6eef8] bg-[#fafcff] p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-[#64748b]">Patient</p>
            <p className="font-bold text-[#132240] mt-0.5">{patient.name}</p>
            <p className="text-[10.5px] text-[#64748b]">UHID: {patient.uhid}</p>
          </div>
          <div>
            <p className="text-[#64748b]">Prescription Date</p>
            <p className="font-bold text-[#132240] mt-0.5">
              {period === 'Present' ? formatShortDate() : '20 Nov 2026'}
            </p>
          </div>
          <div>
            <p className="text-[#64748b]">Prescribed By</p>
            <p className="font-bold text-[#132240] mt-0.5">
              {patient.assignedTo || 'Dr. Ananya Rao'}
            </p>
          </div>
          <div>
            <p className="text-[#64748b]">Prescription ID</p>
            <p className="font-bold text-[#132240] mt-0.5">RX-PSY-0520</p>
          </div>
        </div>

        {/* Rx Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#e6eef8]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#7bb6d9] text-white text-xs font-bold">
                <th className="py-2.5 px-3">S.No</th>
                <th className="py-2.5 px-3">Medicine / Supplement</th>
                <th className="py-2.5 px-3">Dosage</th>
                <th className="py-2.5 px-3">Frequency</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3">Instructions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {rxList.map((rx, idx) => (
                <tr key={idx} className="hover:bg-[#f8fbff]">
                  <td className="py-3 px-3 font-semibold text-[#475569]">{idx + 1}</td>
                  <td className="py-3 px-3">
                    <p className="font-bold text-[#132240]">{rx.drug}</p>
                    <p className="text-[11px] text-[#64748b]">{rx.note}</p>
                  </td>
                  <td className="py-3 px-3 text-[#334155]">1 Tablet</td>
                  <td className="py-3 px-3 font-semibold text-[#132240]">1 - 0 - 0</td>
                  <td className="py-3 px-3 text-[#334155]">30 Days</td>
                  <td className="py-3 px-3 text-[#475569]">Take after food.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Advice */}
        <div className="rounded-2xl border border-[#e6eef8] bg-[#fafcff] p-4 flex items-start gap-3 text-xs">
          <FileText className="w-4 h-4 text-[#2584f4] shrink-0 mt-0.5" />
          <div className="space-y-1 text-[#475569]">
            <p className="font-bold text-[#132240]">Advice / Notes</p>
            <p>• Do not discontinue psychiatric medication abruptly without clinician review.</p>
            <p>• Avoid alcohol and maintain regular sleep schedule alongside CBT sessions.</p>
          </div>
        </div>

        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#dce6f4] text-xs font-bold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#7bb6d9] text-white text-xs font-bold hover:brightness-95 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print Prescription
          </button>
        </div>
      </div>
    </div>
  );
}

/* 3. Visit Summary Modal */
export function VisitSummaryModal({ patient, visitSummary, onClose }) {
  const history = [
    {
      title: 'CBT Session & Mood Review',
      detail: visitSummary,
      date: '21 Dec 2026',
    },
    {
      title: 'Medication & Sleep Check',
      detail: 'Escitalopram 10 mg well tolerated; sleep latency improved from 90 mins to 30 mins.',
      date: '02 Dec 2026',
    },
    {
      title: 'Initial Psychiatric Intake',
      detail: `Baseline PHQ-9 (${patient.phq9 ?? 14}/27) and GAD-7 (${patient.gad7 ?? 12}/21) completed.`,
      date: '12 Nov 2026',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#0f172a]/35 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-3xl p-4 sm:p-6 shadow-2xl border border-[#e2ecf8] my-auto max-h-[92vh] overflow-y-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#132240]">Visit Summary</h2>
              <p className="text-xs text-[#64748b]">Patient consultation overview</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl bg-[#f8fbff] border border-[#e6eef8] p-3.5 text-xs">
          <div>
            <p className="text-[#64748b]">Visit Date</p>
            <p className="font-bold text-[#132240] mt-0.5">{formatShortDate()}</p>
          </div>
          <div>
            <p className="text-[#64748b]">Visit Type</p>
            <p className="font-bold text-[#132240] mt-0.5">{patient.concern || 'CBT Review'}</p>
          </div>
          <div>
            <p className="text-[#64748b]">Attending Clinician</p>
            <p className="font-bold text-[#132240] mt-0.5">
              {patient.assignedTo || 'Dr. Ananya Rao'}
            </p>
          </div>
          <div>
            <p className="text-[#64748b]">Department</p>
            <p className="font-bold text-[#132240] mt-0.5">Psychiatry &amp; Counselling</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e6eef8] p-4 space-y-3">
          <h3 className="text-xs font-extrabold text-[#132240]">Visit Summary</h3>
          <div className="divide-y divide-[#f1f5f9]">
            {history.map((h, i) => (
              <div key={i} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0">
                    <Stethoscope className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <p className="font-bold text-[#132240]">{h.title}</p>
                    <p className="text-[#475569] mt-0.5">{h.detail}</p>
                  </div>
                </div>
                <span className="text-[11px] text-[#64748b] shrink-0">{h.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#e6eef8] bg-[#fafcff] p-4 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-[#132240] mb-1">
            <HeartPulse className="w-4 h-4 text-[#17b897]" />
            <span>Clinical Context</span>
          </div>
          <p className="text-[#475569]">
            <strong>Primary Concern:</strong> {patient.concern} • <strong>Vitals:</strong> BP{' '}
            {patient.vitals?.bp || '118/76'} mmHg, HR {patient.vitals?.pulse || '76'} bpm •{' '}
            <strong>MSE:</strong> {patient.mse || 'Calm, oriented, good insight.'} Next scheduled review on{' '}
            <strong>{patient.nextVisit || '28 Dec 2026'}</strong>.
          </p>
        </div>

        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#dce6f4] text-xs font-bold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print Summary
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#2584f4] text-white text-xs font-bold hover:bg-[#1d75e8] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* 4. Higher Alerts Modal */
export function HigherAlertsModal({ patient, alerts, setAlerts, onClose }) {
  const [filter, setFilter] = useState('All');
  const [newText, setNewText] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const normalizedAlerts = alerts.map((a, idx) => ({
    id: a.id || idx,
    title: a.title,
    detail: a.detail,
    level: a.level || (a.tone?.includes('fff2f5') ? 'Critical' : a.tone?.includes('effaf6') ? 'Info' : 'Warning'),
    acknowledged: Boolean(a.acknowledged),
  }));

  const criticalCount = normalizedAlerts.filter((a) => a.level === 'Critical').length;
  const warningCount = normalizedAlerts.filter((a) => a.level === 'Warning').length;
  const infoCount = normalizedAlerts.filter((a) => a.level === 'Info').length;
  const ackCount = normalizedAlerts.filter((a) => a.acknowledged).length;

  const visible = normalizedAlerts.filter((a) => filter === 'All' || a.level === filter);

  const handleAcknowledge = (idx) => {
    setAlerts((prev) =>
      prev.map((a, i) => (i === idx ? { ...a, acknowledged: !a.acknowledged } : a))
    );
  };

  const handleEscalate = (idx) => {
    setAlerts((prev) =>
      prev.map((a, i) =>
        i === idx
          ? {
              ...a,
              level: 'Critical',
              tone: 'bg-[#fff2f5] border-[#ffd6df] text-[#be185d]',
            }
          : a
      )
    );
  };

  const handleDismiss = (idx) => {
    setAlerts((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    setAlerts((prev) => [
      {
        title: 'New Clinical Precaution',
        detail: newText.trim(),
        level: 'Warning',
        tone: 'bg-[#fff9eb] border-[#fde8ba] text-[#b45309]',
      },
      ...prev,
    ]);
    setNewText('');
    setShowAdd(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#0f172a]/35 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-3xl p-4 sm:p-6 shadow-2xl border border-[#e2ecf8] my-auto max-h-[92vh] overflow-y-auto space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-[#fdebf3] text-[#e11d48] flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#132240]">Higher Alerts</h2>
              <p className="text-xs text-[#64748b]">
                Psychiatric red-flag warnings, precautions &amp; active clinical escalations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAdd((v) => !v)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#2584f4] text-white text-xs font-bold hover:bg-[#1d75e8] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Alert
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-[#64748b] hover:bg-[#f1f5f9] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Meta Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl bg-[#fafcff] border border-[#e6eef8] p-3.5 text-xs">
          <div>
            <p className="text-[#64748b]">Patient</p>
            <p className="font-bold text-[#132240] mt-0.5">{patient.name}</p>
          </div>
          <div>
            <p className="text-[#64748b]">Primary Concern</p>
            <p className="font-bold text-[#132240] mt-0.5 truncate">{patient.concern}</p>
          </div>
          <div>
            <p className="text-[#64748b]">Critical Flags</p>
            <p className="font-bold text-[#e11d48] mt-0.5">{criticalCount} Critical</p>
          </div>
          <div>
            <p className="text-[#64748b]">Reviewed</p>
            <p className="font-bold text-[#132240] mt-0.5">
              {ackCount} / {normalizedAlerts.length} Acknowledged
            </p>
          </div>
        </div>

        {showAdd && (
          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Describe clinical warning or safety precaution..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#dce6f4] text-xs focus:outline-none focus:border-[#2584f4]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#17b897] text-white text-xs font-bold cursor-pointer"
            >
              Save Alert
            </button>
          </form>
        )}

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'All', label: `All (${normalizedAlerts.length})` },
            { id: 'Critical', label: `Critical (${criticalCount})` },
            { id: 'Warning', label: `Warning (${warningCount})` },
            { id: 'Info', label: `Info (${infoCount})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                filter === t.id
                  ? 'bg-[#2584f4] text-white'
                  : 'bg-[#f4f8fe] text-[#475569] hover:bg-[#e8f1fc]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Alert Cards */}
        <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
          {visible.map((al, i) => {
            const isCrit = al.level === 'Critical';
            const isInfo = al.level === 'Info';
            const boxStyle = isCrit
              ? 'bg-[#fff2f5] border-[#ffd6df]'
              : isInfo
              ? 'bg-[#effaf6] border-[#d1fae5]'
              : 'bg-[#fff9eb] border-[#fde8ba]';
            const badgeStyle = isCrit
              ? 'bg-[#e11d48] text-white'
              : isInfo
              ? 'bg-[#0f766e] text-white'
              : 'bg-[#f59e0b] text-white';

            return (
              <div key={al.id} className={`rounded-2xl border p-4 space-y-3 ${boxStyle}`}>
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className={`w-5 h-5 shrink-0 mt-0.5 ${
                      isCrit ? 'text-[#e11d48]' : isInfo ? 'text-[#0f766e]' : 'text-[#d97706]'
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-[#132240]">{al.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${badgeStyle}`}>
                        {isCrit ? 'Critical Red Flag' : isInfo ? 'Clinical Precaution' : 'Warning Monitor'}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] mt-1">{al.detail}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleAcknowledge(i)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                      al.acknowledged
                        ? 'bg-[#dcfce7] border-[#bbf7d0] text-[#15803d]'
                        : 'bg-white border-[#e2e8f0] text-[#132240] hover:bg-[#f8fafc]'
                    }`}
                  >
                    {al.acknowledged ? <Check className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    {al.acknowledged ? 'Acknowledged' : 'Acknowledge'}
                  </button>
                  {!isCrit && (
                    <button
                      type="button"
                      onClick={() => handleEscalate(i)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#ffd6df] text-xs font-semibold text-[#be185d] hover:bg-[#fff1f2] cursor-pointer"
                    >
                      <ArrowUpCircle className="w-3.5 h-3.5" /> Escalate to Critical
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDismiss(i)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#e2e8f0] text-xs font-semibold text-[#475569] hover:bg-[#f8fafc] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Resolve &amp; Dismiss
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-2.5 pt-2 border-t border-[#edf2f9]">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#dce6f4] text-xs font-bold text-[#334155] hover:bg-[#f8fafc] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Print Alerts
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#2584f4] text-white text-xs font-bold hover:bg-[#1d75e8] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
