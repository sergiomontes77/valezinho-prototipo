import React from 'react';
import { TabBar } from '../components/Shared';
import logoHeader from '../assets/logo-header.png';

// ── Assets do Figma ──────────────────────────────────────────────────────────

const imgEye        = "https://www.figma.com/api/mcp/asset/8e158de2-9cbd-430d-9188-87b0e60bcf8a";

// Botões de serviço
const imgPix        = "https://www.figma.com/api/mcp/asset/24ee5d39-c00f-4575-8c52-586ece230d1e";
const imgTransferir = "https://www.figma.com/api/mcp/asset/d4278c4f-f41e-4457-91da-99352280efab";
const imgCobrar     = "https://www.figma.com/api/mcp/asset/b7eb68cb-c0d6-4434-bfcc-75a62425c7a8";
const imgExtrato    = "https://www.figma.com/api/mcp/asset/655b66a1-1dea-48d7-b3cd-70ef8f193039";
const imgEmprestimo = "https://www.figma.com/api/mcp/asset/e65ce425-3860-4ee1-88bc-da0cbdc67a56";
const imgPagar      = "https://www.figma.com/api/mcp/asset/cc0bd13f-57bd-4edd-ae99-0ffb87e8e249";
const imgEllipse    = "https://www.figma.com/api/mcp/asset/2bd81be3-705d-4c22-8755-32ddbc944833";

// Ícones das transações (círculo de fundo + ícone interno)
const imgReceber      = "https://www.figma.com/api/mcp/asset/47027610-1a59-4a1d-8858-82685e176d71";
const imgMoneyRecive  = "https://www.figma.com/api/mcp/asset/9efb55ab-3e04-489a-a377-d6b5b0cf0e22";
const imgTransferirTx = "https://www.figma.com/api/mcp/asset/1fd15731-392f-4d10-94bf-5d1d4d491556";
const imgEnviar       = "https://www.figma.com/api/mcp/asset/41554fd1-5b82-4a82-855e-9059efd5548a";
const imgSendMoney    = "https://www.figma.com/api/mcp/asset/01e40adc-4c23-4962-ae77-af147742699d";
// ── Dados ────────────────────────────────────────────────────────────────────

const SERVICES = [
  { label: 'Pix',         icon: imgPix,        isEmprestimo: false, isPix: true },
  { label: 'Transferir',  icon: imgTransferir, isEmprestimo: false },
  { label: 'Cobrar',      icon: imgCobrar,     isEmprestimo: false },
  { label: 'Extrato',     icon: imgExtrato,    isEmprestimo: false },
  { label: 'Empréstimos', icon: imgEmprestimo, isEmprestimo: true  },
  { label: 'Pagar',       icon: imgPagar,      isEmprestimo: false },
  { label: 'Serviços',    icon: null,          isEmprestimo: false, isDots: true },
];

const TRANSACTIONS = [
  { name: 'Jenny Wilson',  desc: 'Pix Enviado',           value: '- R$ 12,04', time: '19:37', bg: imgEnviar,       inner: null,           innerPos: {} },
  { name: 'Rafael Mello',  desc: 'Transferência agen...',  value: '- R$ 13,33', time: '19:37', bg: imgEnviar,       inner: imgSendMoney,   innerPos: { top: '25%', left: '25%', width: '50%', height: '50%' } },
  { name: 'Robert Fox',    desc: 'Pix Recebido',           value: 'R$ 25,94',   time: '18:47', bg: imgReceber,      inner: imgMoneyRecive, innerPos: { top: '25%', left: '25%', width: '50%', height: '50%' } },
  { name: 'Robert Fox',    desc: 'Pix Enviado',            value: '- R$ 20,04', time: '18:47', bg: imgTransferirTx, inner: null,           innerPos: {} },
];

