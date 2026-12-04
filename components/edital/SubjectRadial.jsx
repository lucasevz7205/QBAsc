import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { Button } from '../core/Button.jsx';
import { subjectStats } from './EditalTree.jsx';

function groups(s) {
  const g = [];
  s.topics.forEach(t => { const k = (String(t.num).match(/^\d+/) || [t.num])[0]; let x = g.find(y => y.key === k); if (!x) { x = { key: k, topics: [] }; g.push(x); } x.topics.push(t); });
  return g;
}

function Meter({ label, value, detail, color }) {
  return (
    <div className="qb-s-f487c797">
      <div className="qb-s-c6f3736f"><span>{label}</span><span className="qb-s-7c3c787b">{value == null ? '—' : Math.round(value) + '%'}</span></div>
      <div className="qb-s-52d11aa2"><div style={{ width: (value || 0) + '%', height: '100%', background: color }} /></div>
      <span className="qb-s-e0074921">{detail}</span>
    </div>
  );
}

export function SubjectRadial({ subjects = [], summary, size = 520, pageSize = 6, onSelectTopic, onOpenList, layout = 'auto', style }) {
  const ref = React.useRef(null);
  const [avail, setAvail] = React.useState(size);
  const [subjectId, setSubjectId] = React.useState(null);
  const [page, setPage] = React.useState(0);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    setAvail(ref.current.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const subj = subjects.find(s => s.id === subjectId);
  const nodes = subj
    ? groups(subj).map(g => ({ id: g.key, label: (g.topics.length === 1 && g.topics[0].title ? g.topics[0].num + ' ' + g.topics[0].title : 'Assunto ' + g.key), meta: g.topics.length + (g.topics.length > 1 ? ' tópicos' : ' tópico'), icon: 'file-text', topic: g.topics[0] }))
    : subjects.map(s => ({ id: s.id, label: s.short || s.name, meta: s.topics.length + ' tópicos · ' + s.block, icon: s.icon || 'book-open' }));
  const pages = Math.max(1, Math.ceil(nodes.length / pageSize));
  const p = Math.min(page, pages - 1);
  const shown = nodes.slice(p * pageSize, p * pageSize + pageSize);
  const pick = n => { if (subj) onSelectTopic && onSelectTopic(subj.id, n.topic.id); else { setSubjectId(n.id); setPage(0); } };
  const st = subj ? subjectStats(subj) : summary;
  const mode = layout === 'auto' ? (avail < size ? 'list' : 'radial') : layout;

  const center = (
    <div style={{ width: size * 0.36, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center' }}>
      <span className="qb-overline" style={{ color: 'var(--text-accent)' }}>{subj ? subj.block : 'Edital'}</span>
      <span className="qb-s-47df6aab">{subj ? subj.name : 'Matérias'}</span>
      {st && <>
        <Meter label="Taxa de acertos" value={st.accuracy} color="var(--state-correct)" detail={st.correct + ' de ' + (st.valid != null ? st.valid : st.correct + st.wrong) + ' válidas'} />
        <Meter label="Cobertura" value={st.coverage} color="var(--accent-hero)" detail={st.studied + ' de ' + st.total + ' tópicos estudados'} />
        <span className="qb-s-eb2a80e5">{st.answered} respostas</span>
      </>}
    </div>
  );

  const pager = (
    <div className="qb-s-a2f7aaab">
      {subj && <Button variant="ghost" size="sm" icon="arrow-left" onClick={() => { setSubjectId(null); setPage(0); }}>Matérias</Button>}
      {pages > 1 && <Button variant="secondary" size="sm" icon="chevron-left" disabled={p === 0} onClick={() => setPage(p - 1)}>Anterior</Button>}
      {pages > 1 && <span className="qb-s-c10b0b7e" aria-live="polite">Página {p + 1} de {pages} · {nodes.length} opções</span>}
      {pages > 1 && <Button variant="secondary" size="sm" iconRight="chevron-right" disabled={p >= pages - 1} onClick={() => setPage(p + 1)}>Próxima</Button>}
      {onOpenList && <Button variant="ghost" size="sm" icon="list" onClick={() => onOpenList(subj && subj.id)}>Lista completa</Button>}
    </div>
  );

  if (mode === 'list') {
    return (
      <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', ...style }}>
        <div className="qb-panel" style={{ padding: 18 }}>{center}</div>
        <ul className="qb-s-ebb69db9">
          {shown.map(n => <li key={n.id}><button className="qb-radial__row" onClick={() => pick(n)}><Icon name={n.icon} size={20} color="var(--text-accent)" /><span className="qb-s-9839741e"><span className="qb-s-57572e9b">{n.label}</span><span className="qb-t-13c-muted">{n.meta}</span></span><Icon name="chevron-right" size={18} color="var(--text-muted)" /></button></li>)}
        </ul>
        {pager}
      </div>
    );
  }
  const R = size / 2 - 70;
  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', ...style }}>
      <nav aria-label={subj ? 'Assuntos de ' + subj.name : 'Matérias do edital'} style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <div aria-hidden="true" className="qb-s-ea75e108" />
        <div aria-hidden="true" className="qb-s-73e9a419" />
        <div aria-hidden="true" style={{ position: 'absolute', inset: size * 0.27, borderRadius: '50%', border: '1px solid color-mix(in srgb,var(--accent-line) 35%,transparent)', background: 'var(--surface-sunken)' }} />
        <div className="qb-s-e8532e9c">{center}</div>
        {shown.map((n, i) => {
          const a = (-90 + (360 / shown.length) * i) * Math.PI / 180;
          return (
            <button key={n.id} className="qb-radial__node" onClick={() => pick(n)} style={{ left: size / 2 + R * Math.cos(a), top: size / 2 + R * Math.sin(a), width: 132, marginLeft: -66 }}>
              <span className="qb-radial__orb"><Icon name={n.icon} size={24} strokeWidth={1.5} /></span>
              <span className="qb-radial__label" style={{ fontSize: 13, maxWidth: 132, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{n.label}</span>
              <span className="qb-radial__meta">{n.meta}</span>
            </button>
          );
        })}
      </nav>
      {pager}
      <p className="qb-t-12-muted-center">O anel é só navegação: a lista completa, filtros e dados continuam disponíveis.</p>
    </div>
  );
}
