import React from 'react';
import { Icon } from '../core/Icon.jsx';

const TONES = { empty: ['circle-dashed', 'var(--state-no-evidence)'], 'small-sample': ['triangle-alert', 'var(--state-attention)'], error: ['circle-x', 'var(--state-incorrect)'], unavailable: ['mic-off', 'var(--text-muted)'], pending: ['circle-help', 'var(--info)'] };

export function EmptyState({ tone = 'empty', icon, title, description, action, compact = false, style }) {
  const t = TONES[tone] || TONES.empty;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} style={{ display: 'flex', flexDirection: compact ? 'row' : 'column', alignItems: 'center', justifyContent: 'center', gap: compact ? 12 : 10, padding: compact ? '14px 16px' : '32px 24px', textAlign: compact ? 'left' : 'center', borderRadius: 14, border: '1px dashed color-mix(in srgb,var(--state-no-evidence) 40%,transparent)', background: 'color-mix(in srgb,var(--surface-sunken) 60%,transparent)', ...style }}>
      <span style={{ color: t[1], display: 'inline-flex' }}><Icon name={icon || t[0]} size={compact ? 20 : 28} /></span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: compact ? 'flex-start' : 'center' }}>
        <span className="qb-t-15-strong">{title}</span>
        {description && <span className="qb-s-488db03b">{description}</span>}
        {action && <div className="qb-s-6c3c41a0">{action}</div>}
      </div>
    </div>
  );
}
