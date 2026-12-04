import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { IconButton } from '../core/IconButton.jsx';
import { Badge } from '../core/Badge.jsx';
import { Button } from '../core/Button.jsx';

const H = ({ children }) => <h3 className="qb-overline" style={{ color: 'var(--text-accent)' }}>{children}</h3>;

export function ConceptPanel({ title, path = [], mastery, summary, example, connections = [], sources = [], onNavigate, onReview, reviewCount, returnTo, onReturn, onClose, style }) {
  const tone = mastery && mastery.state;
  return (
    <aside className="qb-panel" aria-label={`Conceito: ${title}`} style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', ...style }}>
      {returnTo && (
        <button onClick={onReturn} className="qb-navlink" style={{ height: 44, borderRadius: 0, justifyContent: 'flex-start', padding: '0 20px', borderBottom: '1px solid var(--divider)', background: 'color-mix(in srgb,var(--accent-hero) 6%,transparent)', color: 'var(--accent-hero)', width: '100%' }}>
          <Icon name="corner-up-left" size={16} />Voltar à {returnTo}
        </button>
      )}
      <div className="qb-s-1eb57e87">
        <header className="qb-col-10">
          <div className="qb-s-44777c22">
            <div className="qb-s-886684d7">
              {path.map((p, i) => <React.Fragment key={i}>{i > 0 && <Icon name="chevron-right" size={13} />}<span>{p}</span></React.Fragment>)}
            </div>
            {onClose && <IconButton icon="x" label="Fechar painel" size="sm" onClick={onClose} />}
          </div>
          <h2 className="qb-s-f1bd61c5">{title}</h2>
          {mastery && <div><Badge tone={tone === 'progress' ? 'attention' : tone}>{mastery.text}</Badge></div>}
        </header>
        {summary && <section className="qb-col-8"><H>Resumo</H><p className="qb-s-b23e4cd9">{summary}</p></section>}
        {example && <section className="qb-col-8"><H>Exemplo</H><div className="qb-s-b2fa2cf1">{example}</div></section>}
        {connections.length > 0 && (
          <section className="qb-col-8"><H>Conexões</H>
            <div className="qb-wrap-8">
              {connections.map(c => <button key={c.id} className="qb-chip" onClick={() => onNavigate && onNavigate(c.id)}>{c.relation && <span className="qb-text-muted">{c.relation}</span>}{c.label}<Icon name="arrow-right" size={14} /></button>)}
            </div>
          </section>
        )}
        {onReview && (
          <section className="qb-col-10"><H>Revisão ativa</H>
            <Button variant="secondary" icon="layers" onClick={onReview} fullWidth>{reviewCount ? `Revisar ${reviewCount} flashcards deste conceito` : 'Revisar este conceito'}</Button>
          </section>
        )}
        {sources.length > 0 && (
          <section className="qb-col-8"><H>Fontes</H>
            <ul className="qb-s-291fa3f9">
              {sources.map((s, i) => <li key={i} className="qb-s-a1f9d2f6"><Icon name="file-text" size={14} style={{ marginTop: 2 }} />{s}</li>)}
            </ul>
          </section>
        )}
      </div>
    </aside>
  );
}
