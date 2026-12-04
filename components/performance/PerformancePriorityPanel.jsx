import React from 'react';
import { Panel } from '../core/Panel.jsx';
import { Badge } from '../core/Badge.jsx';
import { Button } from '../core/Button.jsx';
import { EmptyState } from '../data/EmptyState.jsx';

export function PerformancePriorityPanel({ items = [], onAction, title = 'Prioridades de estudo', basis, emptyTitle = 'Nenhuma prioridade no escopo', emptyDescription = 'Os registros do período não indicam erros recorrentes, baixa precisão com amostra suficiente, pendências vencidas nem revisões agendadas.', style }) {
  return (
    <Panel style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0, ...style }}>
      <div className="qb-s-ef949b0f">
        <h2 className="qb-overline" style={{ color: 'var(--text-accent)', margin: 0 }}>{title}</h2>
        {basis && <span className="qb-t-13-secondary">{basis}</span>}
      </div>
      {!items.length ? <EmptyState tone="empty" compact title={emptyTitle} description={emptyDescription} /> : (
        <ol className="qb-s-6bbd8c83">
          {items.map((it, i) => (
            <li key={it.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 0', borderTop: i ? '1px solid var(--divider)' : 0 }}>
              <span aria-hidden="true" className="qb-s-60227c46">{String(i + 1).padStart(2, '0')}</span>
              <div className="qb-s-83f4c0d7">
                <div className="qb-s-4d3444ab">
                  <Badge tone={it.tone || 'neutral'} style={{ alignSelf: 'flex-start' }}>{it.kind}</Badge>
                  <span className="qb-s-c9d8d287">{it.title}</span>
                  <span className="qb-s-da40902e"><span className="qb-text-muted">Motivo: </span>{it.reason}</span>
                </div>
                {it.action && <Button size="sm" variant="secondary" icon={it.action.icon} onClick={() => onAction && onAction(it)}>{it.action.label}</Button>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  );
}
