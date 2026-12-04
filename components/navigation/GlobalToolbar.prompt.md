Row of small chips for global, secondary controls — sits above MainNav, right-aligned.

```jsx
<GlobalToolbar sync={sync} onSync={retry} focusMode={focus} onFocusMode={setFocus}
  background={bg} onBackground={setBg} theme={theme} onTheme={setTheme}
  tools={[{ id: 'pomodoro', label: 'Pomodoro', icon: 'timer' }, { id: 'scanner', label: 'Scanner', icon: 'scan-line' }]}
  onTool={openTool} collapsed={collapsed} onCollapse={() => setCollapsed(c => !c)} onArchitect={openArchitect} />
```

- Sync is a status (icon + text), never a primary action; a retry chip appears only when offline.
- Fundo and Tema live inside Preferências (radio menu items). There is no "Topo" control — use Modo foco for a compact header.
- Only pass a handler when the behaviour exists; chips without handlers are not rendered. Menus: ↑/↓ move, Esc closes and restores focus.
- Tema is the student's choice: `dark` (default, "Escuro"), `light` ("Claro") or `contrast` ("Alto contraste"). Put the value in `data-qb-theme` on a root element and persist it; never switch by `prefers-color-scheme`.
- Inside the light theme, brand art (BrandHeader, welcome) stays navy through the `.qb-ink` class.
