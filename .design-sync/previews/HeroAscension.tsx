import React from 'react';
import { HeroAscension } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 0, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Cena da cidadela à noite, com texto à esquerda sobre o gradiente de proteção.
export function Night() {
  return (
    <Wrap>
      <HeroAscension scene="night" eyebrow="Quebrando a Banca" title="A Ascensão continua" subtitle="Conhecimento · Estratégia · Disciplina · Conquista" height={320} focal="left" overlay="strong" />
    </Wrap>
  );
}
