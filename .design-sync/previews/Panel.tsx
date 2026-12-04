import React from 'react';
import { Panel } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Canvas = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420, font: '400 16px/1.6 var(--font-body)', color: 'var(--text-primary)' }}>{children}</div>
);

// Superfícies do DS: elevada para conteúdo, rebaixada para áreas de leitura, ornamentada para marcos.
export function Variants() {
  return (
    <Canvas>
      <Panel variant="raised" padding={16}><span>Elevado · conteúdo padrão</span></Panel>
      <Panel variant="sunken" padding={16}><span>Rebaixado · área de leitura</span></Panel>
      <Panel variant="ornate" padding={16}><span>Ornamentado · marco</span></Panel>
    </Canvas>
  );
}
