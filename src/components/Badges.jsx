import React from 'react';
import { getAvatarColor } from '../data/clinicalData';

export const ICON_TONES = {
  blue: 'bg-[#e6f1fe] text-[#2584f4]',
  pink: 'bg-[#fdebf3] text-[#ec4899]',
  mint: 'bg-[#e2f9f2] text-[#17b897]',
  lavender: 'bg-[#f1ebfe] text-[#8b5cf6]',
  teal: 'bg-[#e4f8f8] text-[#0d9488]',
  rose: 'bg-[#fce8ee] text-[#e11d48]',
  amber: 'bg-[#fef5e2] text-[#d97706]',
};

export function KpiCard({ icon: Icon, tone = 'blue', label, sublabel, value, trend }) {
  return (
    <div className="soft-card rounded-2xl px-4 py-3.5 flex items-center gap-3.5 hover:translate-y-[-1px] transition-transform">
      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${ICON_TONES[tone]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-[11.5px] font-semibold text-[#334155] leading-snug">
          {label}{' '}
          {sublabel && <span className="text-[10.5px] font-medium text-[#64748b]">{sublabel}</span>}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-display text-[22px] font-extrabold text-[#132240] leading-tight">
            {value}
          </span>
          {trend && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#dcfce7] text-[#15803d]">
              {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function PatientAvatar({ name }) {
  const letter = (name || 'P').trim().charAt(0).toUpperCase();
  return (
    <span
      className={`w-7 h-7 rounded-full inline-flex items-center justify-center text-xs font-bold shrink-0 ${getAvatarColor(
        name
      )}`}
    >
      {letter}
    </span>
  );
}

const STATUS_STYLES = {
  Completed: 'bg-[#dcfce7] text-[#15803d]',
  Consultation: 'bg-[#dcfce7] text-[#15803d]',
  Confirmed: 'bg-[#dcfce7] text-[#15803d]',
  Active: 'bg-[#dcfce7] text-[#15803d]',
  'Under Treatment': 'bg-[#dcfce7] text-[#15803d] dot-green',
  'In Progress': 'bg-[#dbeafe] text-[#1d75e8]',
  'Under Review': 'bg-[#dbeafe] text-[#1d75e8]',
  'Follow-up': 'bg-[#dbeafe] text-[#1d75e8]',
  Waiting: 'bg-[#fef3c7] text-[#b45309]',
  Assessment: 'bg-[#fef3c7] text-[#b45309]',
  Pending: 'bg-[#fef3c7] text-[#b45309]',
  Scheduled: 'bg-[#f3e8ff] text-[#7e22ce]',
  'Therapy Ongoing': 'bg-[#f3e8ff] text-[#7e22ce]',
  Discharged: 'bg-[#f1f5f9] text-[#475569]',
  High: 'bg-[#fce7f3] text-[#be185d]',
  Moderate: 'bg-[#fef3c7] text-[#b45309]',
  Low: 'bg-[#dcfce7] text-[#15803d]',
};

export function StatusPill({ status, withDot = false }) {
  const style = STATUS_STYLES[status] || 'bg-[#f1f5f9] text-[#475569]';
  const dotColor =
    status === 'Under Treatment'
      ? 'bg-[#17b897]'
      : status === 'Follow-up'
      ? 'bg-[#2584f4]'
      : status === 'Assessment'
      ? 'bg-[#f59e0b]'
      : status === 'Therapy Ongoing'
      ? 'bg-[#8b5cf6]'
      : 'bg-[#64748b]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] font-semibold whitespace-nowrap ${style}`}
    >
      {withDot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />}
      {status}
    </span>
  );
}
