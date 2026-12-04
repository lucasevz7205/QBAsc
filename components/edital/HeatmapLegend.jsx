import React from 'react';
import { HEAT_TIERS } from './HeatmapGrid.jsx';

export function HeatmapLegend({ title = 'Faixa de acertos', note = 'Acertos ÷ (acertos + erros). Brancos não entram no cálculo.', style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, ...style }}>
      <div className="qb-s-9b63baa4">
        <span className="qb-overline">{title}</span>
        {HEAT_TIERS.map(t => (
          <span key={t.id} className="qb-s-683cc637">
            <span className={'qb-heat qb-heat--' + t.id} aria-hidden="true" style={{ minWidth: 22, width: 22, height: 16, padding: 0, cursor: 'default', borderRadius: 5 }} />{t.label}
          </span>
        ))}
      </div>
      {note && <span className="qb-t-12-muted">{note}</span>}
    </div>
  );
}
