import React from 'react';
import { WeekCalendar } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const task = (id: string, date: string, subject: string, title: string, type: 'estudo' | 'revisao' | 'questoes', minutes: number, status: 'pending' | 'done' | 'late' = 'pending') => ({ id, date, subject, title, type, minutes, status });

const days = [
  { date: '2026-11-17', weekday: 'ter', dayNum: 17, tasks: [task('a1', '2026-11-17', 'Processo Legislativo', 'Espécies normativas', 'estudo', 45, 'done')] },
  { date: '2026-11-18', weekday: 'qua', dayNum: 18, tasks: [task('a2', '2026-11-18', 'Direito Administrativo', 'Atos administrativos', 'questoes', 30, 'done')], autoReviews: 2 },
  { date: '2026-11-19', weekday: 'qui', dayNum: 19, tasks: [task('a3', '2026-11-19', 'Linguística', 'Coesão textual', 'estudo', 40, 'late')] },
  { date: '2026-11-20', weekday: 'sex', dayNum: 20, tasks: [task('a4', '2026-11-20', 'Processo Legislativo', 'Tramitação', 'revisao', 20)] },
];

// Semana de planejamento: hoje destacado, tarefas por dia e progresso do dia.
export function Week() {
  return (
    <Wrap>
      <WeekCalendar days={days} today="2026-11-21" selectedDate="2026-11-21" weekLabel="17 a 20 de nov." isCurrentWeek onSelectDay={() => {}} onSelectTask={() => {}} onPrevWeek={() => {}} onNextWeek={() => {}} onToday={() => {}} />
    </Wrap>
  );
}