export default function HomeBank({ onNavigate }) {
  return (
    <div style={{
      width: '100%', height: '100%', minHeight: '100%',
      background: '#E5EEFF',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Montserrat, sans-serif',
    }}>

      {/* ── STATUS BAR ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, width: '100%', height: 'fit-content',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 18px 0',
      }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#002868', letterSpacing: '-0.28px' }}>9:41</span>
      </div>

      {/* ── HEADER ── */}
      <div style={{ position: 'absolute', top: 50, left: 25, right: 25 }}>
        <img
          src={logoHeader}
          alt="Z-ON conta digital"
          style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }}
        />
      </div>

      {/* ── SALDO ── */}
      <div style={{
        position: 'absolute', top: 133, left: 25, right: 25,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 32, fontWeight: 700, color: '#002868', letterSpacing: '-0.5px' }}>R$ 2,81</span>
        <img src={imgEye} alt="Ocultar" style={{ width: 24, height: 24 }} />
      </div>

      {/* ── BOTÕES DE SERVIÇO ── */}
      <div style={{
        position: 'absolute', top: 196, left: 24,
        display: 'flex', alignItems: 'flex-start', gap: 18,
      }}>
        {SERVICES.map((s, i) => (
          <div
            key={i}
            onClick={s.isEmprestimo ? () => onNavigate('emprestimos') : undefined}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
              cursor: s.isEmprestimo ? 'pointer' : 'default',
              flexShrink: 0,
            }}
          >
            {/* Ícone */}
            <div style={{
              width: 44, height: 47,
              background: '#0046CD',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {s.isDots ? (
                // "Serviços" = grade 2×2 de bolinhas
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2, width: 20, height: 20, alignContent: 'center', justifyContent: 'center' }}>
                  {[0,1,2,3].map(d => (
                    <img key={d} src={imgEllipse} alt="" style={{ width: 8, height: 8 }} />
                  ))}
                </div>
              ) : (
                <img
                  src={s.icon}
                  alt={s.label}
                  style={{ width: s.isPix ? 20 : 24, height: s.isPix ? 20 : 24 }}
                />
              )}
            </div>
            {/* Label */}
            <span style={{
              marginTop: 6,
              fontSize: s.isEmprestimo ? 10 : 12,
              fontWeight: 600,
              color: '#0046CD',
              whiteSpace: 'nowrap',
              textAlign: 'center',
              lineHeight: '16px',
            }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── CARD BRANCO (transações) ── */}
      <div style={{
        position: 'absolute', top: 315, left: 0, right: 0, bottom: 0,
        background: 'white',
        borderRadius: '20px 20px 0 0',
      }} />

      {/* Título + subtítulo */}
      <span style={{
        position: 'absolute', top: 351, left: 25,
        fontSize: 18, fontWeight: 700, color: '#002868',
      }}>Transações</span>
      <span style={{
        position: 'absolute', top: 383, left: 25,
        fontSize: 12, fontWeight: 500, color: '#A4A4A4',
      }}>Hoje</span>

      {/* ── LINHAS DE TRANSAÇÃO ── */}
      {TRANSACTIONS.map((tx, i) => {
        const top = 402 + i * 81;
        return (
          <div key={i} style={{
            position: 'absolute', top, left: 0, right: 0,
            height: 80,
            display: 'flex', alignItems: 'center',
            padding: '0 24px', gap: 12,
            zIndex: 1,
          }}>
            {/* Ícone da transação */}
            <div style={{ width: 48, height: 48, flexShrink: 0, position: 'relative' }}>
              <img src={tx.bg} alt="" style={{ width: '100%', height: '100%', display: 'block' }} />
              {tx.inner && (
                <img src={tx.inner} alt="" style={{ position: 'absolute', ...tx.innerPos }} />
              )}
            </div>

            {/* Nome e descrição */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#002868' }}>{tx.name}</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: '#A4A4A4', marginTop: 2 }}>{tx.desc}</div>
            </div>

            {/* Valor e horário */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#002868' }}>{tx.value}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#A4A4A4', marginTop: 2 }}>{tx.time}</div>
            </div>

            {/* Divisor */}
            <div style={{
              position: 'absolute', bottom: 0, left: 24, right: 24,
              height: 1, background: '#F0F0F0',
            }} />
          </div>
        );
      })}

      {/* ── TABBAR ── */}
      <TabBar active="conta digital" />

    </div>
  );
}
