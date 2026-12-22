import React, { useState } from 'react';
import { X, Plus, Mic, Check } from 'lucide-react';
import { formatShortDate, formatTime } from '../utils/dateTime';

export default function ConsultationFormModal({ patient, onClose, onSaveToRecord }) {
  const [vitals, setVitals] = useState({
    bp: patient.vitals?.bp || '118/76',
    weight: patient.vitals?.weight || '68.0',
    pulse: patient.vitals?.pulse || '76',
    temp: patient.vitals?.temp || '98.4',
  });

  const [diagnosis, setDiagnosis] = useState(
    patient.impression || patient.notes || 'Generalized Anxiety Disorder with mild depressive symptoms.'
  );

  const [medications, setMedications] = useState(
    (patient.prescriptions || []).map((p) => ({
      drug: p.drug,
      dose: '1 tab',
      frequency: 'OD',
      duration: 'Continue',
    }))
  );

  const [moveToReferral, setMoveToReferral] = useState(false);
  const [advice, setAdvice] = useState(
    patient.homework || 'Maintain daily mood & sleep log, 15-min mindfulness breathing.'
  );
  const [nextVisit, setNextVisit] = useState(patient.nextVisit || '28 Dec 2026 • Follow-up');

  const [assessmentsList, setAssessmentsList] = useState([
    { label: 'PHQ-9 (Depression)', checked: true },
    { label: 'GAD-7 (Anxiety)', checked: true },
    { label: 'PSS (Stress Scale)', checked: false },
  ]);

  const [therapyList, setTherapyList] = useState([
    { label: 'CBT Session', checked: true },
    { label: 'Family Counselling', checked: false },
    { label: 'Mindfulness Therapy', checked: false },
  ]);

  const [screeningList, setScreeningList] = useState([
    { label: 'Thyroid Profile (TSH)', checked: true },
    { label: 'Vitamin B12 / D3', checked: true },
    { label: 'CBC / Metabolic', checked: false },
  ]);

  const [isListening, setIsListening] = useState(false);

  const handleAddMedication = () => {
    setMedications((prev) => [
      ...prev,
      { drug: '', dose: '', frequency: 'OD', duration: '14 days' },
    ]);
  };

  const handleMedChange = (idx, field, value) => {
    setMedications((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m)));
  };

  const toggleItem = (setter, idx) => {
    setter((prev) => prev.map((item, i) => (i === idx ? { ...item, checked: !item.checked } : item)));
  };

  const handleAddAssessmentItem = () => {
    const name = window.prompt('Enter assessment scale name (e.g., ASRS ADHD):');
    if (name && name.trim()) {
      setAssessmentsList((prev) => [...prev, { label: name.trim(), checked: true }]);
    }
  };

  const handleAddTherapyItem = () => {
    const name = window.prompt('Enter therapy / counselling type (e.g., DBT Session):');
    if (name && name.trim()) {
      setTherapyList((prev) => [...prev, { label: name.trim(), checked: true }]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveToRecord({
      vitals,
      diagnosis,
      medications: medications.filter((m) => m.drug.trim()),
      advice,
      nextVisit,
      moveToReferral,
      selectedAssessments: assessmentsList.filter((a) => a.checked).map((a) => a.label),
      selectedTherapies: therapyList.filter((t) => t.checked).map((t) => t.label),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-[#0f172a]/35 backdrop-blur-xs p-3 sm:p-5 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl w-full max-w-5xl p-4 sm:p-7 shadow-2xl border border-[#e2ecf8] my-auto max-h-[92vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-5">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#132240]">
              Today&apos;s consultation form
            </h2>
            <button
              type="button"
              onClick={() => setIsListening((v) => !v)}
              title="Voice dictation"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                isListening
                  ? 'bg-[#fce7f3] text-[#db2777] animate-pulse'
                  : 'bg-[#f1f6fd] text-[#2584f4] hover:bg-[#e3effd]'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{isListening ? 'Listening...' : 'Voice Note'}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-mono text-[#64748b]">
              {formatShortDate()} • {formatTime()} • {patient.uhid} • Visit #6
            </span>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full border-2 border-[#132240] text-[#132240] flex items-center justify-center hover:bg-[#f1f5f9] cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-8 space-y-5">
            {/* Vitals Recorded Today */}
            <div>
              <label className="block text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2">
                Vitals Recorded Today
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <input
                  value={vitals.bp}
                  onChange={(e) => setVitals({ ...vitals, bp: e.target.value })}
                  placeholder="BP (e.g. 118/76)"
                  className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                />
                <input
                  value={vitals.weight}
                  onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                  placeholder="Weight (kg)"
                  className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                />
                <input
                  value={vitals.pulse}
                  onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })}
                  placeholder="Pulse (bpm)"
                  className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                />
                <input
                  value={vitals.temp}
                  onChange={(e) => setVitals({ ...vitals, temp: e.target.value })}
                  placeholder="Temp (°F)"
                  className="px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                />
              </div>
            </div>

            {/* Assessment / Diagnosis */}
            <div>
              <label className="block text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2">
                Assessment / Diagnosis
              </label>
              <textarea
                rows={2}
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Generalized Anxiety Disorder, mood stabilizing, no acute risk..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
              />
            </div>

            {/* Medications Prescribed Today */}
            <div>
              <label className="block text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2">
                Medications Prescribed Today
              </label>
              <div className="hidden sm:grid grid-cols-12 gap-2.5 text-[10px] font-bold tracking-wider text-[#64748b] uppercase mb-1.5 px-1">
                <span className="col-span-4">Drug</span>
                <span className="col-span-3">Dose</span>
                <span className="col-span-2">Frequency</span>
                <span className="col-span-3">Duration</span>
              </div>
              <div className="space-y-2.5">
                {medications.map((med, idx) => (
                  <div key={idx} className="grid grid-cols-2 sm:grid-cols-12 gap-2">
                    <input
                      value={med.drug}
                      onChange={(e) => handleMedChange(idx, 'drug', e.target.value)}
                      placeholder="Medication"
                      className="col-span-2 sm:col-span-4 px-3 py-2 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                    />
                    <input
                      value={med.dose}
                      onChange={(e) => handleMedChange(idx, 'dose', e.target.value)}
                      placeholder="Dose"
                      className="col-span-1 sm:col-span-3 px-3 py-2 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                    />
                    <input
                      value={med.frequency}
                      onChange={(e) => handleMedChange(idx, 'frequency', e.target.value)}
                      placeholder="Freq"
                      className="col-span-1 sm:col-span-2 px-3 py-2 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                    />
                    <input
                      value={med.duration}
                      onChange={(e) => handleMedChange(idx, 'duration', e.target.value)}
                      placeholder="Duration"
                      className="col-span-2 sm:col-span-3 px-3 py-2 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-3">
                <button
                  type="button"
                  onClick={handleAddMedication}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#e6f7f3] text-[#0f766e] text-xs font-bold hover:bg-[#d2f1ea] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add medication
                </button>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#132240] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={moveToReferral}
                    onChange={(e) => setMoveToReferral(e.target.checked)}
                    className="rounded border-[#cbd5e1] text-[#0f766e]"
                  />
                  <span>Move to Referral</span>
                </label>
              </div>
            </div>

            {/* Advice / Notes */}
            <div>
              <label className="block text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2">
                Advice / Notes
              </label>
              <textarea
                rows={2}
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                placeholder="Sleep hygiene, CBT exercises, safety plan, follow-up instructions..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
              />
            </div>

            {/* Next Visit */}
            <div>
              <label className="block text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2">
                Next Visit
              </label>
              <input
                value={nextVisit}
                onChange={(e) => setNextVisit(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#e2e8f0] text-sm text-[#132240] focus:outline-none focus:border-[#14b8a6]"
              />
            </div>
          </div>

          {/* Right Sidebar Checklist */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl bg-[#f4f9f7] border border-[#e3efea] p-4 space-y-5">
              {/* Assessments */}
              <div>
                <h3 className="text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2.5">
                  Assessments
                </h3>
                <div className="space-y-2">
                  {assessmentsList.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleItem(setAssessmentsList, idx)}
                      className="w-full flex items-center gap-2.5 py-1.5 border-b border-dashed border-[#dce7e2] text-left text-xs font-semibold text-[#132240] cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center border ${
                          item.checked
                            ? 'bg-[#0f766e] border-[#0f766e] text-white'
                            : 'bg-white border-[#cbd5e1]'
                        }`}
                      >
                        {item.checked && <Check className="w-3 h-3" />}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleAddAssessmentItem}
                  className="mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#e2f3ed] text-[#0f766e] text-xs font-bold hover:bg-[#d1ebe2] cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add scale
                </button>
              </div>

              {/* Therapy / Counselling */}
              <div>
                <h3 className="text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2.5">
                  Therapy / Counselling
                </h3>
                <div className="space-y-2">
                  {therapyList.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleItem(setTherapyList, idx)}
                      className="w-full flex items-center gap-2.5 py-1.5 border-b border-dashed border-[#dce7e2] text-left text-xs font-semibold text-[#132240] cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center border ${
                          item.checked
                            ? 'bg-[#0f766e] border-[#0f766e] text-white'
                            : 'bg-white border-[#cbd5e1]'
                        }`}
                      >
                        {item.checked && <Check className="w-3 h-3" />}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleAddTherapyItem}
                  className="mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#e2f3ed] text-[#0f766e] text-xs font-bold hover:bg-[#d1ebe2] cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Therapy
                </button>
              </div>

              {/* Lab / Screening */}
              <div>
                <h3 className="text-[11px] font-extrabold tracking-wider text-[#64748b] uppercase mb-2.5">
                  Lab / Screening
                </h3>
                <div className="space-y-2">
                  {screeningList.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleItem(setScreeningList, idx)}
                      className="w-full flex items-center gap-2.5 py-1.5 border-b border-dashed border-[#dce7e2] text-left text-xs font-semibold text-[#132240] cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center border ${
                          item.checked
                            ? 'bg-[#0f766e] border-[#0f766e] text-white'
                            : 'bg-white border-[#cbd5e1]'
                        }`}
                      >
                        {item.checked && <Check className="w-3 h-3" />}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#0f766e] text-white text-sm font-bold hover:bg-[#0d655e] shadow-sm cursor-pointer"
              >
                Save to record
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="py-2.5 px-4 rounded-xl bg-white border border-[#dce6f4] text-[#132240] text-sm font-bold hover:bg-[#f8fafc] cursor-pointer"
              >
                Print Rx
              </button>
            </div>
            <p className="text-[11px] text-[#64748b] leading-snug">
              Saving updates this patient&apos;s OMR record and clinical visit summary.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
