import React, { useState, useEffect } from 'react';
import { StatusBar, NavHeader, screenStyle, cardStyle, AnimatedValue, DropdownIcon } from '../components/Shared';
import {
  SLIDER_MIN, SLIDER_MAX, SLIDER_STEP,
  formatCurrency, calcLoanSummary, sliderPercent,
} from '../utils/loanCalc';

const EMPRESAS = ['Condor', 'Auto Posto', 'Hipermais'];

export default function ResumoProposta({
  onNavigate,
  loanValue,
  setLoanValue,
  sliderMin = SLIDER_MIN,
  sliderMax = SLIDER_MAX,
}) {
  const [empresa, setEmpresa] = useState('Condor');
  const [empresaOpen, setEmpresaOpen] = useState(false);
  const [highlightTax, setHighlightTax] = useState(false);

  const summary = calcLoanSummary(loanValue);
  const pct = sliderPercent(loanValue);

  useEffect(() => {
    setHighlightTax(true);
    const timer = setTimeout(() => setHighlightTax(false), 350);
    return () => clearTimeout(timer);
  }, [loanValue]);

  const fields = [
    { label: 'Valor solicitado', value: `R$ ${formatCurrency(summary.valorSolicitado)}`, key: 'valor', dynamic: true },
    { label: 'Valor a pagar', value: `R$ ${formatCurrency(summary.valorPagar)}`, key: 'pagar', dynamic: true },
    { label: 'Data do débito', value: '05/12/2026', key: 'data' },
  ];

  const taxFields = [
    { label: 'IOF (Imposto sobre Operações Financeiras)', value: `R$ ${formatCurrency(summary.iof)}`, key: 'iof', dynamic: true },
    { label: 'Taxa do contrato', value: summary.taxRateLabel, key: 'taxa', dynamic: true },
  ];

  return (
    <div style={{ ...screenStyle, overflowY: 'auto' }}>
      <StatusBar />
      <NavHeader title="Validação" onBack={() => onNavigate('slider')} onHelp={() => {}} />

      <div style={{
        ...cardStyle,
        margin: '12px auto 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}>
        <div>
          <h2 style={{ fontSize: 'clamp(18px, 5vw, 22px)', fontWeight: 700, color: '#002868', letterSpacing: '-0.24px', lineHeight: 1.4, marginBottom: 12 }}>
            Quer antecipar um valor e pagar depois?
          </h2>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: '#737373' }}>R$</span>
            <span style={{ fontSize: 'clamp(24px, 7vw, 30px)', fontWeight: 700, color: '#0046CD' }}>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#002868', marginTop: 12 }}>
              <div><div style={{ fontWeight: 500, color: '#888' }}>Min:</div><div style={{ fontWeight: 700 }}>R$ {sliderMin}</div></div>
              <div style={{ textAlign: 'right' }}><div style={{ fontWeight: 500, color: '#888' }}>Máx:</div><div style={{ fontWeight: 700 }}>R$ {sliderMax}</div></div>
            </div>
          </div>
          <p style={{ fontSize: 14, color: '#4B5767', lineHeight: 1.5, marginTop: 10 }}>
            Escolha o valor que deseja contratar. O pagamento será debitado automaticamente da sua conta na data informada.
          </p>
        </div>

        <div className="credit-summary-enter" style={{ animationDelay: '0.15s' }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#002868', letterSpacing: '-0.18px', marginBottom: 12 }}>Resumo do crédito</h3>

          {/* Empresas dropdown */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: '#4B5767', marginBottom: 2 }}>Empresas</div>
            <button
              type="button"
              onClick={() => setEmpresaOpen(open => !open)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontFamily: 'Montserrat, sans-serif',
              }}
            >
              <span style={{ fontSize: 16, fontWeight: 600, color: '#002868', letterSpacing: '-0.16px' }}>{empresa}</span>
              <DropdownIcon open={empresaOpen} />
            </button>
            {empresaOpen && (
              <div style={{
                marginTop: 8,
                background: '#F5F8FF',
                borderRadius: 8,
                border: '1px solid #DDE3FB',
                overflow: 'hidden',
              }}>
                {EMPRESAS.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setEmpresa(item);
                      setEmpresaOpen(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'block',
                      textAlign: 'left',
                      padding: '12px 14px',
                      background: empresa === item ? '#E5EEFF' : 'transparent',
                      border: 'none',
                      borderBottom: index < EMPRESAS.length - 1 ? '1px solid #DDE3FB' : 'none',
                      fontFamily: 'Montserrat, sans-serif',
                      fontSize: 15,
                      fontWeight: empresa === item ? 600 : 500,
                      color: '#002868',
                      cursor: 'pointer',
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
            <div style={{ height: 1, background: '#DAE1E9', marginTop: 8 }} />
          </div>

          {fields.map((f) => (
            <div key={f.key} className={`resumo-field${f.dynamic && highlightTax ? ' highlight' : ''}`} style={{ marginBottom: 12, padding: f.dynamic ? '4px 6px' : 0 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#4B5767', marginBottom: 2 }}>{f.label}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: '#002868', letterSpacing: '-0.16px' }}>
                  {f.dynamic ? <AnimatedValue value={f.value} /> : f.value}
                </span>
              </div>
              <div style={{ height: 1, background: '#DAE1E9', marginTop: 8 }} />
            </div>
          ))}
        </div>

        <div className="credit-summary-enter" style={{ animationDelay: '0.3s' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: '#002868', letterSpacing: '-0.64px', marginBottom: 12 }}>Detalhamento de taxas</h3>
          {taxFields.map((f) => (
            <div key={f.key} className={`resumo-field${highlightTax ? ' highlight' : ''}`} style={{ marginBottom: 12, padding: '4px 6px' }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#4B5767', marginBottom: 2 }}>{f.label}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: '#002868' }}>
                  <AnimatedValue value={f.value} />
                </span>
              </div>
              <div style={{ height: 1, background: '#DAE1E9', marginTop: 8 }} />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button
            onClick={() => onNavigate('aguardando')}
            style={{ height: 44, background: '#0046CD', border: 'none', borderRadius: 8, color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
          >
            Contratar agora
          </button>
          <button
            onClick={() => onNavigate('emprestimos')}
            style={{ height: 44, background: 'transparent', border: '1.5px solid #0046CD', borderRadius: 8, color: '#0046CD', fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
          >
            Cancelar
          </button>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </div>
  );
}
