import React, { useState } from 'react';
import { StatusBar, NavHeader, TabBar, screenStyle } from '../components/Shared';

const imgCondor = "https://www.figma.com/api/mcp/asset/aef9d949-42f5-491d-bf04-e2394e8beaea";
const imgAutoposto = "https://www.figma.com/api/mcp/asset/0679075d-3e2b-4d85-8a02-ff1f4f90e31a";
const imgHipermais = "https://www.figma.com/api/mcp/asset/a0f3a23e-bbe7-442e-855f-081bf1dc2638";

const companies = [
  { id: 'condor', name: 'Condor Hipermercado', img: imgCondor },
  { id: 'autoposto', name: 'Condor Auto Posto', img: imgAutoposto },
  { id: 'hipermais', name: 'Hipermais Varejo\ne Atacado', img: imgHipermais },
];

export default function GrupoZonta({ onNavigate }) {
  const [selected, setSelected] = useState(null);

  return (
    <div style={screenStyle}>
      <StatusBar />
      <NavHeader title="Empresas" onBack={() => onNavigate('emprestimos')} />

      <div style={{ background: 'white', borderRadius: '20px 20px 0 0', position: 'absolute', bottom: 0, left: 0, right: 0, top: 184, padding: '32px 24px 100px' }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#002868', letterSpacing: '-0.24px', lineHeight: 1.4, marginBottom: 28 }}>
          Qual empresa você trabalha?
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {companies.map(c => (
            <div
              key={c.id}
              onClick={() => setSelected(c.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 16,
                background: selected === c.id ? '#E5EEFF' : '#F5F8FF',
                border: `1.5px solid ${selected === c.id ? '#0046CD' : '#DDE3FB'}`,
                borderRadius: 10, padding: 12, cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <img src={c.img} alt={c.name} style={{ width: 60, height: 60, borderRadius: 10, objectFit: 'cover' }} />
              <span style={{ fontSize: 16, fontWeight: 500, color: '#002868', letterSpacing: '-0.64px', lineHeight: 1.4, whiteSpace: 'pre-line' }}>{c.name}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => selected && onNavigate('termos')}
          style={{
            position: 'absolute', bottom: 100, left: 24, right: 24,
            height: 48, background: selected ? '#0046CD' : '#E0E0E0',
            border: 'none', borderRadius: 8,
            color: selected ? 'white' : '#808080',
            fontFamily: 'Montserrat, sans-serif', fontSize: 16, fontWeight: 600,
            cursor: selected ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s',
          }}
        >
          Continuar
        </button>
      </div>

      <TabBar active="conta digital" />
    </div>
  );
}
