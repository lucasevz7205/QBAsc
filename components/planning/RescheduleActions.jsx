import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { Button } from '../core/Button.jsx';

export function RescheduleActions({ dayLabel, quantity = 3, onQuantity, counts = {}, preview, onPreview, onConfirm, onCancel, lastApplied, onUndo, onEdit, style }) {
  const acts = [
    ['pull', 'arrow-down-to-line', 'Puxar próximas ' + quantity + ' para ' + dayLabel],
    ['spread', 'split', 'Distribuir próximas ' + quantity + ' na semana'],
    ['late', 'undo-2', 'Trazer atrasadas para hoje (' + (counts.late || 0) + ')', !counts.late],
    ['relieve', 'coffee', 'Aliviar ' + dayLabel + ' (' + (counts.day || 0) + ')', !counts.day],
    ['redistribute', 'refresh-cw', 'Redistribuir pendências da semana (' + (counts.week || 0) + ')', !counts.week],
  ];
  return (
    <section aria-label="Ajustes do cronograma" className="qb-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14, ...style }}>
      <div className="qb-s-2714418b">
        <div className="qb-s-0a5b55b3">
          <span className="qb-overline" style={{ color: 'var(--text-accent)' }}>Autonomia da rotina</span>
          <span className="qb-s-c607fa54">Adapte a semana ao seu dia real</span>
          <span className="qb-s-e13f1516">Toda ação mostra uma prévia. Nada é concluído, apagado ou duplicado, e revisões automáticas (<Icon name="lock" size={12} style={{ display: 'inline' }} />) não são movidas.</span>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, font: '500 13px/1 var(--font-body)', color: 'var(--text-secondary)' }}>Quantidade
          <select className="qb-select" style={{ width: 80, minHeight: 36 }} value={quantity} onChange={e => onQuantity && onQuantity(+e.target.value)}>{[1, 2, 3, 4, 5, 6, 8, 10].map(n => <option key={n} value={n}>{n}</option>)}</select>
        </label>
      </div>
      <div className="qb-wrap-8">
        {acts.map(([id, icon, label, disabled]) => <Button key={id} variant={preview && preview.action === id ? 'primary' : 'secondary'} size="sm" icon={icon} disabled={disabled || (!!preview && preview.action !== id)} onClick={() => onPreview && onPreview(id)}>{label}</Button>)}
        {onEdit && <Button variant="ghost" size="sm" icon="pencil" onClick={onEdit}>Editar cronograma e reagendar objetivos</Button>}
      </div>
      {preview && (
        <div role="region" aria-label="Prévia do ajuste" className="qb-s-14c73d8f">
          <span className="qb-s-141f66ee"><Icon name="eye" size={16} />Prévia: {preview.description}</span>
          {preview.changes.length === 0
            ? <span className="qb-t-13-muted">Nenhuma tarefa elegível — nada será alterado.</span>
            : <ul className="qb-s-8b0415e6">
                {preview.changes.map(c => <li key={c.id} className="qb-s-5c6cfc2d"><span className="qb-s-0ad841b6">{c.from} → {c.to}</span><span>{c.title}</span></li>)}
              </ul>}
          {preview.skipped ? <span className="qb-t-12b-muted">{preview.skipped} revisões automáticas mantidas na data original.</span> : null}
          <div className="qb-row-8">
            <Button size="sm" icon="check" disabled={!preview.changes.length} onClick={onConfirm}>Aplicar {preview.changes.length} mudanças</Button>
            <Button size="sm" variant="ghost" onClick={onCancel}>Cancelar</Button>
          </div>
        </div>
      )}
      {!preview && lastApplied && (
        <div role="status" className="qb-s-6155dcc6">
          <Icon name="circle-check" size={16} color="var(--state-correct)" />{lastApplied}
          <Button size="sm" variant="ghost" icon="undo-2" onClick={onUndo}>Desfazer</Button>
        </div>
      )}
    </section>
  );
}
