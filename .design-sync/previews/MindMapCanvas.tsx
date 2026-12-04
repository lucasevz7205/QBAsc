import React from 'react';
import { MindMapCanvas } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Mapa radial de um assunto: o caminho até o nó selecionado fica em dourado e os demais ramos recuam.
const nodes = [
  { id: 'root', label: 'Espécies normativas' },
  { id: 'lei', label: 'Lei', parent: 'root', mastery: 'correct' as const },
  { id: 'lc', label: 'Lei complementar', parent: 'lei', mastery: 'progress' as const },
  { id: 'lo', label: 'Lei ordinária', parent: 'lei', mastery: 'incorrect' as const },
  { id: 'emenda', label: 'Emenda', parent: 'root', mastery: 'no-evidence' as const },
  { id: 'decreto', label: 'Decreto legislativo', parent: 'root' },
];

// Mapa com nó selecionado e lista alternativa para leitura de tela.
export function Radial() {
  return (
    <Wrap>
      <MindMapCanvas nodes={nodes} selectedId="lc" defaultExpanded={['root', 'lei']} view="map" focusPath height={480} onSelect={() => {}} onViewChange={() => {}} />
    </Wrap>
  );
}
