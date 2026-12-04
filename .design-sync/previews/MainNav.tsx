import React from 'react';
import { MainNav } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const items = [
  { id: 'menu', label: 'Menu principal', icon: 'house' as const },
  { id: 'planejamento', label: 'Planejamento', icon: 'calendar' as const, quick: { id: 'hoje', label: 'Hoje' } },
  { id: 'edital', label: 'Edital', icon: 'list-checks' as const },
  { id: 'treinar', label: 'Treinar', icon: 'target' as const, count: 50 },
  { id: 'estudo', label: 'Estudo', icon: 'book-open' as const },
  { id: 'simulado', label: 'Simulado', icon: 'timer' as const },
  { id: 'desempenho', label: 'Desempenho', icon: 'chart-column' as const },
];

// Navegação principal com destino ativo, subvisão rápida e contagem pendente.
export function Default() {
  return (
    <Wrap>
      <MainNav items={items} activeId="treinar" activeQuick="hoje" onNavigate={() => {}} />
    </Wrap>
  );
}

// Versão compacta para o topo de sessões de estudo.
export function Compact() {
  return (
    <Wrap>
      <MainNav items={items} activeId="edital" compact onNavigate={() => {}} />
    </Wrap>
  );
}
