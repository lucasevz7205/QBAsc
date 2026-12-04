import React from 'react';
import { Icon } from '../core/Icon.jsx';

export const TASK_TYPES = {
  estudo: { label: 'Estudo', icon: 'book-open' },
  revisao: { label: 'Revisão', icon: 'repeat' },
  questoes: { label: 'Questões', icon: 'target' },
  flashcards: { label: 'Flashcards', icon: 'layers' },
  simulado: { label: 'Simulado', icon: 'graduation-cap' },
  discursiva: { label: 'Discursiva', icon: 'square-pen' },
};

export function TaskCard({ task, selected, onClick, preview, compact = false, style }) {
  const t = TASK_TYPES[task.type] || TASK_TYPES.estudo;
  const done = task.status === 'done', late = task.status === 'late';
  return (
    <button className={'qb-task' + (done ? ' is-done' : '') + (late ? ' is-late' : '')} aria-pressed={!!selected} onClick={onClick} style={style}
      aria-label={t.label + ': ' + (task.topicNum ? task.topicNum + ' ' : '') + task.title + ', ' + task.subject + ', ' + task.minutes + ' minutos, ' + (done ? 'concluída' : late ? 'atrasada' : 'pendente')}>
      <span className="qb-s-249c7679">
        <Icon name={t.icon} size={13} />{t.label}
        {task.auto && <span title="Revisão automática — não é movida pelos ajustes" className="qb-s-9badfc1b"><Icon name="lock" size={12} /></span>}
        <span className="qb-s-c5d5e64d">{task.minutes} min</span>
      </span>
      <span style={{ font: '500 ' + (compact ? 13 : 14) + 'px/1.3 var(--font-body)', color: 'var(--text-primary)', textDecoration: done ? 'line-through' : 'none' }}>
        {task.topicNum && <span className="qb-s-8d8a9dd4">{task.topicNum}</span>}{task.title}
      </span>
      <span className="qb-s-7feb7aba">
        {task.subject}
        {done && <span className="qb-s-12c3dec0"><Icon name="circle-check" size={13} />Concluída</span>}
        {late && <span className="qb-s-b919ee71"><Icon name="clock" size={13} />Atrasada</span>}
        {preview && <span className="qb-s-02d2c304"><Icon name="calendar-clock" size={13} />{preview}</span>}
      </span>
    </button>
  );
}
