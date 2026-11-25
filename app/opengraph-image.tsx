import { ImageResponse } from 'next/og'

export const alt = 'COLOS SA — Conseil en assurance maladie en Suisse'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'


export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px 96px',
          background: 'linear-gradient(110deg, #3D006E 0%, #6B1A8A 40%, #A855C8 75%, #C4356A 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Logo mark: stylised fan blades */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 56 }}>
          <div style={{ display: 'flex', width: 64, height: 64, position: 'relative' }}>
            {[0, 45, 90, 135].map((deg) => (
              <div
                key={deg}
                style={{
                  position: 'absolute',
                  left: 28,
                  top: 4,
                  width: 8,
                  height: 56,
                  borderRadius: 4,
                  background: 'linear-gradient(180deg, #F5A3C7 0%, #FFFFFF 100%)',
                  transform: `rotate(${deg}deg)`,
                  transformOrigin: '50% 50%',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', color: 'white', fontSize: 40, fontWeight: 700, letterSpacing: 2 }}>
            COLOS
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            color: 'white',
            fontSize: 68,
            fontWeight: 600,
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          Conseil en assurance maladie en Suisse
        </div>

        <div
          style={{
            display: 'flex',
            color: 'rgba(255,255,255,0.75)',
            fontSize: 30,
            marginTop: 28,
            maxWidth: 820,
          }}
        >
          Primes, franchise, modèle de soins et changement de caisse
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 56 }}>
          <div
            style={{
              display: 'flex',
              color: 'white',
              fontSize: 22,
              fontWeight: 600,
              padding: '10px 22px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          >
            Agréé FINMA
          </div>
          <div
            style={{
              display: 'flex',
              color: 'white',
              fontSize: 22,
              fontWeight: 600,
              padding: '10px 22px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          >
            colos.ch
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
