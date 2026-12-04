import React from 'react';
import { Icon } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Canvas = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 16, alignItems: 'center', color: 'var(--text-primary)' }}>{children}</div>
);

// Ícones de linha (Lucide) em três tamanhos, na cor de texto padrão do DS.
export function Sizes() {
  return (
    <Canvas>
      <Icon name="book-open" size={16} label="Estudar" />
      <Icon name="book-open" size={20} label="Estudar" />
      <Icon name="book-open" size={24} label="Estudar" />
      <Icon name="target" size={24} label="Questões" />
      <Icon name="network" size={24} label="Mapa mental" />
    </Canvas>
  );
}
