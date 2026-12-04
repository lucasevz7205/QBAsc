import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { IconButton } from '../core/IconButton.jsx';
import { BrandLogo } from '../brand/BrandLogo.jsx';

function useWidth(ref) {
  const [w, setW] = React.useState(1200);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    setW(ref.current.getBoundingClientRect().width);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return w;
}

const Divider = () => <span aria-hidden="true" className="qb-s-f733e701" />;

export function BrandHeader({ variant = 'full', items = [], activeId, onNavigate, notifications = 0, user, onSearch, onNotifications, onStats, onProfile, onExit, children, floating = true, style }) {
  const ref = React.useRef(null);
  const w = useWidth(ref);
  const narrow = w < 760;
  const iconNav = !narrow && w < 1100;
  const showArt = w >= 900;
  const shell = {
    position: 'relative', display: 'flex', alignItems: 'center', gap: 16, overflow: 'hidden',
    background: 'linear-gradient(180deg,var(--header-top) 0%,var(--canvas) 100%)',
    border: floating ? '1px solid color-mix(in srgb,var(--accent-line) 45%,transparent)' : 0, borderBottom: '1px solid color-mix(in srgb,var(--accent-line) 35%,transparent)',
    borderRadius: floating ? 'var(--radius-card)' : 0, boxShadow: floating ? 'var(--shadow-raised)' : 'none', ...style,
  };

  if (variant === 'compact') {
    return (
      <header ref={ref} className="qb-ink" style={{ ...shell, height: 'var(--header-h-compact)', padding: '0 12px 0 16px' }}>
        <BrandLogo variant="mark" mark="q-sword" size={30} />
        <Divider />
        <div className="qb-s-549e89dd">{children}</div>
        {onExit && <IconButton icon="x" label="Sair da sessão" onClick={onExit} />}
      </header>
    );
  }

  return (
    <header ref={ref} className="qb-ink" style={{ ...shell, height: 'var(--header-h)', padding: '0 12px 0 0' }}>
      {showArt && (
        <div className="qb-img qb-scene-sword-ribbon" aria-hidden="true" style={{ width: 200, alignSelf: 'stretch', backgroundPosition: '20% 40%', WebkitMaskImage: 'linear-gradient(90deg,#000 55%,transparent)', maskImage: 'linear-gradient(90deg,#000 55%,transparent)', flexShrink: 0, marginRight: -40 }} />
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingLeft: showArt ? 0 : 16, flexShrink: 0 }}>
        {!showArt && <BrandLogo variant="mark" mark="q-sword" size={32} />}
        {showArt && <Divider />}
        <span className="qb-s-7e77099a">
          <span className="qb-s-203b9d04">Quebrando a Banca</span>
        </span>
      </div>
      {!narrow && items.length > 0 && (
        <nav aria-label="Principal" className="qb-s-4fcfe40c">
          {items.map(it => (
            <button key={it.id} className="qb-navlink" aria-current={it.id === activeId ? 'page' : undefined} aria-label={iconNav ? it.label : undefined} title={iconNav ? it.label : undefined} onClick={() => onNavigate && onNavigate(it.id)} style={iconNav ? { width: 44, padding: 0, justifyContent: 'center' } : undefined}>
              {it.icon && <Icon name={it.icon} size={18} />}{!iconNav && it.label}
            </button>
          ))}
        </nav>
      )}
      <div className="qb-flex-1" />
      <Divider />
      <div className="qb-row-center-4">
        <IconButton icon="search" label="Buscar" onClick={onSearch} />
        <IconButton icon="bell" label="Notificações" count={notifications} onClick={onNotifications} />
        {!narrow && <IconButton icon="chart-column" label="Desempenho" onClick={onStats} />}
        {narrow && items.length > 0 && <IconButton icon="menu" label="Menu" />}
        <button onClick={onProfile} aria-label={user ? `Perfil de ${user.name}` : 'Perfil'} className="qb-iconbtn qb-iconbtn--round qb-s-290f2c4f" >
          {user && user.initials
            ? <span className="qb-s-d176bcc1">{user.initials}</span>
            : <Icon name="circle-user" size={30} />}
        </button>
      </div>
    </header>
  );
}
