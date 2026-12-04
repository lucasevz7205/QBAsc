import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { IconButton } from '../core/IconButton.jsx';
import { Badge } from '../core/Badge.jsx';
import { Button } from '../core/Button.jsx';

function Section({ title, icon, children }) {
  return (
    <section className="qb-col-10">
      <h3 className="qb-s-9ddc3d84"><Icon name={icon} size={16} />{title}</h3>
      {children}
    </section>
  );
}

export function FeedbackDrawer({ open = true, mode = 'drawer', onClose, result, answerKey, explanation, legalBasis, trap, concept, onOpenConcept, onFlashcards, style }) {
  const [showTrap, setShowTrap] = React.useState(result === 'incorrect');
  React.useEffect(() => { setShowTrap(result === 'incorrect'); }, [result]);
  React.useEffect(() => {
    if (!open || mode === 'inline' || !onClose) return;
    const k = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, mode, onClose]);
  if (!open) return null;
  const body = (
    <div className="qb-s-41f7b807">
      <div className="qb-s-f3e4fa72">
        <span className="qb-s-b42f8df3" aria-hidden="true">{answerKey}</span>
        <div className="qb-s-1466881e">
          <span className="qb-s-99f9973a">Gabarito: {answerKey === 'C' ? 'Certo' : 'Errado'}</span>
          {result && <Badge tone={result}>{result === 'correct' ? 'Você acertou' : 'Você errou'}</Badge>}
        </div>
      </div>
      {explanation && (
        <Section title="Fundamento" icon="scale">
          <p className="qb-s-6f67fb34">{explanation}</p>
          {legalBasis && <span className="qb-s-ab19d074">{legalBasis}</span>}
        </Section>
      )}
      {trap && (
        <Section title="Mecanismo da pegadinha" icon="shield-alert">
          {showTrap ? (
            <div className="qb-s-ed7ebee3">
              <span className="qb-t-15-strong">{trap.name}</span>
              <span className="qb-s-5d32f247">{trap.description}</span>
            </div>
          ) : <button className="qb-linkbtn" onClick={() => setShowTrap(true)}><Icon name="chevron-down" size={16} />Ver como o item tenta induzir ao erro</button>}
        </Section>
      )}
      {concept && (
        <Section title="Conceito no mapa" icon="network">
          <div className="qb-s-c9e8f9e7">
            {concept.path.map((p, i) => <React.Fragment key={i}>{i > 0 && <Icon name="chevron-right" size={14} />}<span style={i === concept.path.length - 1 ? { color: 'var(--text-primary)', fontWeight: 500 } : null}>{p}</span></React.Fragment>)}
          </div>
          <div className="qb-s-33a1b8be">
            <Button variant="secondary" size="sm" icon="locate-fixed" onClick={onOpenConcept}>Abrir nó exato</Button>
            {onFlashcards && <Button variant="ghost" size="sm" icon="layers" onClick={onFlashcards}>Criar flashcard</Button>}
          </div>
        </Section>
      )}
    </div>
  );
  if (mode === 'inline') return <div className="qb-panel" style={{ display: 'flex', flexDirection: 'column', ...style }}>{body}</div>;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 'var(--z-drawer)', display: 'flex', justifyContent: 'flex-end', ...style }}>
      <div onClick={onClose} aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'color-mix(in srgb,var(--scrim-ink) 55%,transparent)' }} />
      <aside role="dialog" aria-label="Correção da questão" className="qb-s-da894d7c">
        <div className="qb-s-cbdba88a">
          <span className="qb-overline">Correção</span>
          {onClose && <IconButton icon="x" label="Fechar correção" onClick={onClose} />}
        </div>
        {body}
      </aside>
    </div>
  );
}
