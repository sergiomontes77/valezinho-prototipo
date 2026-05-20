import React, { useEffect, useState } from 'react';
import { StatusBar, screenStyle } from '../components/Shared';

export default function Aguardando({ onNavigate }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(s => {
        if (s >= 3) {
          clearInterval(timer);
          onNavigate('aprovado');
          return s;
        }
        return s + 1;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [onNavigate]);

  const steps = [
    'Verificando seus dados',
    'Consultando elegibilidade',
    'Processando solicitação',
  ];

  return (
    <div style={{ ...screenStyle, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
      <StatusBar />

      {/* Z-ON logo placeholder */}
      <div style={{ textAlign: 'center', marginTop: -40 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#0046CD', letterSpacing: 2, marginBottom: 32 }}>Z-ON CONTA DIGITAL</div>

        {/* Spinner */}
        <div style={{
          width: 72, height: 72,
          border: '5px solid #DDE3FB',
          borderTopColor: '#0046CD',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 32px',
        }} />

        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#002868', marginBottom: 8 }}>
          Aguardando análise
        </h2>
        <p style={{ fontSize: 14, color: '#4B5767', lineHeight: 1.5, maxWidth: 260, textAlign: 'center' }}>
          Estamos verificando sua elegibilidade para o Valezinho
        </p>
      </div>

      {/* Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 280 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
              background: i < seconds ? '#0046CD' : '#DDE3FB',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.5s',
            }}>
              {i < seconds
                ? <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5L5.5 9L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                : <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#A3A3A3' }} />
              }
            </div>
            <span style={{ fontSize: 14, fontWeight: 500, color: i < seconds ? '#002868' : '#A3A3A3', transition: 'color 0.5s' }}>{s}</span>
          </div>
        ))}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
