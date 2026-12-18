// Deep Teal-Blue Theme with Subtle Animated Floating Glows (No Dots)

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #071925 0%, #0b2c3d 48%, #040d14 100%)',
      }}
    >
      {/* Animated Glows CSS */}
      <style>{`
        @keyframes floatGlow1 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(40px, 30px) scale(1.1); }
        }
        @keyframes floatGlow2 {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-35px, -25px) scale(1.08); }
        }
      `}</style>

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

      {/* Animated Teal Glow */}
      <div
        className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)',
          animation: 'floatGlow1 10s ease-in-out infinite',
        }}
      />

      {/* Animated Cyan-Blue Glow */}
      <div
        className="absolute top-1/4 -right-20 w-[450px] h-[450px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.5) 0%, transparent 70%)',
          animation: 'floatGlow2 12s ease-in-out infinite',
        }}
      />

      {/* Subtle Warm Bottom Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 40% at 50% 95%, rgba(245,158,11,0.10), transparent 70%)',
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


