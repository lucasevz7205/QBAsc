import React from 'react';
import { Icon } from '../core/Icon.jsx';

function fmt(s) { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); }

export function ExamTimer({ remaining, total, paused = false, label = 'Tempo restante', style }) {
  const pct = total ? Math.max(0, Math.min(1, remaining / total)) : 1;
  const warn = pct < 0.1;
  return (
    <div role="timer" aria-label={label + ': ' + fmt(remaining)} style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 160, ...style }}>
      <span className="qb-s-d2d90902"><Icon name="timer" size={14} color={warn ? 'var(--state-incorrect)' : 'var(--accent)'} />{label}{paused ? ' · pausado' : ''}</span>
      <span style={{ font: '500 24px/1 var(--font-mono)', color: warn ? 'var(--state-incorrect)' : 'var(--text-primary)' }}>{fmt(remaining)}</span>
      {total ? <span aria-hidden="true" className="qb-s-52d11aa2"><span style={{ display: 'block', height: '100%', width: pct * 100 + '%', background: warn ? 'var(--state-incorrect)' : 'var(--accent-hero)', transition: 'width 1s linear' }} /></span> : null}
      {warn && <span className="qb-s-510e928d">Menos de 10% do tempo</span>}
    </div>
  );
}
