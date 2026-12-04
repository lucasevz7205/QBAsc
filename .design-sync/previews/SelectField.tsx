import React from 'react';
import { SelectField } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 420, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const options = [
  { label: 'Processo legislativo', options: [{ value: 'pl-1', label: 'Espécies normativas' }, { value: 'pl-2', label: 'Tramitação' }] },
  { label: 'Direito Administrativo', options: [{ value: 'da-1', label: 'Atos administrativos' }] },
];

// Seleção de matéria com grupos e dica de uso.
export function Grouped() {
  return (
    <Col>
      <SelectField label="Matéria" value="pl-1" onChange={() => {}} options={options} hint="Escolha o assunto para treinar." />
    </Col>
  );
}
