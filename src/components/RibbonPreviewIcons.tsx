import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  SkipForward,
} from 'lucide-react';
import { buildShapeSvgInner } from '../core/shapeGeometry';
import { ChartKind, ShapeKind } from '../core/types';
import { SmartArtKind } from '../core/layouts';

export const MiniShapeIcon: React.FC<{ kind: ShapeKind; color?: string }> = ({
  kind,
  color = '#0B57D0',
}) => {
  const isLine = kind === 'line';
  const inner = buildShapeSvgInner({
    id: 'preview',
    type: 'shape',
    shapeKind: kind,
    x: 0,
    y: 0,
    width: 24,
    height: 18,
    rotation: 0,
    opacity: 1,
    zIndex: 1,
    fill: isLine ? 'transparent' : `${color}22`,
    stroke: color,
    strokeWidth: isLine ? 2.2 : 1.5,
    cornerRadius: kind === 'rounded' ? 4 : 0,
  });

  return (
    <svg
      width="22"
      height="16"
      viewBox="-2 -2 28 22"
      className="shrink-0 overflow-visible"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
};

export const MiniSmartArtIcon: React.FC<{ kind: SmartArtKind }> = ({ kind }) => {
  if (kind === 'process_flow') {
    return (
      <svg width="28" height="20" viewBox="0 0 28 20" className="shrink-0" aria-hidden="true">
        <polygon points="1,4 9,4 12,10 9,16 1,16 3,10" fill="#059669" opacity="0.9" />
        <polygon points="10,4 18,4 21,10 18,16 10,16 13,10" fill="#0284C7" opacity="0.9" />
        <polygon points="19,4 25,4 28,10 25,16 19,16 22,10" fill="#4F46E5" opacity="0.9" />
      </svg>
    );
  }
  if (kind === 'hierarchy') {
    return (
      <svg width="28" height="20" viewBox="0 0 28 20" className="shrink-0" aria-hidden="true">
        <rect x="9" y="1" width="10" height="5" rx="1.5" fill="#0B57D0" />
        <path d="M14 6V10M5 10H23M5 10V13M14 10V13M23 10V13" stroke="#64748B" strokeWidth="1.2" fill="none" />
        <rect x="1.5" y="13" width="7" height="5" rx="1.5" fill="#059669" />
        <rect x="10.5" y="13" width="7" height="5" rx="1.5" fill="#059669" />
        <rect x="19.5" y="13" width="7" height="5" rx="1.5" fill="#059669" />
      </svg>
    );
  }
  if (kind === 'matrix_2x2') {
    return (
      <svg width="28" height="20" viewBox="0 0 28 20" className="shrink-0" aria-hidden="true">
        <rect x="2" y="1.5" width="11" height="7.5" rx="1.5" fill="#059669" opacity="0.88" />
        <rect x="15" y="1.5" width="11" height="7.5" rx="1.5" fill="#DC2626" opacity="0.8" />
        <rect x="2" y="11" width="11" height="7.5" rx="1.5" fill="#2563EB" opacity="0.88" />
        <rect x="15" y="11" width="11" height="7.5" rx="1.5" fill="#D97706" opacity="0.88" />
      </svg>
    );
  }
  // kpi_trio
  return (
    <svg width="28" height="20" viewBox="0 0 28 20" className="shrink-0" aria-hidden="true">
      <rect x="1" y="3" width="7.5" height="14" rx="1.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
      <rect x="10.2" y="3" width="7.5" height="14" rx="1.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
      <rect x="19.5" y="3" width="7.5" height="14" rx="1.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
      <rect x="2.5" y="6" width="4.5" height="2.2" rx="0.6" fill="#0B57D0" />
      <rect x="11.7" y="6" width="4.5" height="2.2" rx="0.6" fill="#059669" />
      <rect x="21" y="6" width="4.5" height="2.2" rx="0.6" fill="#7C3AED" />
      <rect x="2.5" y="10.5" width="4.5" height="1.2" rx="0.5" fill="#64748B" />
      <rect x="11.7" y="10.5" width="4.5" height="1.2" rx="0.5" fill="#64748B" />
      <rect x="21" y="10.5" width="4.5" height="1.2" rx="0.5" fill="#64748B" />
    </svg>
  );
};

export const MiniChartIcon: React.FC<{ kind: ChartKind }> = ({ kind }) => {
  switch (kind) {
    case 'bar':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <rect x="2" y="8" width="3.5" height="6" rx="0.8" fill="#4F46E5" />
          <rect x="7.5" y="3" width="3.5" height="11" rx="0.8" fill="#0B57D0" />
          <rect x="13" y="5.5" width="3.5" height="8.5" rx="0.8" fill="#0EA5E9" />
          <line x1="1" y1="14.5" x2="19" y2="14.5" stroke="#94A3B8" strokeWidth="1" />
        </svg>
      );
    case 'line':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <polyline points="2,12 6.5,8 11,10 17.5,3" fill="none" stroke="#0B57D0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="2" cy="12" r="1.4" fill="#0B57D0" />
          <circle cx="6.5" cy="8" r="1.4" fill="#0B57D0" />
          <circle cx="11" cy="10" r="1.4" fill="#0B57D0" />
          <circle cx="17.5" cy="3" r="1.4" fill="#0B57D0" />
        </svg>
      );
    case 'pie':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <circle cx="10" cy="8" r="6.2" fill="#E0E7FF" />
          <path d="M10 8 L10 1.8 A6.2 6.2 0 0 1 15.8 10.1 Z" fill="#4F46E5" />
          <path d="M10 8 L15.8 10.1 A6.2 6.2 0 0 1 5.5 12.2 Z" fill="#0EA5E9" />
          <circle cx="10" cy="8" r="2.6" fill="#FFFFFF" />
        </svg>
      );
    case 'area':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <path d="M2,14 L2,10.5 L7,7 L12,9 L18,3 L18,14 Z" fill="#0EA5E9" opacity="0.28" />
          <polyline points="2,10.5 7,7 12,9 18,3" fill="none" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="1" y1="14" x2="19" y2="14" stroke="#94A3B8" strokeWidth="1" />
        </svg>
      );
    case 'scatter':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <line x1="2" y1="14" x2="18" y2="14" stroke="#94A3B8" strokeWidth="1" />
          <line x1="2" y1="2" x2="2" y2="14" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="5" cy="11" r="1.5" fill="#7C3AED" />
          <circle cx="8" cy="8" r="1.5" fill="#0B57D0" />
          <circle cx="11" cy="9.5" r="1.5" fill="#0EA5E9" />
          <circle cx="13.5" cy="5.5" r="1.5" fill="#7C3AED" />
          <circle cx="16.5" cy="3.5" r="1.5" fill="#0B57D0" />
        </svg>
      );
    case 'histogram':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <rect x="2" y="10" width="3.2" height="4" fill="#6366F1" opacity="0.8" />
          <rect x="5.3" y="6" width="3.2" height="8" fill="#4F46E5" opacity="0.9" />
          <rect x="8.6" y="2.5" width="3.2" height="11.5" fill="#4338CA" />
          <rect x="11.9" y="5.5" width="3.2" height="8.5" fill="#4F46E5" opacity="0.9" />
          <rect x="15.2" y="9.5" width="3.2" height="4.5" fill="#6366F1" opacity="0.8" />
        </svg>
      );
    case 'boxplot':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <line x1="6" y1="2" x2="6" y2="14" stroke="#0F766E" strokeWidth="1.2" />
          <rect x="3.5" y="5" width="5" height="6" rx="0.6" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.2" />
          <line x1="3.5" y1="8" x2="8.5" y2="8" stroke="#0F766E" strokeWidth="1.5" />
          <line x1="14" y1="3" x2="14" y2="13" stroke="#4F46E5" strokeWidth="1.2" />
          <rect x="11.5" y="6" width="5" height="5" rx="0.6" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="1.2" />
          <line x1="11.5" y1="8.5" x2="16.5" y2="8.5" stroke="#4F46E5" strokeWidth="1.5" />
        </svg>
      );
    case 'heatmap':
      return (
        <svg width="20" height="16" viewBox="0 0 20 16" className="shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="4.5" height="3.5" rx="0.6" fill="#DBEAFE" />
          <rect x="7.5" y="2" width="4.5" height="3.5" rx="0.6" fill="#60A5FA" />
          <rect x="13" y="2" width="4.5" height="3.5" rx="0.6" fill="#1D4ED8" />
          <rect x="2" y="6.3" width="4.5" height="3.5" rx="0.6" fill="#93C5FD" />
          <rect x="7.5" y="6.3" width="4.5" height="3.5" rx="0.6" fill="#2563EB" />
          <rect x="13" y="6.3" width="4.5" height="3.5" rx="0.6" fill="#1E3A8A" />
          <rect x="2" y="10.6" width="4.5" height="3.5" rx="0.6" fill="#1D4ED8" />
          <rect x="7.5" y="10.6" width="4.5" height="3.5" rx="0.6" fill="#93C5FD" />
          <rect x="13" y="10.6" width="4.5" height="3.5" rx="0.6" fill="#60A5FA" />
        </svg>
      );
  }
};

export const MiniActionIcon: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'home') return <Home className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
  if (id === 'prev') return <ChevronLeft className="w-3.5 h-3.5 text-sky-600 shrink-0" />;
  if (id === 'next') return <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />;
  return <SkipForward className="w-3.5 h-3.5 text-indigo-600 shrink-0" />;
};
