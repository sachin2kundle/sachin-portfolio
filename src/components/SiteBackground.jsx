// Deep Teal-Blue Studio Theme for Graphic Designer Portfolio

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background: 'linear-gradient(145deg, #071925 0%, #0b2c3d 48%, #040d14 100%)',
      }}
    >
      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#071925]/80" />
        </>
      )}

      {/* Soft Teal & Cyan Studio Glows */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(60% 50% at 15% 10%, rgba(20,184,166,0.22), transparent 65%),
            radial-gradient(50% 45% at 85% 20%, rgba(14,165,233,0.18), transparent 65%),
            radial-gradient(55% 40% at 50% 95%, rgba(245,158,11,0.10), transparent 70%)
          `,
        }}
      />
   <style>{`
        @keyframes moveLines {
          0% { background-position: 0 0; }
          100% { background-position: 56px 56px; }
        }
      `}</style>
                      {/* Animated Subtle Diagonal Lines */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #5eead4 0, #5eead4 1px, transparent 1px, transparent 28px)',
          backgroundSize: '56px 56px',
          animation: 'moveLines 12s linear infinite',
          WebkitMaskImage: 'linear-gradient(to bottom, black 35%, transparent 90%)',
          maskImage: 'linear-gradient(to bottom, black 35%, transparent 90%)',
        }}
      />




      {/* Film Grain */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(115% 90% at 50% 40%, transparent 45%, rgba(2,8,14,0.68) 100%)',
        }}
      />
    </div>
  );
}
