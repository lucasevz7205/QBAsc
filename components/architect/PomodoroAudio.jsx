import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { Button } from '../core/Button.jsx';

function fmt(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }

export function PomodoroAudio({ focusMin = 25, breakMin = 5, style }) {
  const [phase, setPhase] = React.useState('foco');
  const [left, setLeft] = React.useState(focusMin * 60);
  const [run, setRun] = React.useState(false);
  const [done, setDone] = React.useState(0);
  const [audio, setAudio] = React.useState(false);
  const [vol, setVol] = React.useState(40);
  const [kind, setKind] = React.useState('ruido');
  React.useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setLeft(l => {
      if (l > 1) return l - 1;
      if (phase === 'foco') { setDone(d => d + 1); setPhase('pausa'); return breakMin * 60; }
      setPhase('foco'); return focusMin * 60;
    }), 1000);
    return () => clearInterval(t);
  }, [run, phase]);
  const total = (phase === 'foco' ? focusMin : breakMin) * 60;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16, ...style }}>
      <section className="qb-panel qb-panel--sunken" style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }} aria-label="Pomodoro">
        <span className="qb-overline" style={{ color: phase === 'foco' ? 'var(--text-accent)' : 'var(--state-correct)' }}>{phase === 'foco' ? 'Foco' : 'Pausa'} · ciclo {done + 1}</span>
        <span role="timer" aria-label={'Tempo restante ' + fmt(left)} className="qb-s-4b745716">{fmt(left)}</span>
        <div className="qb-s-0ffde8a2"><div style={{ width: (1 - left / total) * 100 + '%', height: '100%', borderRadius: 999, background: phase === 'foco' ? 'var(--accent-hero)' : 'var(--state-correct)' }} /></div>
        <div className="qb-row-8">
          <Button icon={run ? 'pause' : 'play'} onClick={() => setRun(r => !r)}>{run ? 'Pausar' : 'Iniciar'}</Button>
          <Button variant="secondary" icon="rotate-ccw" onClick={() => { setRun(false); setPhase('foco'); setLeft(focusMin * 60); }}>Reiniciar</Button>
          <Button variant="ghost" icon="skip-forward" onClick={() => { setPhase(p => p === 'foco' ? 'pausa' : 'foco'); setLeft((phase === 'foco' ? breakMin : focusMin) * 60); }}>Pular</Button>
        </div>
        <span className="qb-s-7a8ed67c">{done} blocos de foco concluídos · {focusMin}/{breakMin} min</span>
      </section>
      <section className="qb-panel qb-panel--sunken" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Áudio de fundo">
        <span className="qb-overline" style={{ color: 'var(--text-accent)' }}>Áudio Alfa · fundo sonoro</span>
        <div className="qb-s-0f1bad6c">
          <Button variant={audio ? 'primary' : 'secondary'} icon={audio ? 'pause' : 'headphones'} onClick={() => setAudio(a => !a)}>{audio ? 'Pausar áudio' : 'Tocar áudio'}</Button>
          <span role="status" className="qb-s-09c9e199">{audio ? 'Tocando (simulação — sem som nesta demo)' : 'Parado'}</span>
        </div>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, font: '500 13px/1 var(--font-body)', color: 'var(--text-secondary)' }}>Tipo
          <select className="qb-select" value={kind} onChange={e => setKind(e.target.value)}><option value="ruido">Ruído marrom</option><option value="chuva">Chuva</option><option value="binaural">Tons binaurais (requer fones)</option></select>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, font: '500 13px/1 var(--font-body)', color: 'var(--text-secondary)' }}><Icon name={vol ? 'volume-2' : 'volume-x'} size={18} />Volume
          <input type="range" min="0" max="100" value={vol} onChange={e => setVol(+e.target.value)} style={{ flex: 1, accentColor: 'var(--accent)' }} aria-label="Volume" /><span className="qb-s-61711fd4">{vol}</span>
        </label>
        <p className="qb-s-4b3c31b4">Recurso de conforto sonoro. Não há garantia de benefício cognitivo, de concentração ou médico.</p>
      </section>
    </div>
  );
}
