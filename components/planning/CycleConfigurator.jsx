import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { IconButton } from '../core/IconButton.jsx';

const WD = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function CycleConfigurator({ hours = [0, 0, 0, 0, 0, 0, 0], onHoursChange, cycle = [], onCycleChange, available = [], style }) {
  const weekH = hours.reduce((a, b) => a + b, 0);
  const cycleMin = cycle.reduce((a, c) => a + c.minutes, 0);
  const days = weekH ? (cycleMin / 60) / (weekH / 7) : null;
  const move = (i, d) => { const c = cycle.slice(); const j = i + d; if (j < 0 || j >= c.length) return; [c[i], c[j]] = [c[j], c[i]]; onCycleChange && onCycleChange(c); };
  const setMin = (i, m) => { const c = cycle.slice(); c[i] = { ...c[i], minutes: Math.max(15, m) }; onCycleChange && onCycleChange(c); };
  const remove = i => onCycleChange && onCycleChange(cycle.filter((_, k) => k !== i));
  const addable = available.filter(a => !cycle.some(c => c.subjectId === a.id));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16, ...style }}>
      <section className="qb-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Horas disponíveis por dia">
        <span className="qb-overline" style={{ color: 'var(--text-accent)' }}>Horas disponíveis por dia</span>
        <div className="qb-s-722472bd">
          {WD.map((d, i) => (
            <label key={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, font: '500 12px/1 var(--font-body)', color: 'var(--text-muted)' }}>{d}
              <input type="number" min="0" max="16" step="0.5" className="qb-input" value={hours[i]} onChange={e => { const h = hours.slice(); h[i] = Math.max(0, +e.target.value); onHoursChange && onHoursChange(h); }} style={{ textAlign: 'center', padding: '8px 4px', fontFamily: 'var(--font-mono)' }} aria-label={'Horas em ' + d} />
            </label>
          ))}
        </div>
        <span className="qb-t-13-secondary">Total semanal: <strong className="qb-s-3c6f5e4b">{weekH} h</strong></span>
      </section>
      <section className="qb-panel" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }} aria-label="Sequência de matérias do ciclo">
        <span className="qb-overline" style={{ color: 'var(--text-accent)' }}>Sequência do ciclo</span>
        <span className="qb-t-12-muted">Ordem em que as matérias se repetem, independente do dia da semana.</span>
        <ol className="qb-s-291fa3f9">
          {cycle.map((c, i) => (
            <li key={c.subjectId} className="qb-s-29d772b7">
              <span className="qb-s-b5b95b03">{i + 1}</span>
              <span className="qb-s-7e6b2527">{c.name}</span>
              <input type="number" min="15" step="15" className="qb-input" value={c.minutes} onChange={e => setMin(i, +e.target.value)} aria-label={'Minutos de ' + c.name} style={{ width: 76, minHeight: 36, padding: '6px 8px', fontFamily: 'var(--font-mono)', textAlign: 'right' }} />
              <span className="qb-t-12d-muted">min</span>
              <IconButton size="sm" icon="chevron-up" label={'Subir ' + c.name} onClick={() => move(i, -1)} disabled={i === 0} />
              <IconButton size="sm" icon="chevron-down" label={'Descer ' + c.name} onClick={() => move(i, 1)} disabled={i === cycle.length - 1} />
              <IconButton size="sm" icon="x" label={'Remover ' + c.name} onClick={() => remove(i)} />
            </li>
          ))}
        </ol>
        {addable.length > 0 && (
          <select className="qb-select" value="" onChange={e => { const a = available.find(x => x.id === e.target.value); if (a) onCycleChange && onCycleChange([...cycle, { subjectId: a.id, name: a.name, minutes: 60 }]); }} aria-label="Adicionar matéria ao ciclo">
            <option value="">+ Adicionar matéria ao ciclo</option>{addable.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        )}
        <span className="qb-t-13-secondary">Uma volta: <strong className="qb-s-3c6f5e4b">{Math.round(cycleMin / 6) / 10} h</strong>{days ? ' · cerca de ' + Math.round(days * 10) / 10 + ' dias com a carga atual' : ''}</span>
      </section>
    </div>
  );
}
