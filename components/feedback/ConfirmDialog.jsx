import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { Button } from '../core/Button.jsx';

export function ConfirmDialog({ open, title, description, confirmLabel = 'Confirmar', cancelLabel = 'Cancelar', tone = 'default', onConfirm, onCancel, children }) {
  const cancelRef = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    cancelRef.current && cancelRef.current.focus();
    const k = e => { if (e.key === 'Escape') { e.stopPropagation(); onCancel && onCancel(); } };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [open]);
  if (!open) return null;
  return (
    <div className="qb-s-576bc67b">
      <div onClick={onCancel} aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'color-mix(in srgb,var(--scrim-ink) 65%,transparent)' }} />
      <div role="alertdialog" aria-modal="true" aria-labelledby="qb-confirm-title" className="qb-panel qb-panel--ornate" style={{ position: 'relative', width: 'min(440px,100%)', padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="qb-s-d2bee882">
          <span style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid ' + (tone === 'danger' ? 'var(--state-incorrect)' : 'var(--border-accent)'), color: tone === 'danger' ? 'var(--state-incorrect)' : 'var(--text-accent)' }}><Icon name={tone === 'danger' ? 'trash-2' : 'circle-help'} size={18} /></span>
          <div className="qb-col-6">
            <h2 id="qb-confirm-title" className="qb-s-578233d7">{title}</h2>
            {description && <p className="qb-s-8db2dce6">{description}</p>}
          </div>
        </div>
        {children}
        <div className="qb-s-d05615a7">
          <button ref={cancelRef} className="qb-btn qb-btn--secondary" onClick={onCancel}>{cancelLabel}</button>
          <Button variant={tone === 'danger' ? 'crimson' : 'primary'} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
