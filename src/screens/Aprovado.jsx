import React, { useState } from 'react';
import { StatusBar, NavHeader, screenStyle } from '../components/Shared';

export default function Aprovado({ onNavigate }) {
  const [signed, setSigned] = useState(false);

  if (!signed) {
    return (
      <div style={screenStyle}>
        <StatusBar />
        <NavHeader title="Valezinho" onBack={() => onNavigate('resumo')} />

        {/* Success header */}
        <div style={{ textAlign: 'center', padding: '20px 24px 0' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', background: '#E8F5E8',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M8 20L16 28L32 12" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ display: 'inline-block', background: '#E8F5E8', borderRadius: 20, padding: '4px 16px', marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#16A34A' }}>✓ Você é elegível!</span>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, color: '#002868', letterSpacing: '-0.24px', marginBottom: 8 }}>
            Parabéns, Arthur!
          </h2>
          <p style={{ fontSize: 14, color: '#4B5767', lineHeight: 1.5 }}>
            Sua solicitação foi aprovada. Agora assine o contrato para receber R$ 300,00 na sua conta.
          </p>
        </div>

        {/* Contract summary card */}
        <div style={{ margin: '20px 16px', background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 4px 10px rgba(0,70,205,0.1)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#002868', marginBottom: 16 }}>Resumo do contrato</h3>
          {[
            { label: 'Valor aprovado', value: 'R$ 300,00', color: '#0046CD' },
            { label: 'Empresa', value: 'Condor' },
            { label: 'Valor a pagar', value: 'R$ 325,00' },
            { label: 'Data do débito', value: '05/12/2026' },
            { label: 'Taxa do contrato', value: '2,63% ao mês' },
          ].map((f, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f0f0f0' }}>
              <span style={{ fontSize: 13, color: '#4B5767', fontWeight: 500 }}>{f.label}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: f.color || '#002868' }}>{f.value}</span>
            </div>
          ))}
        </div>

        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button
            onClick={() => setSigned(true)}
            style={{ height: 48, background: '#0046CD', border: 'none', borderRadius: 8, color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,70,205,0.4)' }}
          >
            ✍️  Assinar contrato
          </button>
          <button
            onClick={() => onNavigate('resumo')}
            style={{ height: 44, background: 'transparent', border: '1.5px solid #0046CD', borderRadius: 8, color: '#0046CD', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
          >
            Revisar
          </button>
        </div>
      </div>
    );
  }

  // Signed state - success!
  return (
    <div style={{ ...screenStyle, background: '#002868', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 32 }}>
      <div style={{
        width: 100, height: 100, borderRadius: '50%',
        background: 'rgba(255,255,255,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 24,
      }}>
        <span style={{ fontSize: 48 }}>🎉</span>
      </div>

      <h1 style={{ fontSize: 28, fontWeight: 800, color: 'white', marginBottom: 12, lineHeight: 1.2 }}>
        Contrato assinado!
      </h1>
      <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: 12 }}>
        Seu Valezinho foi aprovado.
      </p>
      <p style={{ fontSize: 36, fontWeight: 800, color: '#4CEBFF', marginBottom: 8 }}>R$ 300,00</p>
      <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 32 }}>
        Será creditado em até 1 dia útil na sua conta Z-ON.
      </p>

      <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '16px 20px', width: '100%', marginBottom: 32, textAlign: 'left' }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Débito automático em</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>05/12/2026 – 5º dia útil</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>Valor: R$ 325,00</div>
      </div>

      <button
        onClick={() => onNavigate('home')}
        style={{ width: '100%', height: 52, background: '#0046CD', border: 'none', borderRadius: 12, color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
      >
        Voltar para o início
      </button>
    </div>
  );
}
