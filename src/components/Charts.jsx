import React, { useState } from 'react';

export function DonutChart({
  segments,
  centerValue,
  centerLabel,
  size = 152,
  strokeWidth = 22,
  totalNumeric,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const totalBase =
    totalNumeric || Number(String(centerValue).replace(/,/g, '')) || 100;
  const activeSeg = hoveredIdx !== null ? segments[hoveredIdx] : null;
  const displayValue = activeSeg
    ? Math.round((activeSeg.percent / 100) * totalBase).toLocaleString()
    : centerValue;
  const displayLabel = activeSeg ? `${activeSeg.label} (${activeSeg.percent}%)` : centerLabel;

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90 overflow-visible">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#eef3fb"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg, idx) => {
          const dashLength = (seg.percent / 100) * circumference;
          const dashOffset = -((cumulativePercent / 100) * circumference);
          cumulativePercent += seg.percent;
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && !isHovered;

          return (
            <circle
              key={idx}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
              strokeDasharray={`${Math.max(dashLength - 2, 0)} ${circumference}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="butt"
              opacity={isDimmed ? 0.45 : 1}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="transition-all duration-200 cursor-pointer"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 pointer-events-none">
        <span className="font-display text-2xl font-extrabold text-[#132240] leading-none">
          {displayValue}
        </span>
        <span className="text-[10.5px] font-semibold text-[#64748b] mt-1 leading-tight line-clamp-2">
          {displayLabel}
        </span>
      </div>
    </div>
  );
}

export function AreaTrendChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const width = 340;
  const height = 165;
  const padLeft = 38;
  const padRight = 16;
  const padTop = 22;
  const padBottom = 26;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxVal = 1250;

  const points = data.map((d, i) => {
    const x = padLeft + (i / (data.length - 1)) * chartW;
    const y = padTop + chartH - (d.value / maxVal) * chartH;
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padTop + chartH} L ${points[0].x} ${padTop + chartH} Z`;
  const yTicks = [0, 250, 500, 750, 1000, 1250];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2584f4" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#2584f4" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {yTicks.map((tick) => {
        const y = padTop + chartH - (tick / maxVal) * chartH;
        return (
          <g key={tick}>
            <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#eef3fa" strokeWidth="1" />
            <text x={padLeft - 6} y={y + 3} textAnchor="end" className="fill-[#7c8ba1] text-[9px] font-medium">
              {tick.toLocaleString()}
            </text>
          </g>
        );
      })}
      <path d={areaPath} fill="url(#trendFill)" />
      <path d={linePath} fill="none" stroke="#2584f4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {points.map((p, i) => {
        const isHovered = hoveredIdx === i;
        return (
          <g
            key={p.label}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            {isHovered && (
              <line
                x1={p.x}
                y1={padTop}
                x2={p.x}
                y2={padTop + chartH}
                stroke="#93c5fd"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={isHovered ? 6 : 4}
              fill="#ffffff"
              stroke="#2584f4"
              strokeWidth={isHovered ? 2.8 : 2.2}
            />
            <text
              x={p.x}
              y={p.y - 9}
              textAnchor="middle"
              className={`text-[9px] font-bold ${
                isHovered ? 'fill-[#1d75e8]' : 'fill-[#475569]'
              }`}
            >
              {p.value.toLocaleString()}
            </text>
            <text x={p.x} y={height - 6} textAnchor="middle" className="fill-[#64748b] text-[10px] font-medium">
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function BarTrendsChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = 40;

  return (
    <div className="flex items-end gap-3 h-36 pt-4">
      <div className="flex flex-col justify-between h-full text-[10px] text-[#7c8ba1] font-medium pb-5 pr-1">
        <span>40</span>
        <span>30</span>
        <span>20</span>
        <span>10</span>
        <span>0</span>
      </div>
      <div className="flex-1 grid grid-cols-6 gap-2.5 h-full items-end">
        {data.map((item, idx) => {
          const pct = Math.min((item.value / maxVal) * 100, 100);
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex flex-col items-center h-full justify-end gap-1 cursor-pointer relative"
            >
              <span
                className={`text-[10px] font-bold transition-colors ${
                  isHovered ? 'text-[#0f766e]' : 'text-[#475569]'
                }`}
              >
                {item.value}
              </span>
              <div className="w-full flex-1 flex items-end justify-center">
                <div
                  className={`w-full max-w-[26px] rounded-t-lg bg-gradient-to-t from-[#17b897] to-[#6ee7b7] transition-all duration-200 ${
                    isHovered ? 'brightness-90 scale-x-105 shadow-sm' : ''
                  }`}
                  style={{ height: `${pct}%` }}
                  title={`${item.label}: ${item.value} counselling sessions`}
                />
              </div>
              <span className="text-[11px] font-medium text-[#64748b]">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StackedVolumeChart({ data }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const maxVal = 250;

  return (
    <div className="flex items-end gap-3 h-44 pt-4 relative">
      <div className="flex flex-col justify-between h-full text-[10px] text-[#7c8ba1] font-medium pb-6 pr-1">
        <span>250</span>
        <span>200</span>
        <span>150</span>
        <span>100</span>
        <span>50</span>
        <span>0</span>
      </div>
      <div className="flex-1 grid grid-cols-6 gap-3 h-full items-end">
        {data.map((item, idx) => {
          const total = item.counselling + item.therapy;
          const cPct = (item.counselling / maxVal) * 100;
          const tPct = (item.therapy / maxVal) * 100;
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex flex-col items-center h-full justify-end gap-1 cursor-pointer relative"
            >
              {isHovered && (
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap bg-[#132240] text-white text-[10px] font-semibold px-2.5 py-1 rounded-lg shadow-md">
                  C: {item.counselling} • T: {item.therapy}
                </div>
              )}
              <span className="text-[10px] font-bold text-[#475569]">{total}</span>
              <div className="w-full flex-1 flex flex-col justify-end items-center">
                <div
                  className={`w-full max-w-[26px] rounded-t-md bg-gradient-to-b from-[#1ad1a3] to-[#27c099] transition-all ${
                    isHovered ? 'brightness-95' : ''
                  }`}
                  style={{ height: `${tPct}%` }}
                />
                <div
                  className={`w-full max-w-[26px] rounded-b-sm bg-gradient-to-b from-[#6db3fa] to-[#87c4fc] transition-all ${
                    isHovered ? 'brightness-95' : ''
                  }`}
                  style={{ height: `${cPct}%` }}
                />
              </div>
              <span className="text-[11px] font-medium text-[#64748b]">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
