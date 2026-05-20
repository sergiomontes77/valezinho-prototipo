import React from 'react';
import { StatusBar, NavHeader, screenStyle, cardStyle, AnimatedValue } from '../components/Shared';
import { SLIDER_MIN, SLIDER_MAX, SLIDER_STEP, formatCurrency, sliderPercent } from '../utils/loanCalc';

export default function EscolhaValor({ onNavigate, loanValue, setLoanValue, sliderMin = SLIDER_MIN, sliderMax = SLIDER_MAX }) {
  const pct = sliderPercent(loanValue);

  return (
    <div style={{ ...screenStyle, overflowY: 'auto' }}>
      <StatusBar />
      <NavHeader title="Validação" onBack={() => onNavigate('termos')} onHelp={() => {}} />

      <div style={{
        ...cardStyle,
        margin: '12px auto 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}>
        <h2 style={{ fontSize: 'clamp(18px, 5vw, 24px)', fontWeight: 700, color: '#002868', letterSpacing: '-0.24px', lineHeight: 1.4 }}>
          Quer antecipar um valor e pagar depois?
        </h2>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, justifyContent: 'center', padding: '8px 0' }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: '#737373', fontFamily: 'Montserrat, sans-serif' }}>R$</span>
          <span style={{ fontSize: 'clamp(28px, 8vw, 36px)', fontWeight: 700, color: '#0046CD', fontFamily: 'Montserrat, sans-serif', letterSpacing: '-1px' }}>
            <AnimatedValue value={formatCurrency(loanValue)} />
          </span>
        </div>

        <div style={{ padding: '0 4px' }}>
          <input
            type="range"
            className="slider-smooth"
            min={sliderMin}
            max={sliderMax}
            step={SLIDER_STEP}
            value={loanValue}
            onChange={e => setLoanValue(Number(e.target.value))}
            style={{
              width: '100%', height: 6, borderRadius: 3, outline: 'none', cursor: 'pointer',
              WebkitAppearance: 'none', appearance: 'none',
              background: `linear-gradient(to right, #0046CD ${pct}%, #DDE3FB ${pct}%)`,
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 500, color: '#002868' }}>Min:</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#002868' }}>R$ {sliderMin}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, fontWeight: 500, color: '#002868' }}>Máx:</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#002868' }}>R$ {sliderMax}</div>
            </div>
          </div>
        </div>

        <p style={{ fontSize: 15, fontWeight: 500, color: '#4B5767', lineHeight: 1.5 }}>
          Escolha o valor que deseja contratar. O pagamento será debitado automaticamente da sua conta na data informada.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
          <button
            onClick={() => onNavigate('resumo')}
            style={{ height: 44, background: '#0046CD', border: 'none', borderRadius: 8, color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
          >
            Simular
          </button>
          <button
            onClick={() => onNavigate('emprestimos')}
            style={{ height: 44, background: 'transparent', border: '1.5px solid #0046CD', borderRadius: 8, color: '#0046CD', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
