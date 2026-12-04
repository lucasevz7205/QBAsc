import React from 'react';
import { Button } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Canvas = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Três ações de uma mesma tarefa de estudo, nas variantes que a tela de questões usa.
export function Variants() {
  return (
    <Canvas>
      <Button variant="primary" icon="circle-check">Confirmar resposta</Button>
      <Button variant="secondary" icon="rotate-ccw">Revisar depois</Button>
      <Button variant="ghost" icon="skip-forward">Pular</Button>
      <Button variant="crimson" icon="trash-2">Apagar caderno</Button>
    </Canvas>
  );
}

export function Sizes() {
  return (
    <Canvas>
      <Button size="sm" variant="secondary">Mostrar resposta</Button>
      <Button size="md" variant="secondary">Mostrar resposta</Button>
      <Button size="lg" variant="secondary">Mostrar resposta</Button>
    </Canvas>
  );
}

export function States() {
  return (
    <Canvas>
      <Button variant="primary" loading>Salvando</Button>
      <Button variant="primary" disabled>Confirmar resposta</Button>
      <Button variant="primary" iconRight="arrow-right">Próxima questão</Button>
    </Canvas>
  );
}
