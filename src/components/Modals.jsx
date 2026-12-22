import React, { useState } from 'react';
import { X, Calendar, UserPlus, ClipboardCheck, Layers, MessageSquare } from 'lucide-react';
import { CLINICIANS } from '../data/clinicalData';

export function ModalShell({ title, subtitle, icon: Icon, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#0f172a]/30 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="soft-card bg-white rounded-3xl w-full max-w-lg p-5 sm:p-6 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#edf2f9]">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-10 h-10 rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
            )}
            <div>
              <h3 className="font-display font-bold text-lg text-[#132240]">{title}</h3>
              {subtitle && <p className="text-xs text-[#64748b]">{subtitle}</p>}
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
        <div className="pt-4">{children}</div>
      </div>
    </div>
  );
}

export function BookAppointmentModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    patientName: '',
    age: '28',
    gender: 'M',
    time: '12:30 PM',
    type: 'Consultation',
    reason: 'Anxiety & Sleep Issues',
    clinician: CLINICIANS[0],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName.trim()) return;
    onSave({
      id: `APT-${Math.floor(110 + Math.random() * 890)}`,
      uhid: `BLH-PSY-0${Math.floor(11 + Math.random() * 80)}`,
      patientName: form.patientName.trim(),
      age: Number(form.age) || 30,
      gender: form.gender,
      time: form.time,
      type: form.type,
      visitType: form.type === 'Consultation' ? 'Initial Consultation' : form.type,
      reason: form.reason,
      clinician: form.clinician,
      status: 'Scheduled',
      dashboardStatus: 'Scheduled',
      date: 'Dec 21, 2026',
    });
    onClose();
  };

  return (
    <ModalShell
      title="Book Department Appointment"
      subtitle="Schedule a consultation, therapy or counselling session"
      icon={Calendar}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">Patient Name</label>
          <input
            required
            value={form.patientName}
            onChange={(e) => setForm({ ...form, patientName: e.target.value })}
            placeholder="e.g., Kavya Nair"
            className="w-full px-3.5 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Age</label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option value="M">Male</option>
              <option value="F">Female</option>
              <option value="O">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Time Slot</label>
            <input
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Appointment Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option value="Consultation">Consultation</option>
              <option value="Therapy">Therapy Session</option>
              <option value="Counselling">Counselling</option>
              <option value="Follow-up">Follow-up</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Consultant / Counsellor</label>
            <select
              value={form.clinician}
              onChange={(e) => setForm({ ...form, clinician: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              {CLINICIANS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">Reason / Clinical Concern</label>
          <input
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
          />
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#17b897] text-white hover:bg-[#14a386] shadow-xs cursor-pointer"
          >
            Confirm Booking
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function RegisterPatientModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: '',
    age: '29',
    gender: 'F',
    concern: 'Anxiety Disorder',
    assignedTo: 'Dr. Ananya Rao',
    mobile: '98409 11220',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({
      uhid: `BLH-PSY-0${Math.floor(11 + Math.random() * 88)}`,
      name: form.name.trim(),
      age: Number(form.age) || 30,
      gender: form.gender,
      concern: form.concern,
      status: 'Assessment',
      category: 'New',
      nextVisit: 'Dec 26, 2026',
      assignedTo: form.assignedTo,
      mobile: form.mobile,
      phq9: 0,
      gad7: 0,
      notes: 'Newly registered for initial psychiatric evaluation.',
    });
    onClose();
  };

  return (
    <ModalShell
      title="Register New Patient"
      subtitle="Create a Psychiatry & Counselling department record"
      icon={UserPlus}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">Full Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Sneha Menon"
            className="w-full px-3.5 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Age</label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Mobile</label>
            <input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Primary Concern</label>
            <select
              value={form.concern}
              onChange={(e) => setForm({ ...form, concern: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option>Anxiety Disorder</option>
              <option>Depressive Symptoms</option>
              <option>Stress &amp; Anger Management</option>
              <option>Sleep Disorder</option>
              <option>Relationship Concerns</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Assigned Clinician</label>
            <select
              value={form.assignedTo}
              onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option>Dr. Ananya Rao</option>
              <option>Ms. Kavitha</option>
              <option>Ms. Divya</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#2584f4] text-white hover:bg-[#1d75e8] shadow-xs cursor-pointer"
          >
            Register Patient
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function NewAssessmentModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    patientName: 'Arun Kumar',
    uhid: 'BLH-PSY-001',
    type: 'PHQ-9 (Depression)',
    numericScore: 15,
  });

  const maxMap = {
    'PHQ-9 (Depression)': 27,
    'GAD-7 (Anxiety)': 21,
    'PSS (Stress)': 40,
    'ASRS (ADHD)': 24,
    'AUDIT (Substance Use)': 40,
    'Mood Disorder Scale': 13,
  };
  const maxScore = maxMap[form.type] || 27;
  const ratio = form.numericScore / maxScore;
  const computedRisk = ratio >= 0.65 ? 'High' : ratio >= 0.35 ? 'Moderate' : 'Low';

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: `ASM-${Math.floor(10 + Math.random() * 89)}`,
      uhid: form.uhid,
      patientName: form.patientName,
      type: form.type,
      score: `${form.numericScore} / ${maxScore}`,
      numericScore: Number(form.numericScore),
      maxScore,
      riskLevel: computedRisk,
      date: 'Dec 21, 2026',
      status: computedRisk === 'High' ? 'Under Review' : 'Completed',
    });
    onClose();
  };

  return (
    <ModalShell
      title="New Psychological Assessment"
      subtitle="Score standardized clinical scales with automatic risk stratification"
      icon={ClipboardCheck}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Patient Name</label>
            <input
              required
              value={form.patientName}
              onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">UHID</label>
            <input
              required
              value={form.uhid}
              onChange={(e) => setForm({ ...form, uhid: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">Assessment Scale</label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
          >
            {Object.keys(maxMap).map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </div>
        <div>
          <div className="flex justify-between text-xs font-semibold text-[#475569] mb-1">
            <span>Score ({form.numericScore} / {maxScore})</span>
            <span
              className={
                computedRisk === 'High'
                  ? 'text-[#be185d]'
                  : computedRisk === 'Moderate'
                  ? 'text-[#b45309]'
                  : 'text-[#15803d]'
              }
            >
              Auto Risk: {computedRisk}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max={maxScore}
            value={form.numericScore}
            onChange={(e) => setForm({ ...form, numericScore: Number(e.target.value) })}
            className="w-full accent-[#2584f4]"
          />
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#2584f4] text-white hover:bg-[#1d75e8] shadow-xs cursor-pointer"
          >
            Save Assessment
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function CreateTherapyPlanModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    patientName: '',
    uhid: 'BLH-PSY-012',
    diagnosis: 'Anxiety Disorder',
    modality: 'CBT (Cognitive Behavioural)',
    duration: '8 Weeks',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName.trim()) return;
    onSave({
      id: `THP-${Math.floor(10 + Math.random() * 89)}`,
      uhid: form.uhid,
      patientName: form.patientName.trim(),
      diagnosis: form.diagnosis,
      modality: form.modality,
      shortType: form.modality.split(' ')[0],
      duration: form.duration,
      progress: 15,
      nextSession: 'Dec 26, 2026',
      status: 'Active',
    });
    onClose();
  };

  return (
    <ModalShell
      title="Create Personalized Therapy Plan"
      subtitle="Assign structured modality, duration and session milestones"
      icon={Layers}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Patient Name</label>
            <input
              required
              value={form.patientName}
              onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              placeholder="e.g., Karthik P"
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">UHID</label>
            <input
              value={form.uhid}
              onChange={(e) => setForm({ ...form, uhid: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#475569] mb-1">Therapy Modality</label>
          <select
            value={form.modality}
            onChange={(e) => setForm({ ...form, modality: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
          >
            <option>CBT (Cognitive Behavioural)</option>
            <option>DBT (Dialectical Behaviour)</option>
            <option>Family Counselling</option>
            <option>Behaviour Therapy</option>
            <option>Stress Management</option>
            <option>Mindfulness Therapy</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Diagnosis / Concern</label>
            <input
              value={form.diagnosis}
              onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Plan Duration</label>
            <select
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option>6 Weeks</option>
              <option>8 Weeks</option>
              <option>10 Weeks</option>
              <option>12 Weeks</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#17b897] text-white hover:bg-[#14a386] shadow-xs cursor-pointer"
          >
            Create Plan
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function ScheduleCounsellingModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    patientName: '',
    age: '30',
    gender: 'F',
    time: '04:00 PM',
    fullType: 'Individual Counselling',
    focusArea: 'Stress & Coping Skills',
    counsellor: 'Ms. Kavitha',
    mode: 'In-Person',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName.trim()) return;
    onSave({
      id: `CNS-${Math.floor(10 + Math.random() * 89)}`,
      time: form.time,
      patientName: form.patientName.trim(),
      age: Number(form.age) || 30,
      gender: form.gender,
      type: form.fullType.split(' ')[0],
      fullType: form.fullType,
      focusArea: form.focusArea,
      counsellor: form.counsellor,
      mode: form.mode,
      status: 'Scheduled',
      bucket: "Today's Sessions",
    });
    onClose();
  };

  return (
    <ModalShell
      title="Schedule Counselling Session"
      subtitle="Book individual, group, family or crisis counselling"
      icon={MessageSquare}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-[#475569] mb-1">Patient Name</label>
            <input
              required
              value={form.patientName}
              onChange={(e) => setForm({ ...form, patientName: e.target.value })}
              placeholder="e.g., Divya S"
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Time</label>
            <input
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Counselling Type</label>
            <select
              value={form.fullType}
              onChange={(e) => setForm({ ...form, fullType: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option>Individual Counselling</option>
              <option>Group Counselling</option>
              <option>Family Counselling</option>
              <option>Behavioural Counselling</option>
              <option>Stress Management</option>
              <option>Crisis &amp; Support</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Session Mode</label>
            <select
              value={form.mode}
              onChange={(e) => setForm({ ...form, mode: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option>In-Person</option>
              <option>Teleconsult</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Focus Area</label>
            <input
              value={form.focusArea}
              onChange={(e) => setForm({ ...form, focusArea: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#475569] mb-1">Counsellor</label>
            <select
              value={form.counsellor}
              onChange={(e) => setForm({ ...form, counsellor: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#dce6f4] focus:outline-none focus:border-[#2584f4]"
            >
              <option>Ms. Kavitha</option>
              <option>Ms. Divya</option>
              <option>Dr. Ananya Rao</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#475569] hover:bg-[#f1f5f9] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#2584f4] text-white hover:bg-[#1d75e8] shadow-xs cursor-pointer"
          >
            Schedule Session
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

export function DetailModal({ item, onClose }) {
  if (!item) return null;
  return (
    <ModalShell
      title={item.title || 'Clinical Record Details'}
      subtitle={item.subtitle}
      onClose={onClose}
    >
      <div className="space-y-2.5 text-sm">
        {Object.entries(item.fields || {}).map(([k, v]) => (
          <div key={k} className="flex justify-between py-2 border-b border-[#f1f5f9] last:border-0">
            <span className="text-xs font-semibold text-[#64748b]">{k}</span>
            <span className="text-xs font-semibold text-[#132240] text-right max-w-[60%]">{v}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#e8f2ff] text-[#1d75e8] hover:bg-[#dbeafe] cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}
