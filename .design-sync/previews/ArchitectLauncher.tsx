import React from 'react';
import { ArchitectLauncher } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
// O componente é fixo na tela; aqui ele é posto no fluxo do card para a captura mostrar o painel inteiro.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, minHeight: 460, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Atalho de entrada para O Arquiteto, aberto, com contexto e ferramentas rápidas.
export function Launcher() {
  return (
    <Wrap>
      <ArchitectLauncher
        open
        style={{ position: 'relative', right: 'auto', bottom: 'auto', zIndex: 'auto' }}
        contextLabel="PL · 3.2 Espécies normativas"
        onExpand={() => {}}
        onQuick={() => {}}
        onOpenChange={() => {}}
      />
    </Wrap>
  );
}
