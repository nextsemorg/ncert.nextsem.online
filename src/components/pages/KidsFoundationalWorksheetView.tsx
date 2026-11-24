import React, { useState } from 'react';
import {
  Share2,
  ExternalLink,
  Calendar,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

interface KidsFoundationalWorksheetViewProps {
  onBack: () => void;
  onOpenClass?: (classNumber: number) => void;
  initialLevel?: 'nursery' | 'lkg' | 'ukg' | 'all';
}

export const KidsFoundationalWorksheetView: React.FC<KidsFoundationalWorksheetViewProps> = ({
  onBack,
  initialLevel = 'all'
}) => {
  const [activeLevel, setActiveLevel] = useState<'nursery' | 'lkg' | 'ukg' | 'all'>(initialLevel);
  const [copiedLink, setCopiedLink] = useState(false);

  const getIframeSrc = () => {
    if (activeLevel === 'nursery') return '/kids-kg.html#nursery';
    if (activeLevel === 'lkg') return '/kids-kg.html#lkg';
    if (activeLevel === 'ukg') return '/kids-kg.html#ukg';
    return '/kids-kg.html';
  };

  const handleShare = () => {
    const url = window.location.origin + '/kids-kg.html';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div style={{
      maxWidth: '1240px',
      margin: '0 auto',
      padding: '0.4rem 0.6rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      {/* 1. TOP CONTROL BAR */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        boxShadow: 'var(--shadow-sm)'
      }}>
        {/* Left: Back & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={onBack}
            style={{
              border: '1px solid var(--border-color)',
              background: 'var(--bg-hover)',
              color: 'var(--text-primary)',
              borderRadius: '10px',
              padding: '6px 12px',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>

          <div>
            <div style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🧸 Balvatika &amp; Foundational Learning Hub</span>
              <span style={{
                fontSize: '0.68rem',
                fontWeight: 800,
                color: '#ea580c',
                background: 'rgba(234, 88, 12, 0.12)',
                padding: '2px 8px',
                borderRadius: '6px'
              }}>
                NEP 2020 Foundational
              </span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Nursery (उम्र 3–4) • LKG (उम्र 4–5) • UKG (उम्र 5–6) • Jaadui Pitara
            </div>
          </div>
        </div>

        {/* Level Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {(['all', 'nursery', 'lkg', 'ukg'] as const).map((lvl) => {
            const isSel = activeLevel === lvl;
            const labels: Record<string, string> = {
              all: '🌟 All Playbook',
              nursery: '🍼 Nursery (3–4y)',
              lkg: '🎨 LKG (4–5y)',
              ukg: '🚀 UKG (5–6y)'
            };
            return (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl)}
                style={{
                  border: isSel ? '1.5px solid #ea580c' : '1px solid var(--border-color)',
                  background: isSel ? 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)' : 'var(--bg-hover)',
                  color: isSel ? '#ffffff' : 'var(--text-secondary)',
                  borderRadius: '10px',
                  padding: '6px 12px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {labels[lvl]}
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <a
            href="/kids-1month-worksheets.html"
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: 'none',
              background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
              color: '#ffffff',
              borderRadius: '10px',
              padding: '6px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Calendar size={13} />
            <span>1-Month Plan</span>
          </a>

          <a
            href={getIframeSrc()}
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: 'none',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-hover)',
              color: 'var(--text-primary)',
              borderRadius: '10px',
              padding: '6px 12px',
              fontSize: '0.78rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <ExternalLink size={13} />
            <span>Fullscreen ↗</span>
          </a>

          <button
            onClick={handleShare}
            style={{
              border: '1px solid var(--border-color)',
              background: 'var(--bg-hover)',
              color: 'var(--text-primary)',
              borderRadius: '10px',
              padding: '6px 12px',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {copiedLink ? <CheckCircle2 size={13} style={{ color: '#10b981' }} /> : <Share2 size={13} />}
            <span>{copiedLink ? 'Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* 2. EMBEDDED CANVAS IFRAME (Full styled, interactive kid-friendly canvas) */}
      <div style={{
        width: '100%',
        height: 'calc(100vh - 150px)',
        minHeight: '750px',
        borderRadius: '18px',
        overflow: 'hidden',
        border: '1.5px solid rgba(251, 146, 60, 0.35)',
        boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
        background: '#0f172a'
      }}>
        <iframe
          key={activeLevel}
          src={getIframeSrc()}
          title="Kids Foundational Interactive Hub"
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            display: 'block'
          }}
          allow="autoplay; microphone; clipboard-write"
        />
      </div>
    </div>
  );
};
