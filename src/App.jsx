import React, { useState } from 'react';
import TopNav from './components/TopNav';
import DashboardView from './views/DashboardView';
import AppointmentsView from './views/AppointmentsView';
import PatientsView from './views/PatientsView';
import AssessmentsView from './views/AssessmentsView';
import TherapyPlansView from './views/TherapyPlansView';
import CounsellingView from './views/CounsellingView';
import ReportsView from './views/ReportsView';
import PatientOmrView from './views/PatientOmrView';
import {
  BookAppointmentModal,
  RegisterPatientModal,
  NewAssessmentModal,
  CreateTherapyPlanModal,
  ScheduleCounsellingModal,
  DetailModal,
} from './components/Modals';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_PATIENTS,
  INITIAL_ASSESSMENTS,
  INITIAL_THERAPY_PLANS,
  INITIAL_COUNSELLING_SESSIONS,
  CLINICAL_ALERTS,
} from './data/clinicalData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [assessments, setAssessments] = useState(INITIAL_ASSESSMENTS);
  const [therapyPlans, setTherapyPlans] = useState(INITIAL_THERAPY_PLANS);
  const [counsellingSessions, setCounsellingSessions] = useState(INITIAL_COUNSELLING_SESSIONS);
  const [alerts, setAlerts] = useState(CLINICAL_ALERTS);

  const [activeModal, setActiveModal] = useState(null);
  const [detailItem, setDetailItem] = useState(null);
  const [selectedPatientOmr, setSelectedPatientOmr] = useState(null);
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [toast, setToast] = useState(null);

  const TAB_LABELS = {
    dashboard: 'Dashboard',
    appointments: 'Appointments',
    patients: 'Patients',
    assessments: 'Assessments',
    'therapy-plans': 'Therapy Plans',
    counselling: 'Counselling',
    reports: 'Reports',
  };

  const handleOpenPatientOmr = (ref) => {
    const match = patients.find(
      (p) =>
        (ref.uhid && p.uhid === ref.uhid) ||
        (ref.patientName && p.name.toLowerCase() === ref.patientName.toLowerCase()) ||
        (ref.name && p.name.toLowerCase() === ref.name.toLowerCase())
    );
    setSelectedPatientOmr({
      ...(match || {
        uhid: ref.uhid || 'BLH-PSY-001',
        name: ref.patientName || ref.name || 'Patient',
        age: ref.age || 30,
        gender: ref.gender || 'M',
        concern: ref.concern || ref.reason || ref.diagnosis || ref.focusArea || 'Psychiatric Consultation',
        assignedTo: ref.clinician || ref.therapist || ref.counsellor || 'Dr. Ananya Rao',
        nextVisit: ref.nextVisit || ref.nextSession || 'Dec 28, 2026',
        mobile: ref.mobile || '98401 22310',
        phq9: 14,
        gad7: 12,
        notes: ref.notes || 'Active outpatient under Psychiatry & Counselling department care.',
      }),
      time: ref.time || '10:00 AM',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleDismissAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    notify('Clinical alert marked as reviewed');
  };

  const handleCycleAppointmentStatus = (id) => {
    const order = ['Scheduled', 'Waiting', 'In Progress', 'Completed'];
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = order[(order.indexOf(a.status) + 1) % order.length];
        return { ...a, status: next, dashboardStatus: next };
      })
    );
    notify('Appointment status updated');
  };

  const handleCyclePatientStatus = (uhid) => {
    const order = ['Assessment', 'Under Treatment', 'Therapy Ongoing', 'Follow-up', 'Discharged'];
    setPatients((prev) =>
      prev.map((p) => {
        if (p.uhid !== uhid) return p;
        const next = order[(order.indexOf(p.status) + 1) % order.length];
        return { ...p, status: next };
      })
    );
    notify('Patient treatment status updated');
  };

  const handleCycleAssessmentStatus = (id) => {
    const order = ['Pending', 'Under Review', 'Completed'];
    setAssessments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = order[(order.indexOf(a.status) + 1) % order.length];
        return { ...a, status: next };
      })
    );
    notify('Assessment review status updated');
  };

  const handleAdvanceTherapyProgress = (id) => {
    setTherapyPlans((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextPct = p.progress >= 100 ? 25 : Math.min(100, p.progress + 15);
        return {
          ...p,
          progress: nextPct,
          status: nextPct === 100 ? 'Completed' : 'Active',
        };
      })
    );
    notify('Therapy plan progress updated');
  };

  const handleCycleCounsellingStatus = (id) => {
    const order = ['Scheduled', 'In Progress', 'Completed'];
    setCounsellingSessions((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = order[(order.indexOf(s.status) + 1) % order.length];
        return { ...s, status: next };
      })
    );
    notify('Counselling session status updated');
  };

  const handleExportReport = () => {
    const csvRows = [
      ['Service', 'Sessions', 'Patients', 'Improvement'],
      ['Individual Counselling', '682', '640', '59%'],
      ['Group Counselling', '214', '196', '52%'],
      ['Family Counselling', '176', '164', '55%'],
      ['Behavioural Therapy', '52', '49', '61%'],
      ['Stress Management', '48', '45', '58%'],
    ];
    const csv = csvRows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'BLH-Psychiatry-Counselling-Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify('Departmental report exported as CSV');
  };

  if (isLoggedOut) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="soft-card rounded-3xl p-8 max-w-md w-full text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#e6f1fe] text-[#2584f4] flex items-center justify-center font-display font-extrabold text-xl">
            DR
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-[#132240]">
              Signed Out Safely
            </h1>
            <p className="text-sm text-[#64748b] mt-1">
              Dr. Ananya Rao • BloomLife Hospital Psychiatry &amp; Counselling
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsLoggedOut(false);
              setSelectedPatientOmr(null);
              setActiveTab('dashboard');
            }}
            className="w-full py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#17b897] to-[#20c9a6] text-white text-sm font-bold shadow-sm hover:brightness-95 transition cursor-pointer"
          >
            Sign Back In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setSelectedPatientOmr(null);
          setActiveTab(tab);
        }}
        alerts={alerts}
        onDismissAlert={handleDismissAlert}
        onLogout={() => setIsLoggedOut(true)}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24">
        {selectedPatientOmr ? (
          <PatientOmrView
            key={selectedPatientOmr.uhid || selectedPatientOmr.name}
            patient={selectedPatientOmr}
            previousTabLabel={TAB_LABELS[activeTab] || 'Back'}
            onBack={() => setSelectedPatientOmr(null)}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                appointments={appointments}
                alerts={alerts}
                onNavigate={setActiveTab}
                onOpenPatientOmr={handleOpenPatientOmr}
                onDismissAlert={handleDismissAlert}
              />
            )}
            {activeTab === 'appointments' && (
              <AppointmentsView
                appointments={appointments}
                onOpenBookModal={() => setActiveModal('book-appointment')}
                onOpenPatientOmr={handleOpenPatientOmr}
                onOpenDetail={setDetailItem}
                onCycleStatus={handleCycleAppointmentStatus}
              />
            )}
            {activeTab === 'patients' && (
              <PatientsView
                patients={patients}
                onOpenRegisterModal={() => setActiveModal('register-patient')}
                onOpenDetail={setDetailItem}
                onOpenPatientOmr={handleOpenPatientOmr}
                onCycleStatus={handleCyclePatientStatus}
              />
            )}
            {activeTab === 'assessments' && (
              <AssessmentsView
                assessments={assessments}
                onOpenNewAssessment={() => setActiveModal('new-assessment')}
                onOpenDetail={setDetailItem}
                onOpenPatientOmr={handleOpenPatientOmr}
                onCycleStatus={handleCycleAssessmentStatus}
              />
            )}
            {activeTab === 'therapy-plans' && (
              <TherapyPlansView
                plans={therapyPlans}
                onOpenCreateModal={() => setActiveModal('create-plan')}
                onOpenDetail={setDetailItem}
                onOpenPatientOmr={handleOpenPatientOmr}
                onAdvanceProgress={handleAdvanceTherapyProgress}
              />
            )}
            {activeTab === 'counselling' && (
              <CounsellingView
                sessions={counsellingSessions}
                onOpenScheduleModal={() => setActiveModal('schedule-counselling')}
                onOpenDetail={setDetailItem}
                onOpenPatientOmr={handleOpenPatientOmr}
                onCycleStatus={handleCycleCounsellingStatus}
              />
            )}
            {activeTab === 'reports' && <ReportsView onExportReport={handleExportReport} />}
          </>
        )}
      </main>

      {/* Modals */}
      {activeModal === 'book-appointment' && (
        <BookAppointmentModal
          onClose={() => setActiveModal(null)}
          onSave={(apt) => {
            setAppointments((prev) => [apt, ...prev]);
            notify(`Appointment booked for ${apt.patientName}`);
          }}
        />
      )}
      {activeModal === 'register-patient' && (
        <RegisterPatientModal
          onClose={() => setActiveModal(null)}
          onSave={(pat) => {
            setPatients((prev) => [pat, ...prev]);
            notify(`Patient ${pat.name} registered (${pat.uhid})`);
          }}
        />
      )}
      {activeModal === 'new-assessment' && (
        <NewAssessmentModal
          onClose={() => setActiveModal(null)}
          onSave={(asm) => {
            setAssessments((prev) => [asm, ...prev]);
            notify(`${asm.type} saved for ${asm.patientName}`);
          }}
        />
      )}
      {activeModal === 'create-plan' && (
        <CreateTherapyPlanModal
          onClose={() => setActiveModal(null)}
          onSave={(plan) => {
            setTherapyPlans((prev) => [plan, ...prev]);
            notify(`Therapy plan created for ${plan.patientName}`);
          }}
        />
      )}
      {activeModal === 'schedule-counselling' && (
        <ScheduleCounsellingModal
          onClose={() => setActiveModal(null)}
          onSave={(session) => {
            setCounsellingSessions((prev) => [session, ...prev]);
            notify(`Counselling scheduled for ${session.patientName}`);
          }}
        />
      )}

      <DetailModal item={detailItem} onClose={() => setDetailItem(null)} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-2xl bg-[#132240] text-white text-xs font-semibold shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
