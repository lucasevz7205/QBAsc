import React from 'react';

export function PageHeader({ overline, title, description, actions, children, style }) {
  return (
    <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, ...style }}>
      <div className="qb-s-f80cf36a">
        {overline && <span className="qb-overline" style={{ color: 'var(--text-accent)' }}>{overline}</span>}
        <h1 className="qb-s-fa77faa8">{title}</h1>
        {description && <p className="qb-s-9fc39989">{description}</p>}
        {children}
      </div>
      {actions && <div className="qb-s-b15281e0">{actions}</div>}
    </header>
  );
}
