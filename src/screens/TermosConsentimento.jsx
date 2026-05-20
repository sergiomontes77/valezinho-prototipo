import React, { useState } from 'react';
import { StatusBar, NavHeader, screenStyle } from '../components/Shared';

export default function TermosConsentimento({ onNavigate }) {
  const [accepted, setAccepted] = useState(false);

  return (
    <div style={screenStyle}>
      <StatusBar />
      <NavHeader title="Validação" onBack={() => onNavigate('grupo-zonta')} />

      {/* Card */}
      <div style={{
        position: 'absolute', top: 118, left: '50%', transform: 'translateX(-50%)',
        width: 342, background: 'white', borderRadius: 16,
        boxShadow: '0 4px 10px rgba(0,70,205,0.25)',
        padding: 20, maxHeight: 686, overflow: 'hidden',
        display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#002868', lineHeight: 1.4, letterSpacing: '-0.24px' }}>
          Termo de<br />Consentimento
        </h2>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'none', fontSize: 13, color: '#0A0A0A', lineHeight: 1.6, letterSpacing: '-0.02em' }}>
          <p style={{ marginBottom: 12 }}>
            As preferências de privacidade estão relacionadas à quais dados pessoais o usuário permite, através de consentimento, que sejam utilizados pelo aplicativo. Todas as informações de como esses dados são tratados é feito através do <em>aviso de privacidade</em>.
          </p>
          <p style={{ marginBottom: 12 }}>
            Os dados pessoais que utilizamos são divididos em quatro grupos, descritos abaixo:
          </p>
          <p style={{ marginBottom: 12 }}>
            Para configurar suas preferências de privacidade, os usuários deverão seguir os seguintes passos:
          </p>
          <ol style={{ paddingLeft: 20, marginBottom: 12 }}>
            {[
              'Acessar a Central de privacidade;',
              'Expandir o componente para visualização das opções de dados utilizados, para habilitação;',
              'Clicar nos botões à frente de cada uma das opções disponíveis para dar consentimento pela utilização dos dados;',
              'Caso você tenha dúvidas sobre como seus dados são utilizados, basta clicar no link "Saiba mais" e visualizar todas as informações em nosso "Aviso de Privacidade".',
              'Após realizar suas configurações, é importante clicar no botão "Salvar" para que elas sejam registradas em nosso sistema e tenham validade.',
              'Importante: O usuário poderá revogar o consentimento fornecido para a utilização dos seus dados a qualquer momento.',
            ].map((item, i) => (
              <li key={i} style={{ marginBottom: 8 }}>{item}</li>
            ))}
          </ol>
        </div>

        {/* Link */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#002868', marginBottom: 4 }}>
            Leia os termos e condições em mais
          </div>
          <a href="https://zonsolucoes.com.br/" target="_blank" rel="noreferrer" style={{ fontSize: 14, color: '#3299FF', textDecoration: 'underline', fontWeight: 600 }}>
            www.zonsolucoes.com.br
          </a>
        </div>

        {/* Checkbox */}
        <label className="checkbox-container" style={{ alignItems: 'flex-start', gap: 10 }}>
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            style={{
              position: 'absolute',
              opacity: 0,
              width: 1,
              height: 1,
              margin: 0,
              padding: 0,
            }}
          />
          <div className={`custom-checkbox${accepted ? ' checked' : ''}`} style={{ marginTop: 1 }}>
            {accepted && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 6L5 9L10 3"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#002868', lineHeight: 1.4, flex: 1 }}>
            Aceito o Termo de Consentimento
          </span>
        </label>

        {/* Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
          <button
            onClick={() => accepted && onNavigate('slider')}
            disabled={!accepted}
            style={{
              height: 44,
              background: accepted ? '#0046CD' : '#E0E0E0',
              border: 'none',
              borderRadius: 8,
              color: accepted ? 'white' : '#808080',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 16,
              fontWeight: 600,
              cursor: accepted ? 'pointer' : 'not-allowed',
            }}
          >
            Aceitar
          </button>
          <button
            onClick={() => onNavigate('grupo-zonta')}
            style={{
              height: 44,
              background: 'transparent',
              border: '1.5px solid #0046CD',
              borderRadius: 8,
              color: '#0046CD',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: 16,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
