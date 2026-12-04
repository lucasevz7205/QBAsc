import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function SearchField({ value, onChange, placeholder = 'Buscar…', label = 'Buscar', style }) {
  return (
    <label style={{ position: 'relative', display: 'flex', alignItems: 'center', minWidth: 0, ...style }}>
      <span className="qb-s-b69a6f97">{label}</span>
      <span className="qb-s-734e0f9e"><Icon name="search" size={18} /></span>
      <input type="search" className="qb-input" value={value} onChange={e => onChange && onChange(e.target.value)} placeholder={placeholder} style={{ paddingLeft: 42, paddingRight: value ? 40 : 14 }} />
      {value && <button onClick={() => onChange && onChange('')} aria-label="Limpar busca" className="qb-iconbtn qb-iconbtn--sm" style={{ position: 'absolute', right: 4 }}><Icon name="x" size={16} /></button>}
    </label>
  );
}
