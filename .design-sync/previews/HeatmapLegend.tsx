import React from 'react';
import { HeatmapLegend } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Legenda das faixas de precisão do mapa de calor; cada faixa tem número e texto, não só cor.
export function Bands() {
  return (
    <Wrap>
      <HeatmapLegend title="Precisão por assunto" note="Faixas aplicadas só com respostas válidas." />
    </Wrap>
  );
}
