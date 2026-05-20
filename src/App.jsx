import React, { useState } from 'react';
import HomeBank from './screens/HomeBank';
import Emprestimos from './screens/Emprestimos';
import ValezinhoIntro from './screens/ValezinhoIntro';
import GrupoZonta from './screens/GrupoZonta';
import TermosConsentimento from './screens/TermosConsentimento';
import EscolhaValor from './screens/EscolhaValor';
import ResumoProposta from './screens/ResumoProposta';
import Aguardando from './screens/Aguardando';
import Aprovado from './screens/Aprovado';
import { SLIDER_MIN, SLIDER_MAX } from './utils/loanCalc';

const SCREENS = {
  home: HomeBank,
  emprestimos: Emprestimos,
  'valezinho-intro': ValezinhoIntro,
  'grupo-zonta': GrupoZonta,
  termos: TermosConsentimento,
  slider: EscolhaValor,
  resumo: ResumoProposta,
  aguardando: Aguardando,
  aprovado: Aprovado,
};

const FLOW_LABELS = [
  { id: 'home', label: 'Home' },
  { id: 'emprestimos', label: 'Empréstimos' },
  { id: 'valezinho-intro', label: 'Valezinho' },
  { id: 'grupo-zonta', label: 'Empresa' },
  { id: 'termos', label: 'Termos' },
  { id: 'slider', label: 'Valor' },
  { id: 'resumo', label: 'Resumo' },
  { id: 'aguardando', label: 'Análise' },
  { id: 'aprovado', label: 'Aprovado' },
];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [history, setHistory] = useState(['home']);
  const [loanValue, setLoanValue] = useState(250);

  const navigate = (to) => {
    setScreen(to);
    setHistory(h => [...h, to]);
  };

  const Screen = SCREENS[screen] || HomeBank;
  const screenProps = {
    onNavigate: navigate,
    loanValue,
    setLoanValue,
    sliderMin: SLIDER_MIN,
    sliderMax: SLIDER_MAX,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, width: '100%', maxWidth: 520 }}>
      <div className="phone-frame">
        <div className="phone-screen">
          <Screen {...screenProps} />
        </div>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.07)', borderRadius: 16,
        padding: '12px 20px', display: 'flex', alignItems: 'center',
        backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)',
        flexWrap: 'wrap', justifyContent: 'center', gap: 4, maxWidth: '100%',
      }}>
        {FLOW_LABELS.map((s, i) => (
          <React.Fragment key={s.id}>
            <button
              onClick={() => navigate(s.id)}
              style={{
                background: screen === s.id ? '#0046CD' : 'rgba(255,255,255,0.1)',
                border: 'none', borderRadius: 8, padding: '6px 10px',
                color: screen === s.id ? 'white' : 'rgba(255,255,255,0.5)',
                fontSize: 11, fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Montserrat, sans-serif',
                transition: 'all 0.2s',
              }}
            >
              {i + 1}. {s.label}
            </button>
            {i < FLOW_LABELS.length - 1 && (
              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 12, margin: '0 2px' }}>›</span>
            )}
          </React.Fragment>
        ))}
      </div>

      <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, textAlign: 'center', padding: '0 16px' }}>
        Clique nas telas acima para navegar direto entre elas
      </p>
    </div>
  );
}
