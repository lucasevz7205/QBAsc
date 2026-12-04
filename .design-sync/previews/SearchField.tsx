import React from 'react';
import { SearchField } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 420, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Busca de conteúdo do edital, vazia e preenchida.
export function States() {
  return (
    <Col>
      <SearchField label="Buscar assunto" value="" onChange={() => {}} placeholder="Ex.: processo legislativo" />
      <SearchField label="Buscar assunto" value="emenda constitucional" onChange={() => {}} />
    </Col>
  );
}
