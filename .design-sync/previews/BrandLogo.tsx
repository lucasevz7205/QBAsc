import React from 'react';
import { BrandLogo } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Variações da marca: a lockup horizontal, a marca sozinha e o ícone de app.
export function Lockups() {
  return (
    <Wrap>
      <BrandLogo variant="horizontal" size={44} />
      <BrandLogo variant="mark" mark="q-sword" size={56} />
      <BrandLogo variant="app-icon" size={64} />
    </Wrap>
  );
}
