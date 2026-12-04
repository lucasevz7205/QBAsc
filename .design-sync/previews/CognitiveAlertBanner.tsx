import React from 'react';
import { CognitiveAlertBanner } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Avisos factuais: dizem o que foi observado, sem diagnosticar o estudante.
export function Tones() {
  return (
    <Col>
      <CognitiveAlertBanner tone="fatigue" title="52 minutos sem pausa">Uma pausa curta pode ajudar a manter a precisão.</CognitiveAlertBanner>
      <CognitiveAlertBanner tone="trap" title="Pegadinha recorrente">Três erros neste assunto envolveram a troca de conceitos parecidos.</CognitiveAlertBanner>
      <CognitiveAlertBanner tone="info" title="Demonstração">Intervalos ilustrativos, não calculados a partir do seu histórico.</CognitiveAlertBanner>
    </Col>
  );
}
