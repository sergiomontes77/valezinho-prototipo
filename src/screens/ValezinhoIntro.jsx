import { screenStyle } from '../components/Shared';

const imgBg = "https://www.figma.com/api/mcp/asset/b76ae25a-56ad-491d-a16b-b0d3f816b3fc";

export default function ValezinhoIntro({ onNavigate }) {
  return (
    <div style={{ ...screenStyle, overflow: 'hidden', background: '#0a0a1a' }}>
      {/* Background image */}
      <img
        src={imgBg}
        alt=""
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
      />

      {/* Overlay gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, padding: '80px 36px 0' }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: 'white', lineHeight: 1.15, marginBottom: 12 }}>
          Receba agora,<br />pague depois
        </h1>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#A3A3A3', lineHeight: 1.5 }}>
          O valor cai na sua conta e o pagamento é debitado automaticamente no 5º dia útil
        </p>
      </div>

      {/* Steps list */}
      <div style={{ position: 'absolute', bottom: 120, left: 36, zIndex: 2 }}>
        {[
          'Escolha o valor',
          'Receba em até 1 dia útil',
          'O valor é debitado automaticamente no 5º dia útil',
        ].map((text, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 22 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 4 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#E5EEFF', flexShrink: 0 }} />
              {i < 2 && <div style={{ width: 2, height: 14, background: 'rgba(229,238,255,0.3)' }} />}
            </div>
            <span style={{ fontSize: 15, fontWeight: 500, color: 'white', lineHeight: 1.5, maxWidth: 260 }}>{text}</span>
          </div>
        ))}
      </div>

      {/* CTA button */}
      <button
        onClick={() => onNavigate('grupo-zonta')}
        style={{
          position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%)',
          width: 323, height: 48,
          background: '#0046CD', border: 'none', borderRadius: 8,
          color: 'white', fontSize: 16, fontWeight: 600,
          fontFamily: 'Montserrat, sans-serif',
          cursor: 'pointer', zIndex: 2,
          boxShadow: '0 4px 20px rgba(0,70,205,0.5)',
        }}
      >
        Receber agora
      </button>

      {/* Slide dots */}
      <div style={{ position: 'absolute', bottom: 110, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6, zIndex: 2 }}>
        {[0,1,2].map(i => (
          <div key={i} style={{ width: i === 0 ? 20 : 6, height: 6, borderRadius: i === 0 ? 3 : '50%', background: i === 0 ? 'white' : 'rgba(255,255,255,0.4)', transition: 'all 0.3s' }} />
        ))}
      </div>
    </div>
  );
}
