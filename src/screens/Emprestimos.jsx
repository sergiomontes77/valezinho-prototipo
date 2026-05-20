import React from 'react';
import { StatusBar, NavHeader, TabBar, screenStyle } from '../components/Shared';

const imgIcon = "https://www.figma.com/api/mcp/asset/d1614948-aa6c-4beb-a8b9-266189396b2a";
const imgIcon1 = "https://www.figma.com/api/mcp/asset/3c0c0f7c-033a-4f12-a88f-aaf183c94650";
const imgIcon2 = "https://www.figma.com/api/mcp/asset/ef5696c3-ac07-4081-89cf-dd5c11b185d9";

export default function Emprestimos({ onNavigate }) {
  return (
    <div style={{ ...screenStyle, overflowY: 'auto', overflowX: 'hidden' }}>
      <StatusBar />
      <NavHeader title="Empréstimos" onBack={() => onNavigate('home')} onHelp={() => {}} />

      <div style={{ padding: '12px 24px 0' }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: '#002868', letterSpacing: '-0.24px', marginBottom: 8 }}>
          Olá, Arthur
        </div>
        <p style={{ fontSize: 14, color: '#002868', lineHeight: 1.4 }}>
          Está precisando de um impulso financeiro? Oferecemos soluções de empréstimo sob medida para você.{' '}
          <strong>Explorar opções agora!</strong>
        </p>
      </div>

      {/* Valezinho Card */}
      <div style={{ margin: '20px 16px 16px', background: 'white', borderRadius: 16, border: '1px solid rgba(0,0,0,0.12)', padding: 12 }}>
        <div style={{ background: '#E5EEFF', borderRadius: 8, padding: '16px 14px', marginBottom: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#002868' }}>Valezinho</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 16, padding: '0 4px' }}>
          {[
            { img: imgIcon, text: 'Exclusivo para quem trabalha no Grupo Zonta' },
            { img: imgIcon1, text: 'Dinheiro na sua conta digital, sem complicação' },
            { img: imgIcon2, text: 'Debitado automaticamente no 5º dia útil' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img src={item.img} alt="" style={{ width: 24, height: 24, flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: '#002868', lineHeight: 1.4 }}>{item.text}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, padding: '0 4px' }}>
          <button style={{ flex: 1, height: 40, border: '1.5px solid #0046CD', background: 'transparent', borderRadius: 8, color: '#0046CD', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
            Acompanhar
          </button>
          <button
            onClick={() => onNavigate('valezinho-intro')}
            style={{ flex: 1, height: 40, background: '#0046CD', border: 'none', borderRadius: 8, color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
          >
            Solicitar Agora
          </button>
        </div>
      </div>

      {/* FGTS Card */}
      <div style={{ margin: '0 16px 16px', background: 'white', borderRadius: 16, border: '1px solid rgba(0,0,0,0.12)', padding: 12 }}>
        <div style={{ background: '#E5EEFF', borderRadius: 8, padding: '16px 14px', marginBottom: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: '#002868' }}>Antecipação de FGTS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 16, padding: '0 4px' }}>
          {[
            { text: 'Sem parcelas mensais' },
            { text: 'Taxa a partir de 1,69% ao mês' },
            { text: 'Dinheiro na conta em um dia útil' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 24, height: 24, background: '#E5EEFF', borderRadius: 4, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 12 }}>💰</span>
              </div>
              <span style={{ fontSize: 12, fontWeight: 500, color: '#002868' }}>{item.text}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, padding: '0 4px' }}>
          <button style={{ flex: 1, height: 40, background: '#D5D7DA', border: 'none', borderRadius: 8, color: '#727272', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 500, cursor: 'not-allowed' }}>
            Acompanhar
          </button>
          <button style={{ flex: 1, height: 40, background: '#0046CD', border: 'none', borderRadius: 8, color: 'white', fontFamily: 'Montserrat, sans-serif', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>
            Antecipar
          </button>
        </div>
      </div>

      <div style={{ height: 80 }} />
      <TabBar active="conta digital" />
    </div>
  );
}
