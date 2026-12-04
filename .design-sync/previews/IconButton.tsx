import React from 'react';
import { IconButton } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Canvas = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 12, alignItems: 'center' }}>{children}</div>
);

// Botões só de ícone; o rótulo acessível é obrigatório.
export function Variants() {
  return (
    <Canvas>
      <IconButton icon="bookmark" label="Marcar questão" variant="ghost" />
      <IconButton icon="bookmark" label="Marcar questão" variant="outline" />
      <IconButton icon="bookmark" label="Marcar questão" variant="solid" />
      <IconButton icon="bell" label="Notificações" variant="outline" count={3} />
      <IconButton icon="play" label="Iniciar" variant="outline" pressed />
    </Canvas>
  );
}
