import React from 'react';
import { PomodoroAudio } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 480, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Pomodoro com áudio. O som é uma simulação: a tela rotula isso.
export function Timer() {
  return (
    <Wrap>
      <PomodoroAudio focusMin={25} breakMin={5} />
    </Wrap>
  );
}
