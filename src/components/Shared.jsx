// Shared small components

import React from 'react';

const imgTabHome  = "https://www.figma.com/api/mcp/asset/8fe5caf4-b0bd-4622-85d5-bd73580d7664";
const imgTabZon   = "https://www.figma.com/api/mcp/asset/6bcdf472-6878-4bf7-92dd-584f6f45da5e";
const imgTabConta = "https://www.figma.com/api/mcp/asset/5af65ba2-0a03-4d94-9ffa-f9b3947b9f7d";
const imgTabMsg   = "https://www.figma.com/api/mcp/asset/3001b0e8-1a8a-48cf-9c4a-4267c0dbb7cc";
const imgTabMenu  = "https://www.figma.com/api/mcp/asset/732b1931-d00b-4428-a0be-5719a1fec31f";

const TAB_ITEMS = [
  { id: 'clube', label: 'Clube', img: imgTabHome },
  { id: 'zon', label: 'Z-ON', img: imgTabZon },
  { id: 'conta digital', label: 'Conta Digital', img: imgTabConta },
  { id: 'suporte', label: 'Suporte', img: imgTabMsg },
  { id: 'menu', label: 'Menu', img: imgTabMenu },
];

export function DropdownIcon({ open = false }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
    >
      <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="#0046CD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const screenStyle = {
  width: '100%',
  height: '100%',
  minHeight: '100%',
  background: '#E5EEFF',
  position: 'relative',
};

export const cardStyle = {
  width: '100%',
  maxWidth: 355,
  margin: '0 auto',
  background: 'white',
  borderRadius: 16,
  boxShadow: '0 4px 10px rgba(0,70,205,0.25)',
  padding: '20px 20px 32px',
};

export function AnimatedValue({ value, className = '' }) {
  return (
    <span key={value} className={`value-update ${className}`.trim()}>
      {value}
    </span>
  );
}

export function StatusBar({ dark = false }) {
  const color = dark ? 'white' : '#002868';
  return (
    <div style={{ height: 44, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px 0', position: 'relative', zIndex: 10 }}>
      <span style={{ fontSize: 14, fontWeight: 600, color, letterSpacing: '-0.28px' }}>9:41</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="3" width="3" height="9" rx="1" fill={color} opacity="0.4"/>
          <rect x="4.5" y="2" width="3" height="10" rx="1" fill={color} opacity="0.6"/>
          <rect x="9" y="0" width="3" height="12" rx="1" fill={color}/>
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill={color}/>
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 2.5C9.8 2.5 11.8 3.5 13.2 5.1L14.5 3.7C12.7 1.7 10.2 0.5 7.5 0.5C4.8 0.5 2.3 1.7 0.5 3.7L1.8 5.1C3.2 3.5 5.2 2.5 7.5 2.5Z" fill={color}/>
          <path d="M7.5 5.5C9 5.5 10.3 6.1 11.3 7.1L12.6 5.7C11.2 4.3 9.4 3.5 7.5 3.5C5.6 3.5 3.8 4.3 2.4 5.7L3.7 7.1C4.7 6.1 6 5.5 7.5 5.5Z" fill={color}/>
          <circle cx="7.5" cy="10" r="1.5" fill={color}/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0" y="0" width="22" height="12" rx="3.5" stroke={color} strokeOpacity="0.35" strokeWidth="1"/>
          <rect x="1" y="1" width="18" height="10" rx="2.5" fill={color}/>
          <path d="M23 4V8C23.8 7.5 24.5 6.9 24.5 6C24.5 5.1 23.8 4.5 23 4Z" fill={color} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

export function NavHeader({ title, onBack, onHelp, dark = false }) {
  const color = dark ? 'white' : '#002868';
  return (
    <div style={{ height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '0 24px' }}>
      {onBack && (
        <button onClick={onBack} style={{ position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
      <span style={{ fontSize: 16, fontWeight: 600, color }}>{title}</span>
      {onHelp && (
        <button onClick={onHelp} style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="10" stroke={color} strokeWidth="1.5"/>
            <path d="M11 7C9.9 7 9 7.9 9 9" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M9.1 9.5C9.1 8.1 9.9 7 11 7C12.1 7 13 8 13 9.2C13 10.2 12.3 10.8 11.5 11.3C11.1 11.6 11 11.9 11 12.5" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="11" cy="15" r="0.8" fill={color}/>
          </svg>
        </button>
      )}
    </div>
  );
}

export function TabBar({ active = 'conta digital' }) {
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 80,
      background: 'white',
      borderRadius: '20px 20px 0 0',
      boxShadow: '0 -5px 10px rgba(0,0,0,0.1)',
      display: 'flex', alignItems: 'flex-end',
      justifyContent: 'center', gap: 8,
      padding: '0 32px 19px',
      zIndex: 50,
    }}>
      {TAB_ITEMS.map(tab => (
        <div key={tab.id} style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
          gap: 4, width: 55, verticalAlign: 'middle',
          ...(tab.id === 'zon' ? { paddingTop: 1 } : {}),
        }}>
          <img src={tab.img} alt={tab.label} style={{ width: 24, height: 24 }} />
          <span style={{
            fontSize: 8, fontWeight: 600, width: '100%', textAlign: 'center',
            color: active === tab.id ? '#0046CD' : '#A3A3A3',
          }}>
            {tab.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function ProgressSteps({ steps, current }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '8px 20px 4px' }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%',
              background: i < current ? '#0046CD' : i === current ? '#002868' : '#DDE3FB',
              color: i <= current ? 'white' : '#A3A3A3',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700,
            }}>
              {i < current ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: 8, fontWeight: 600, color: i === current ? '#002868' : i < current ? '#0046CD' : '#A3A3A3', whiteSpace: 'nowrap' }}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 2, background: i < current ? '#0046CD' : '#DDE3FB', marginBottom: 18, marginLeft: 4, marginRight: 4 }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
