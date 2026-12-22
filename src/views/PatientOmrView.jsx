import React, { useState } from 'react';
import {
  ArrowLeft,
  User,
  Stethoscope,
  Calendar,
  BarChart2,
  FlaskConical,
  Pill,
  AlertTriangle,
  Plus,
  Send,
  MessageCircle,
  Heart,
  FileText,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Mic,
} from 'lucide-react';
import { getAvatarColor, getPatientClinicalProfile } from '../data/clinicalData';
import { formatMonthDay, formatTime } from '../utils/dateTime';
import ConsultationFormModal from '../components/ConsultationFormModal';
import {
  AssessmentsDetailModal,
  PrescriptionDetailModal,
  VisitSummaryModal,
  HigherAlertsModal,
} from '../components/OmrDetailModals';

export default function PatientOmrView({ patient: rawPatient, previousTabLabel, onBack }) {
  const patient = getPatientClinicalProfile(rawPatient);

  const [alerts, setAlerts] = useState(patient.alerts);
  const [newAlertText, setNewAlertText] = useState('');
  const [showAlertInput, setShowAlertInput] = useState(false);

  const [messages, setMessages] = useState([
    { sender: patient.assignedTo || 'Clinician', text: patient.initialMessage, time: '10:15 AM' },
  ]);
  const [msgInput, setMsgInput] = useState('');
  const [showConsultForm, setShowConsultForm] = useState(false);
  const [activeOmrModal, setActiveOmrModal] = useState(null);
  const [visitSummary, setVisitSummary] = useState(patient.notes);
  const [nextVisitLabel, setNextVisitLabel] = useState(patient.nextVisit || 'Dec 28, 2026');
  const [vitalsData, setVitalsData] = useState(patient.vitals);
  const [rxList, setRxList] = useState(patient.prescriptions);

  const handleAddAlert = (e) => {
    e.preventDefault();
    if (!newAlertText.trim()) return;
    setAlerts((prev) => [
      {
        title: 'Clinical Alert',
        detail: newAlertText.trim(),
        tone: 'bg-[#fff9eb] border-[#fde8ba] text-[#b45309]',
      },
      ...prev,
    ]);
    setNewAlertText('');
    setShowAlertInput(false);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setMessages((prev) => [
      ...prev,
      { sender: 'Dr. Ananya Rao', text: msgInput.trim(), time: formatTime() },
    ]);
    setMsgInput('');
  };

  const letter = (patient.name || 'P').trim().charAt(0).toUpperCase();
  const timelineSteps = [
    {
      date: '12 Nov 2026',
      title: 'Initial Consultation',
      sub: 'Psychiatric intake',
      status: 'Completed',
      border: 'border-[#14b8a6]',
      badge: 'bg-[#dcfce7] text-[#15803d]',
      dotBg: 'bg-[#14b8a6]',
      icon: User,
    },
    {
      date: '20 Nov 2026',
      title: 'Follow-up',
      sub: 'Progress reviewed',
      status: 'Completed',
      border: 'border-[#f43f5e]',
      badge: 'bg-[#fce7f3] text-[#be185d]',
      dotBg: 'bg-[#f43f5e]',
      icon: Heart,
    },
    {
      date: '02 Dec 2026',
      title: 'Assessment',
      sub: 'PHQ-9 & GAD-7 scales',
      status: 'Completed',
      border: 'border-[#8b5cf6]',
      badge: 'bg-[#ede9fe] text-[#6d28d9]',
      dotBg: 'bg-[#8b5cf6]',
      icon: FlaskConical,
    },
    {
      date: '10 Dec 2026',
      title: 'Report Review',
      sub: 'Scores discussed',
      status: 'Reviewed',
      border: 'border-[#f59e0b]',
      badge: 'bg-[#fef3c7] text-[#b45309]',
      dotBg: 'bg-[#f59e0b]',
      icon: FileText,
    },
    {
      date: '15 Dec 2026',
      title: 'Treatment Plan',
      sub: 'CBT + medication',
      status: 'Active',
      border: 'border-[#3b82f6]',
      badge: 'bg-[#dbeafe] text-[#1d75e8]',
      dotBg: 'bg-[#3b82f6]',
      icon: Pill,
    },
    {
      date: patient.nextVisit || '28 Dec 2026',
      title: 'Next Appointment',
      sub: 'Review visit',
      status: 'Upcoming',
      border: 'border-[#10b981]',
      badge: 'bg-[#dcfce7] text-[#15803d]',
      dotBg: 'bg-[#10b981]',
      icon: Camera,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Back Breadcrumb */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#1d75e8] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{previousTabLabel}</span>
      </button>

      {/* Patient Banner */}
      <div className="soft-card rounded-3xl px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-extrabold text-xl shrink-0 ${getAvatarColor(
            patient.name
          )}`}
        >
          {letter}
        </div>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#132240] leading-tight">
            {patient.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569] mt-1">
            <span>
              <strong className="font-semibold text-[#132240]">{patient.age} yrs</strong> – {patient.dob}
            </span>
            <span>
              UHID <strong className="font-semibold text-[#132240]">{patient.uhid}</strong>
            </span>
            <span>
              Blood group <strong className="font-semibold text-[#132240]">{patient.bloodGroup}</strong>
            </span>
            <span className="font-semibold text-[#132240]">
              +91 {patient.mobile}
            </span>
          </div>
        </div>
      </div>

      {/* Main 3-Column OMR Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-3 space-y-4">
          {/* Vitals */}
          <div className="soft-card rounded-3xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                Vitals – Today
              </h2>
              <span className="text-[11px] font-medium text-[#64748b]">{formatMonthDay()}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#f6f9fe] p-3">
                <p className="text-[10.5px] text-[#64748b]">Blood pressure</p>
                <p className="font-display font-extrabold text-base text-[#132240] mt-0.5">
                  {vitalsData.bp}
                </p>
                <p className="text-[10px] text-[#64748b]">mmHg</p>
              </div>
              <div className="rounded-2xl bg-[#f6f9fe] p-3">
                <p className="text-[10.5px] text-[#64748b]">Pulse</p>
                <p className="font-display font-extrabold text-base text-[#132240] mt-0.5">
                  {vitalsData.pulse} <span className="text-xs font-semibold text-[#475569]">bpm</span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#f6f9fe] p-3">
                <p className="text-[10.5px] text-[#64748b]">Weight</p>
                <p className="font-display font-extrabold text-base text-[#132240] mt-0.5">
                  {vitalsData.weight} <span className="text-xs font-semibold text-[#475569]">kg</span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#f6f9fe] p-3">
                <p className="text-[10.5px] text-[#64748b]">Temperature</p>
                <p className="font-display font-extrabold text-base text-[#132240] mt-0.5">
                  {vitalsData.temp} <span className="text-xs font-semibold text-[#475569]">°F</span>
                </p>
              </div>
              <div className="rounded-2xl bg-[#f6f9fe] p-3">
                <p className="text-[10.5px] text-[#64748b]">BMI</p>
                <p className="font-display font-extrabold text-base text-[#132240] mt-0.5">{vitalsData.bmi || patient.vitals.bmi}</p>
              </div>
              <div className="rounded-2xl bg-[#f6f9fe] p-3">
                <p className="text-[10.5px] text-[#64748b]">SpO2</p>
                <p className="font-display font-extrabold text-base text-[#132240] mt-0.5">
                  {vitalsData.spo2 || patient.vitals.spo2} <span className="text-xs font-semibold text-[#475569]">%</span>
                </p>
              </div>
            </div>
          </div>

          {/* Psychological Assessments (Clickable -> Assessments Modal) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveOmrModal('assessments')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setActiveOmrModal('assessments');
            }}
            className="soft-card rounded-3xl p-4 space-y-3 cursor-pointer hover:ring-2 hover:ring-[#2584f4]/25 transition-all"
          >
            <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
              Assessments
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <ClipboardCheck className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#132240]">
                    PHQ-9 Depression ({patient.phq9 ?? 14} / 27)
                  </p>
                  <p className="text-[#64748b] mt-0.5">
                    Evaluates depressive symptom severity and mood response.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FlaskConical className="w-4 h-4 text-[#ec4899] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#132240]">
                    GAD-7 Anxiety ({patient.gad7 ?? 12} / 21)
                  </p>
                  <p className="text-[#64748b] mt-0.5">
                    Monitors generalized anxiety and somatic tension levels.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Prescription (Clickable -> Prescription Modal) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveOmrModal('prescription')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setActiveOmrModal('prescription');
            }}
            className="soft-card rounded-3xl p-4 space-y-3 cursor-pointer hover:ring-2 hover:ring-[#2584f4]/25 transition-all"
          >
            <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
              Prescription
            </h2>
            <div className="space-y-3 text-xs">
              {rxList.map((rx, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Pill className="w-4 h-4 text-[#2584f4] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#132240]">{rx.drug}</p>
                    <p className="text-[#64748b] mt-0.5">{rx.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Column */}
        <div className="lg:col-span-6 space-y-4">
          {/* Today Consultation Form (Clickable anywhere + Single "Today Consultation" button with Mic) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setShowConsultForm(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setShowConsultForm(true);
            }}
            className="soft-card rounded-3xl p-5 space-y-4 cursor-pointer hover:ring-2 hover:ring-[#2584f4]/25 transition-all"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                Today Consultation Form
              </h2>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowConsultForm(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#3b82f6] text-white text-xs font-bold shadow-xs hover:bg-[#2563eb] transition cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Today Consultation</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] text-[#64748b]">Patient</p>
                  <p className="font-bold text-[#132240] truncate">{patient.name}</p>
                  <p className="text-[10px] text-[#64748b] truncate">UHID: {patient.uhid}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#e2f9f2] text-[#17b897] flex items-center justify-center shrink-0">
                  <Stethoscope className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] text-[#64748b]">Clinician</p>
                  <p className="font-bold text-[#132240] truncate">
                    {patient.assignedTo || 'Dr. Ananya Rao'}
                  </p>
                  <p className="text-[10px] text-[#64748b] truncate">Psychiatry &amp; Counselling</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#f1ebfe] text-[#8b5cf6] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] text-[#64748b]">Appointments</p>
                  <p className="font-bold text-[#132240]">{patient.time || '10:00 AM'}</p>
                  <p className="text-[10px] text-[#64748b]">Room 4 • OPD</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#fef5e2] text-[#d97706] flex items-center justify-center shrink-0">
                  <BarChart2 className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10.5px] text-[#64748b]">Consultation Type</p>
                  <p className="font-bold text-[#132240] truncate">
                    {patient.concern || 'Anxiety Review'}
                  </p>
                  <p className="text-[10px] text-[#64748b]">OPD Consultation</p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Timeline */}
          <div className="soft-card rounded-3xl p-5 space-y-4">
            <div>
              <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                Consultation Timeline
              </h2>
              <p className="text-xs text-[#64748b] mt-0.5">
                Your consultation &amp; therapy visiting history
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5">
              {timelineSteps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div
                      className={`w-full rounded-2xl bg-white border-t-[3px] border border-[#edf2f9] p-2.5 text-center shadow-2xs ${step.border}`}
                    >
                      <p className="text-[9.5px] font-semibold text-[#64748b]">{step.date}</p>
                      <p className="text-[11px] font-extrabold text-[#132240] mt-1 leading-tight">
                        {step.title}
                      </p>
                      <p className="text-[9.5px] text-[#64748b] mt-0.5">{step.sub}</p>
                      <span
                        className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold ${step.badge}`}
                      >
                        {step.status}
                      </span>
                    </div>
                    <div className="w-px h-3 bg-[#cbd5e1]" />
                    <div
                      className={`w-7 h-7 rounded-full text-white flex items-center justify-center shadow-xs ${step.dotBg}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 5-Tile Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
              <div className="rounded-2xl bg-[#f4f8fe] p-2.5 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#2584f4] shrink-0" />
                <div>
                  <p className="font-display font-extrabold text-sm text-[#132240] leading-none">{patient.visitCounts.total}</p>
                  <p className="text-[10px] text-[#64748b] mt-0.5">Total Visit</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#fff3f6] p-2.5 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-[#ec4899] shrink-0" />
                <div>
                  <p className="font-display font-extrabold text-sm text-[#132240] leading-none">{patient.visitCounts.therapy}</p>
                  <p className="text-[10px] text-[#64748b] mt-0.5">Therapy</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#f5f2ff] p-2.5 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#8b5cf6] shrink-0" />
                <div>
                  <p className="font-display font-extrabold text-sm text-[#132240] leading-none">{patient.visitCounts.assessments}</p>
                  <p className="text-[10px] text-[#64748b] mt-0.5">Assessments</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#fff8eb] p-2.5 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#f59e0b] shrink-0" />
                <div>
                  <p className="font-display font-extrabold text-sm text-[#132240] leading-none">{patient.visitCounts.reviewed}</p>
                  <p className="text-[10px] text-[#64748b] mt-0.5">Reviewed</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#eaf9f3] p-2.5 flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#14b8a6] shrink-0" />
                <p className="text-[9.5px] font-semibold text-[#065f46] leading-tight">
                  Supporting every step of recovery
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Split: Next Appointment + Messenger */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="soft-card rounded-3xl p-5 flex flex-col justify-between">
              <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                Next Appointment
              </h2>
              <div className="rounded-2xl bg-[#f6f9fe] p-5 text-center my-3">
                <p className="font-display text-xl font-extrabold text-[#132240]">
                  {nextVisitLabel}
                </p>
                <p className="text-xs text-[#64748b] mt-1">Follow-up – 10:00 AM – Room 4</p>
                <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#dcfce7] text-[#15803d] text-[11px] font-bold">
                  • CBT &amp; PHQ-9 recheck
                </span>
              </div>
            </div>

            <div className="soft-card rounded-3xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                  Messenger
                </h2>
                <MessageCircle className="w-4 h-4 text-[#64748b]" />
              </div>

              <div className="rounded-2xl bg-[#f6f9fe] p-3 flex-1 min-h-[110px] max-h-[140px] overflow-y-auto space-y-2 mb-2.5">
                {messages.map((m, idx) => (
                  <div key={idx} className="bg-white rounded-xl px-3 py-2 text-xs shadow-2xs">
                    <div className="flex justify-between text-[10px] text-[#64748b] mb-0.5">
                      <span className="font-bold text-[#1d75e8]">{m.sender}</span>
                      <span>{m.time}</span>
                    </div>
                    <p className="text-[#132240]">{m.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <input
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder="Write clinical note or message..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#f1f5f9] text-xs text-[#132240] focus:outline-none focus:ring-2 focus:ring-[#2584f4]/30"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-[#2584f4] text-white hover:bg-[#1d75e8] cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column (stretched to match full height with rich clinical content) */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* Higher Alerts (Clickable -> Higher Alerts Modal) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveOmrModal('alerts')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setActiveOmrModal('alerts');
            }}
            className="soft-card rounded-3xl p-4 space-y-3 cursor-pointer hover:ring-2 hover:ring-[#2584f4]/25 transition-all"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                Higher Alerts
              </h2>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAlertInput((v) => !v);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#3b82f6] text-white text-[11px] font-bold hover:bg-[#2563eb] cursor-pointer"
              >
                <Plus className="w-3 h-3" /> Add Alert
              </button>
            </div>

            {showAlertInput && (
              <form onSubmit={handleAddAlert} onClick={(e) => e.stopPropagation()} className="flex gap-1.5">
                <input
                  value={newAlertText}
                  onChange={(e) => setNewAlertText(e.target.value)}
                  placeholder="Enter clinical alert..."
                  className="flex-1 px-2.5 py-1.5 rounded-xl border border-[#dce6f4] text-xs focus:outline-none focus:border-[#2584f4]"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 rounded-xl bg-[#17b897] text-white text-xs font-bold cursor-pointer"
                >
                  Save
                </button>
              </form>
            )}

            <div className="space-y-2">
              {alerts.map((al, i) => (
                <div key={i} className={`rounded-2xl border p-3 text-xs ${al.tone}`}>
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>{al.title}</span>
                  </div>
                  <p className="text-[#475569] mt-1 leading-relaxed">{al.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visit Summary (Clickable -> Visit Summary Modal) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveOmrModal('visit-summary')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setActiveOmrModal('visit-summary');
            }}
            className="soft-card rounded-3xl p-4 space-y-3 cursor-pointer hover:ring-2 hover:ring-[#2584f4]/25 transition-all"
          >
            <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
              Visit Summary
            </h2>
            <p className="text-xs text-[#475569] leading-relaxed">
              {visitSummary}
            </p>
            <div className="space-y-2 pt-2 border-t border-[#edf2f9] text-xs">
              <div className="rounded-xl bg-[#f6f9fe] px-3 py-2">
                <span className="font-bold text-[#132240]">Mental Status (MSE): </span>
                <span className="text-[#475569]">{patient.mse}</span>
              </div>
              <div className="rounded-xl bg-[#f6f9fe] px-3 py-2">
                <span className="font-bold text-[#132240]">Session Focus: </span>
                <span className="text-[#475569]">{patient.sessionFocus}</span>
              </div>
            </div>
          </div>

          {/* Therapy & Counselling Notes */}
          <div className="soft-card rounded-3xl p-4 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <h2 className="text-[11px] font-extrabold tracking-wider text-[#475569] uppercase">
                Therapy &amp; Counselling
              </h2>
              <div className="text-xs space-y-3">
                <div>
                  <p className="font-bold text-[#132240]">Clinical Impression</p>
                  <p className="text-[#64748b] mt-0.5 leading-relaxed">{patient.impression}</p>
                </div>
                <div>
                  <p className="font-bold text-[#132240]">Counselling Plan</p>
                  <p className="text-[#64748b] mt-0.5">
                    Weekly 50-min session with {patient.assignedTo || 'Dr. Ananya Rao'}.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-[#132240]">Recommended Homework</p>
                  <p className="text-[#64748b] mt-0.5 leading-relaxed">{patient.homework}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#f3f8fe] p-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-[#132240]">
                <span>{patient.planProgress.label}</span>
                <span className="text-[#17b897]">
                  {patient.planProgress.pct}% ({patient.planProgress.done}/{patient.planProgress.total})
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#e2ecf8] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#17b897]"
                  style={{ width: `${patient.planProgress.pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {showConsultForm && (
        <ConsultationFormModal
          patient={patient}
          onClose={() => setShowConsultForm(false)}
          onSaveToRecord={(data) => {
            setVitalsData(data.vitals);
            if (data.diagnosis) setVisitSummary(data.diagnosis);
            if (data.nextVisit) setNextVisitLabel(data.nextVisit);
            if (data.medications.length > 0) {
              setRxList(
                data.medications.map((m) => ({
                  drug: `${m.drug} ${m.dose}`.trim(),
                  note: `${m.frequency} • ${m.duration}`,
                }))
              );
            }
          }}
        />
      )}
      {activeOmrModal === 'assessments' && (
        <AssessmentsDetailModal patient={patient} onClose={() => setActiveOmrModal(null)} />
      )}
      {activeOmrModal === 'prescription' && (
        <PrescriptionDetailModal
          patient={patient}
          rxList={rxList}
          onClose={() => setActiveOmrModal(null)}
        />
      )}
      {activeOmrModal === 'visit-summary' && (
        <VisitSummaryModal
          patient={patient}
          visitSummary={visitSummary}
          onClose={() => setActiveOmrModal(null)}
        />
      )}
      {activeOmrModal === 'alerts' && (
        <HigherAlertsModal
          patient={patient}
          alerts={alerts}
          setAlerts={setAlerts}
          onClose={() => setActiveOmrModal(null)}
        />
      )}
    </div>
  );
}
