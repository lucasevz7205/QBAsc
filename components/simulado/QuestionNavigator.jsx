import React from 'react';
import { Icon } from '../core/Icon.jsx';

export function QuestionNavigator({ items = [], current = 0, onGo, filter = 'all', onFilter, style }) {
  const answered = items.filter(i => i.answer === 'C' || i.answer === 'E').length;
  const blank = items.filter(i => i.answer === 'B').length;
  const flagged = items.filter(i => i.flagged).length;
  const pending = items.length - answered - blank;
  const visible = items.map((it, i) => ({ ...it, i })).filter(it => filter === 'all' || (filter === 'pending' && !it.answer) || (filter === 'flagged' && it.flagged));
  return (
    <nav aria-label="Navegação entre questões" style={{ display: 'flex', flexDirection: 'column', gap: 12, ...style }}>
      <div className="qb-s-b722b405">
        {[['Respondidas', answered, 'var(--text-primary)'], ['Em branco', blank, 'var(--state-no-evidence)'], ['Pendentes', pending, 'var(--state-attention)'], ['Revisar', flagged, 'var(--accent-hero)']].map(([l, v, c]) => (
          <span key={l} className="qb-s-118da688"><span style={{ display: 'block', font: '600 18px/1.1 var(--font-body)', color: c }}>{v}</span>{l}</span>
        ))}
      </div>
      {onFilter && (
        <div className="qb-seg" role="group" aria-label="Filtrar questões" style={{ alignSelf: 'flex-start' }}>
          {[['all', 'Todas'], ['pending', 'Pendentes'], ['flagged', 'Marcadas']].map(([v, l]) => <button key={v} className="qb-seg__opt" aria-pressed={filter === v} onClick={() => onFilter(v)}>{l}</button>)}
        </div>
      )}
      <div className="qb-s-678d891c">
        {visible.map(it => (
          <button key={it.i} className={'qb-qnav' + (it.answer ? ' is-answered' : '') + (it.i === current ? ' is-current' : '') + (it.flagged ? ' is-flagged' : '')} aria-current={it.i === current ? 'step' : undefined}
            aria-label={'Questão ' + (it.i + 1) + ': ' + (it.answer === 'C' ? 'Certo' : it.answer === 'E' ? 'Errado' : it.answer === 'B' ? 'em branco' : 'pendente') + (it.flagged ? ', marcada para revisão' : '')} onClick={() => onGo && onGo(it.i)}>
            {it.i + 1}{it.answer && <span style={{ position: 'absolute', bottom: 2, left: 0, right: 0, font: '600 12px/1 var(--font-mono)', color: it.answer === 'B' ? 'var(--state-no-evidence)' : 'var(--text-accent)' }}>{it.answer}</span>}
          </button>
        ))}
      </div>
      <span className="qb-s-32f54345">
        <span>C/E = resposta · B = em branco</span><span className="qb-s-5fda8048"><span className="qb-s-063d5052" />marcada para revisão</span>
      </span>
    </nav>
  );
}
