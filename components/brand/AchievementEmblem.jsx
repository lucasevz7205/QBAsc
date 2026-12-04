import React from 'react';
import { Icon } from '../core/Icon.jsx';

const EMBLEMS = {
  soldado: { cls: 'qb-emblem-soldado', name: 'O Soldado', virtue: 'Disciplina e ação' },
  sabio: { cls: 'qb-emblem-sabio', name: 'O Sábio', virtue: 'Conhecimento e reflexão' },
  estrategista: { cls: 'qb-emblem-estrategista', name: 'O Estrategista', virtue: 'Visão e decisão' },
  ascensao: { cls: 'qb-emblem-ascensao', name: 'A Ascensão', virtue: 'A união das virtudes na conquista' },
};

export function AchievementEmblem({ variant = 'soldado', state = 'earned', size = 112, progress, rule, showLabel = true, style }) {
  const e = EMBLEMS[variant] || EMBLEMS.soldado;
  const locked = state === 'locked';
  const pct = progress != null ? Math.round(Math.max(0, Math.min(1, progress)) * 100) : null;
  const stateText = state === 'earned' ? 'Conquistado' : locked ? 'Bloqueado' : `${pct ?? 0}% concluído`;
  return (
    <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: Math.max(size, 140), ...style }} aria-label={`${e.name} — ${stateText}${rule ? '. ' + rule : ''}`}>
      <div style={{ position: 'relative', width: size, height: size * 154 / 184 }}>
        <div className={`qb-img ${e.cls}`} aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: '18%', backgroundColor: 'var(--surface-deep)', filter: locked ? 'grayscale(1) brightness(.45)' : state === 'in-progress' ? 'saturate(.7) brightness(.8)' : 'none', boxShadow: state === 'earned' ? '0 0 28px -6px color-mix(in srgb,var(--accent-hero) 45%,transparent)' : 'none' }} />
        {locked && <span aria-hidden="true" className="qb-s-613ca1d5"><Icon name="lock" size={size * 0.24} /></span>}
        {state === 'earned' && <span aria-hidden="true" className="qb-s-bfd7d30d"><Icon name="check" size={16} strokeWidth={2.25} /></span>}
      </div>
      {showLabel && (
        <figcaption className="qb-s-18cd848e">
          <span style={{ font: '600 13px/1.2 var(--font-display)', letterSpacing: '.12em', color: locked ? 'var(--text-muted)' : 'var(--text-primary)', textTransform: 'uppercase' }}>{e.name}</span>
          <span className="qb-s-c0711b75">{e.virtue}</span>
          {state === 'in-progress' && pct != null && (
            <span style={{ width: Math.min(size, 120), height: 4, borderRadius: 999, background: 'var(--state-progress-track)', marginTop: 4, overflow: 'hidden' }}><span style={{ display: 'block', width: `${pct}%`, height: '100%', background: 'var(--state-progress)' }} /></span>
          )}
          <span className="qb-s-6a607912">{rule ? rule : stateText}</span>
        </figcaption>
      )}
    </figure>
  );
}
