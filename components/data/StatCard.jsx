import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function StatCard({ label, value, unit, detail, icon, tone = 'neutral', trend, note, warning, onClick, compact = false, style }) {
  const color = tone === 'correct' ? 'var(--state-correct)' : tone === 'incorrect' ? 'var(--state-incorrect)' : tone === 'gold' ? 'var(--accent-hero)' : 'var(--text-primary)';
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag onClick={onClick} className={'qb-panel' + (onClick ? ' qb-panel--interactive' : '')} style={{ display: 'flex', flexDirection: 'column', gap: compact ? 4 : 8, padding: compact ? '12px 14px' : '16px 18px', textAlign: 'left', color: 'inherit', font: 'inherit', minWidth: 0, ...style }}>
      <span className="qb-s-e1be6a09">
        {icon && <Icon name={icon} size={16} color="var(--text-accent)" />}{label}
        {note && <span title={note} aria-label={note} className="qb-s-ad107744"><Icon name="info" size={14} /></span>}
      </span>
      <span className="qb-s-b748557a">
        <span style={{ font: '600 ' + (compact ? 24 : 32) + 'px/1.05 var(--font-body)', fontVariantNumeric: 'tabular-nums', color }}>{value}</span>
        {unit && <span className="qb-s-ff8ca2c2">{unit}</span>}
        {trend && <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 4, font: '500 12px/1 var(--font-mono)', color: trend.delta > 0 ? 'var(--state-correct)' : trend.delta < 0 ? 'var(--state-incorrect)' : 'var(--text-muted)' }}><Icon name={trend.delta > 0 ? 'chevron-up' : trend.delta < 0 ? 'chevron-down' : 'minus'} size={14} />{trend.label}</span>}
      </span>
      {detail && <span className="qb-t-13-muted">{detail}</span>}
      {warning && <span className="qb-s-68224f3b"><Icon name="triangle-alert" size={14} />{warning}</span>}
    </Tag>
  );
}
