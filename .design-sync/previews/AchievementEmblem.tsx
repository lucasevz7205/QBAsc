import React from 'react';
import { AchievementEmblem } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Marcos com regra explícita: a regra fica sempre visível, para que o selo não pareça sorte.
export function States() {
  return (
    <Wrap>
      <AchievementEmblem variant="soldado" state="earned" size={120} rule="7 dias seguidos com sessão" showLabel />
      <AchievementEmblem variant="sabio" state="in-progress" size={120} progress={0.4} rule="100 questões revisadas" showLabel />
      <AchievementEmblem variant="estrategista" state="locked" size={120} rule="Concluir o edital de Português" showLabel />
    </Wrap>
  );
}
