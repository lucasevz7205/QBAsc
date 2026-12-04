import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { IconButton } from '../core/IconButton.jsx';
import { Badge } from '../core/Badge.jsx';

const CONF = [['baixa', 'Baixa'], ['media', 'Média'], ['alta', 'Alta']];

export function QuestionCard({ code, board = 'CEBRASPE', year, exam, tags = [], statement, context, answer = null, onAnswer, confidence = null, onConfidence, showConfidence = true, answerKey = null, conceptLink, bookmarked = false, onBookmark, style }) {
  const revealed = answerKey != null;
  const choice = (k, label) => {
    let cls = 'qb-choice';
    let status = null;
    if (revealed) {
      if (k === answerKey) { cls += ' is-correct'; status = answer === k ? 'Sua resposta · correta' : 'Gabarito'; }
      else if (k === answer) { cls += ' is-incorrect'; status = 'Sua resposta · incorreta'; }
    }
    return (
      <button key={k} className={cls} aria-pressed={!revealed && answer === k} disabled={revealed} onClick={() => onAnswer && onAnswer(k)}>
        <span className="qb-choice__key" style={revealed && k === answerKey ? { color: 'var(--state-correct)' } : revealed && k === answer ? { color: 'var(--state-incorrect)' } : null}>{k}</span>
        <span className="qb-s-7e77099a">
          <span>{label}</span>
          {status && <span style={{ font: '500 12px/1.2 var(--font-body)', color: k === answerKey ? 'var(--state-correct)' : 'var(--state-incorrect)', display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name={k === answerKey ? 'circle-check' : 'circle-x'} size={13} strokeWidth={2} />{status}</span>}
        </span>
      </button>
    );
  };
  return (
    <article className="qb-panel" style={{ padding: 'clamp(20px,3vw,32px)', display: 'flex', flexDirection: 'column', gap: 20, ...style }} aria-label={`Questão ${code || ''}`}>
      <header className="qb-s-ad68523c">
        {code && <span className="qb-s-12a5bb43">{code}</span>}
        <Badge tone="gold" icon={null}>{[board, year].filter(Boolean).join(' · ')}</Badge>
        {tags.map(t => <Badge key={t} tone="neutral" icon={null}>{t}</Badge>)}
        <span className="qb-flex-1" />
        {onBookmark && <IconButton icon="bookmark" label={bookmarked ? 'Remover da revisão' : 'Marcar para revisão'} pressed={bookmarked} size="sm" onClick={onBookmark} />}
      </header>
      {exam && <span className="qb-s-e5bcc6b0">{exam}</span>}
      {context && <div className="qb-s-a63ae283">{context}</div>}
      <p className="qb-s-e2b02c1b">{statement}</p>
      <div className="qb-col-10">
        <span className="qb-s-2444d06b">Julgue o item.</span>
        <div role="group" aria-label="Resposta" className="qb-s-6bd1602c">
          {choice('C', 'Certo')}{choice('E', 'Errado')}
        </div>
      </div>
      {showConfidence && answer && !revealed && (
        <div className="qb-s-1785739d">
          <span className="qb-s-b3b94992">Sua confiança</span>
          <div className="qb-seg" role="group" aria-label="Confiança">
            {CONF.map(([v, l]) => <button key={v} className="qb-seg__opt" aria-pressed={confidence === v} onClick={() => onConfidence && onConfidence(v)}>{l}</button>)}
          </div>
        </div>
      )}
      {revealed && (
        <div className="qb-s-fdd09ab8">
          <Badge tone={answer === answerKey ? 'correct' : 'incorrect'}>{answer === answerKey ? 'Você acertou' : 'Você errou'}</Badge>
          {confidence && <span className="qb-t-13c-muted">Confiança: {CONF.find(c => c[0] === confidence)[1].toLowerCase()}</span>}
          <span className="qb-flex-1" />
          {conceptLink && <button className="qb-linkbtn" onClick={conceptLink.onClick}><Icon name="network" size={16} />{conceptLink.label}</button>}
        </div>
      )}
    </article>
  );
}
