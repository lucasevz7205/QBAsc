(() => {
const { BrandHeader } = window.QuebrandoABancaDesignSystem_3e4054;

const QB_NAV = [
  { id: 'dashboard', label: 'Início', icon: 'house' },
  { id: 'questions', label: 'Questões', icon: 'list-checks' },
  { id: 'map', label: 'Mapas', icon: 'network' },
  { id: 'flashcards', label: 'Flashcards', icon: 'layers' },
  { id: 'tutor', label: 'Tutor', icon: 'message-circle' },
];

const QB_THEMES = [
  { id: 'dark', label: 'Escuro' },
  { id: 'light', label: 'Claro' },
];

function AppShell({ active, onNavigate, onProfile, children, wide, theme = 'dark', onTheme }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 16px 0', maxWidth: 1312, width: '100%', margin: '0 auto' }}>
        <BrandHeader items={QB_NAV} activeId={active} onNavigate={onNavigate} notifications={1} user={window.QB_DATA.user} onStats={() => onNavigate('dashboard')} onProfile={onProfile} />
        {onTheme && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
            <div className="qb-seg" role="group" aria-label="Tema">
              {QB_THEMES.map(t => (
                <button key={t.id} type="button" className="qb-seg__opt" aria-pressed={theme === t.id} onClick={() => onTheme(t.id)}>{t.label}</button>
              ))}
            </div>
          </div>
        )}
      </div>
      <main style={{ flex: 1, width: '100%', maxWidth: wide ? 1312 : 1272, margin: '0 auto', padding: '24px 16px 48px' }}>{children}</main>
    </div>
  );
}

Object.assign(window, { AppShell, QB_NAV });
})();
