import React from 'react';
import { Badge } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Canvas = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Cada tom traz ícone e texto, para que o significado não dependa só da cor.
export function Tones() {
  return (
    <Canvas>
      <Badge tone="neutral">Sem tag</Badge>
      <Badge tone="gold">Em andamento</Badge>
      <Badge tone="correct">Você acertou</Badge>
      <Badge tone="incorrect">Você errou</Badge>
      <Badge tone="no-evidence">Sem respostas</Badge>
      <Badge tone="attention">Revisar hoje</Badge>
      <Badge tone="crimson">Pegadinha</Badge>
    </Canvas>
  );
}
