import React from 'react';
import { RadialNavigation } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const items = [
  { id: 'hoje', label: 'Hoje', icon: 'calendar' as const, meta: '6 tarefas' },
  { id: 'revisao', label: 'Revisão', icon: 'repeat' as const, meta: '38 pendentes' },
  { id: 'questoes', label: 'Questões', icon: 'list-checks' as const, meta: '20 hoje' },
  { id: 'mapa', label: 'Mapa mental', icon: 'network' as const },
  { id: 'flashcards', label: 'Flashcards', icon: 'layers' as const, meta: '12 cartões' },
  { id: 'arquiteto', label: 'O Arquiteto', icon: 'sparkles' as const },
];

// Painel radial com o selo de progresso no centro e atalhos em volta.
export function Dashboard() {
  return (
    <Wrap>
      <RadialNavigation items={items} activeId="revisao" size={520} center={{ value: 0.62, overline: 'Dia', label: 'Ascensão' }} onSelect={() => {}} />
    </Wrap>
  );
}
