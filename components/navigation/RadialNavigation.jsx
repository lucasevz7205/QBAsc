import React from 'react';
import { Icon } from '../core/Icon.jsx';

function Ring({ value = 0, size, stroke = 6 }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, value));
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="qb-s-f81fcc0f">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="color-mix(in srgb,var(--accent-line) 18%,transparent)" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent-hero)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} className="qb-s-51102ee4" />
    </svg>
  );
}

export function RadialNavigation({ items = [], activeId, onSelect, center = {}, size = 520, layout = 'auto', artifact = true, style }) {
  const ref = React.useRef(null);
  const [avail, setAvail] = React.useState(size);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    setAvail(ref.current.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setAvail(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  const mode = layout === 'auto' ? (avail < size ? 'list' : 'radial') : layout;
  const cs = size * 0.38;
  const pct = center.value != null ? Math.round(center.value * 100) : null;

  const Center = (
    <div style={{ position: 'relative', width: cs, height: cs, borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'radial-gradient(circle at 50% 35%,var(--surface) 0%,var(--canvas) 75%)', boxShadow: 'inset 0 0 0 1px color-mix(in srgb,var(--accent-line) 40%,transparent), 0 20px 50px -20px color-mix(in srgb,var(--shadow-ink) 90%,transparent)' }}>
      {artifact && <div className="qb-img qb-artifact-disc" aria-hidden="true" style={{ position: 'absolute', inset: 10, borderRadius: '50%', opacity: .16, mixBlendMode: 'luminosity' }} />}
      {center.value != null && <Ring value={center.value} size={cs} />}
      <span className="qb-s-8192e54d">{center.overline || 'Edital'}</span>
      {pct != null && <span className="qb-s-21efecab">{pct}<span className="qb-s-1cd86291">%</span></span>}
      {center.label && <span style={{ position: 'relative', font: 'italic 500 16px/1.25 var(--font-serif)', color: 'var(--text-secondary)', marginTop: 6, maxWidth: cs * 0.7 }}>{center.label}</span>}
    </div>
  );

  if (mode === 'list') {
    return (
      <nav ref={ref} aria-label="Atalhos de estudo" style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', width: '100%', ...style }}>
        {Center}
        <ul className="qb-s-77813163">
          {items.map(it => (
            <li key={it.id}>
              <button className="qb-radial__row" aria-current={it.id === activeId ? 'true' : undefined} onClick={() => onSelect && onSelect(it.id)}>
                <span className="qb-s-2551e4dc"><Icon name={it.icon} size={20} /></span>
                <span className="qb-s-9839741e">
                  <span className="qb-s-57572e9b">{it.label}</span>
                  {it.meta && <span className="qb-t-13c-muted">{it.meta}</span>}
                </span>
                <Icon name="chevron-right" size={18} color="var(--text-muted)" />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  const R = size / 2 - 64;
  return (
    <nav ref={ref} aria-label="Atalhos de estudo" style={{ width: '100%', display: 'flex', justifyContent: 'center', ...style }}>
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 64 - 2, borderRadius: '50%', border: '1px solid color-mix(in srgb,var(--border-strong) 35%,transparent)' }} />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 64 + 30, borderRadius: '50%', border: '1px dashed color-mix(in srgb,var(--border-strong) 25%,transparent)' }} />
        <div aria-hidden="true" className="qb-s-59f298d9" />
        <div className="qb-s-e8532e9c">{Center}</div>
        {items.map((it, i) => {
          const a = (-90 + (360 / items.length) * i) * Math.PI / 180;
          return (
            <button key={it.id} className="qb-radial__node" aria-current={it.id === activeId ? 'true' : undefined} onClick={() => onSelect && onSelect(it.id)}
              style={{ left: size / 2 + R * Math.cos(a), top: size / 2 + R * Math.sin(a) }}>
              <span className="qb-radial__orb"><Icon name={it.icon} size={28} strokeWidth={1.5} /></span>
              <span className="qb-radial__label">{it.label}</span>
              {it.meta && <span className="qb-radial__meta">{it.meta}</span>}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
