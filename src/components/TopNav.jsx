import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Calendar,
  Users,
  ClipboardCheck,
  Layers,
  MessageSquare,
  BarChart3,
  Bell,
  ChevronDown,
  AlertTriangle,
  Clock,
  CheckCircle2,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments', icon: Calendar },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'assessments', label: 'Assessments', icon: ClipboardCheck },
  { id: 'therapy-plans', label: 'Therapy Plans', icon: Layers },
  { id: 'counselling', label: 'Counselling', icon: MessageSquare },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

function BloomLifeLogo() {
  return (
    <div className="flex items-center gap-3 select-none">
      <img
        src="/bloomlife-logo.png"
        alt="BloomLife Hospital"
        className="h-9 w-auto object-contain"
      />
      <div className="hidden sm:block pl-2.5 border-l border-[#dce6f4]">
        <p className="text-[12px] font-bold text-[#132240] leading-tight">
          Psychiatry &amp; Counselling
        </p>
      </div>
    </div>
  );
}

export default function TopNav({ activeTab, onSelectTab, alerts = [], onDismissAlert, onLogout }) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenus = () => {
    setShowNotif(false);
    setShowProfile(false);
    setShowMobileMenu(false);
  };

  const renderNavButtons = (compact = false) =>
    NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelectTab(item.id)}
          className={`flex items-center gap-2 ${
            compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-[13.5px]'
          } rounded-xl font-semibold whitespace-nowrap cursor-pointer ${
            isActive
              ? 'bg-[#e8f2ff] text-[#1d75e8] shadow-xs'
              : 'text-[#334155] hover:bg-[#f4f8fe] hover:text-[#132240]'
          }`}
        >
          <Icon className={`w-4 h-4 ${isActive ? 'text-[#1d75e8]' : 'text-[#475569]'}`} />
          <span>{item.label}</span>
        </button>
      );
    });

  return (
    <>
      <header className="sticky top-0 md:relative z-30 bg-[#eef4fb]/90 backdrop-blur-md border-b border-[#e0ebf7]/70">
        {(showNotif || showProfile || showMobileMenu) && (
          <div className="fixed inset-0 z-40" onClick={closeMenus} aria-hidden="true" />
        )}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="text-left focus:outline-none cursor-pointer"
          >
            <BloomLifeLogo />
          </button>

          {/* Center Navigation Pill (visible at top when not scrolled) */}
          {!isScrolled && (
            <nav
              aria-label="Primary Department Navigation"
              className="hidden xl:flex items-center gap-1 soft-pill-bar rounded-2xl px-2 py-1.5"
            >
              {renderNavButtons(false)}
            </nav>
          )}

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 relative">
          <div className="soft-pill-bar rounded-2xl px-2.5 py-1.5 flex items-center gap-2">
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowNotif((prev) => !prev);
                  setShowProfile(false);
                  setShowMobileMenu(false);
                }}
                aria-label="Clinical Notifications"
                className="relative p-2 rounded-xl hover:bg-[#f1f6fd] transition-colors cursor-pointer"
              >
                <Bell className="w-[18px] h-[18px] text-[#334155]" />
                {alerts.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#ec4899] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                    {alerts.length}
                  </span>
                )}
              </button>

              {showNotif && (
                <div className="fixed sm:absolute right-4 sm:right-0 top-[72px] sm:top-auto sm:mt-2 w-[calc(100vw-32px)] sm:w-80 bg-white border border-[#dce6f4] shadow-xl rounded-2xl p-3.5 z-50">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-display font-bold text-sm text-[#132240]">
                      Clinical Alerts
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#fce7f3] text-[#db2777]">
                      {alerts.length} Active
                    </span>
                  </div>
                  {alerts.length === 0 ? (
                    <div className="py-4 text-center text-xs text-[#64748b] flex flex-col items-center gap-1.5">
                      <CheckCircle2 className="w-5 h-5 text-[#17b897]" />
                      <span>All clinical alerts reviewed</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {alerts.map((alert) => (
                        <div
                          key={alert.id}
                          className={`p-2.5 rounded-xl border text-xs ${
                            alert.severity === 'high'
                              ? 'bg-[#fff1f4] border-[#ffd6df]'
                              : 'bg-[#fff9eb] border-[#fde8ba]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <AlertTriangle
                                className={`w-4 h-4 mt-0.5 shrink-0 ${
                                  alert.severity === 'high' ? 'text-[#e11d48]' : 'text-[#d97706]'
                                }`}
                              />
                              <div>
                                <p className="font-bold text-[#132240]">{alert.patient}</p>
                                <p className="text-[#475569] mt-0.5">{alert.message}</p>
                                <span className="inline-flex items-center gap-1 text-[10px] text-[#64748b] mt-1">
                                  <Clock className="w-3 h-3" /> {alert.time}
                                </span>
                              </div>
                            </div>
                            {onDismissAlert && (
                              <button
                                type="button"
                                onClick={() => onDismissAlert(alert.id)}
                                className="text-[10px] font-semibold text-[#2584f4] hover:underline shrink-0 cursor-pointer"
                              >
                                Resolve
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowProfile((prev) => !prev);
                  setShowNotif(false);
                  setShowMobileMenu(false);
                }}
                className="flex items-center gap-1.5 pl-1 pr-1.5 py-0.5 rounded-xl hover:bg-[#f1f6fd] transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#11998e] text-white font-display font-bold text-xs flex items-center justify-center shadow-xs">
                  DR
                </div>
                <ChevronDown className="w-4 h-4 text-[#475569]" />
              </button>

              {showProfile && (
                <div className="fixed sm:absolute right-4 sm:right-0 top-[72px] sm:top-auto sm:mt-2 w-[calc(100vw-32px)] sm:w-72 bg-white border border-[#dce6f4] shadow-xl rounded-2xl p-4 z-50">
                  <div className="pb-3 border-b border-[#edf2f9]">
                    <p className="font-display font-bold text-sm text-[#132240]">Dr. Ananya Rao</p>
                    <p className="text-xs text-[#64748b] mt-0.5">Chief Psychiatrist • MD, DPM</p>
                  </div>
                  <div className="pt-3 space-y-2 text-xs text-[#334155]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748b] shrink-0">Department</span>
                      <span className="font-semibold text-[#132240] text-right">
                        Psychiatry &amp; Counselling
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#64748b] shrink-0">Shift</span>
                      <span className="font-semibold text-[#17b897] text-right">
                        OPD Active (09:00–17:00)
                      </span>
                    </div>
                  </div>
                  {onLogout && (
                    <button
                      type="button"
                      onClick={() => {
                        closeMenus();
                        onLogout();
                      }}
                      className="mt-3.5 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#fff2f5] text-[#e11d48] text-xs font-bold hover:bg-[#ffe4ea] transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Logout</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Mobile 3-line Hamburger Menu Button (mobile view only) */}
            <button
              type="button"
              onClick={() => {
                setShowMobileMenu((prev) => !prev);
                setShowNotif(false);
                setShowProfile(false);
              }}
              aria-label={showMobileMenu ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={showMobileMenu}
              className="md:hidden p-2 rounded-xl hover:bg-[#f1f6fd] transition-colors cursor-pointer"
            >
              {showMobileMenu ? (
                <X className="w-5 h-5 text-[#132240]" />
              ) : (
                <Menu className="w-5 h-5 text-[#132240]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile 3-line Dropdown Navigation (mobile view only) */}
      {showMobileMenu && (
        <nav
          aria-label="Mobile Department Navigation"
          className="md:hidden absolute left-4 right-4 top-[76px] z-50 bg-white border border-[#dce6f4] shadow-xl rounded-2xl p-2.5 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setShowMobileMenu(false);
                }}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#e8f2ff] text-[#1d75e8]'
                    : 'text-[#334155] hover:bg-[#f4f8fe] hover:text-[#132240]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#1d75e8]' : 'text-[#475569]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Tablet horizontal nav (at top when not scrolled, hidden on mobile) */}
      {!isScrolled && (
        <div className="hidden md:flex xl:hidden px-4 pb-2.5 items-center gap-1.5 overflow-x-auto">
          {renderNavButtons(true)}
        </div>
      )}
    </header>

      {/* Bottom Floating Navigation Pill when scrolled down (tablet & desktop only, hidden on mobile) */}
      {isScrolled && (
        <nav
          aria-label="Bottom Department Navigation"
          className="hidden md:flex fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-24px)] overflow-x-auto items-center gap-1 soft-pill-bar bg-white/95 backdrop-blur-md rounded-2xl px-2 py-1.5 shadow-xl"
        >
          {renderNavButtons(true)}
        </nav>
      )}
    </>
  );
}
