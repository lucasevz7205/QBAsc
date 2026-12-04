import React from 'react';
import { GlobalToolbar } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Barra de ferramentas global: estado de sincronização, modo foco e preferências de fundo e tema.
export function Default() {
  return (
    <Wrap>
      <GlobalToolbar sync="ok" background="dynamic" theme="dark" focusMode={false} onSync={() => {}} onBackground={() => {}} onTheme={() => {}} onFocusMode={() => {}} />
    </Wrap>
  );
}

// Estado de sincronização pendente e modo foco ativo.
export function SyncingFocus() {
  return (
    <Wrap>
      <GlobalToolbar sync="syncing" background="static" theme="contrast" focusMode onSync={() => {}} onBackground={() => {}} onTheme={() => {}} onFocusMode={() => {}} />
    </Wrap>
  );
}
