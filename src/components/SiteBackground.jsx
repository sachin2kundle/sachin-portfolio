// Smooth Shifting Gradient Background (Clean & Animated)

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.45 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* Shifting Gradient Layer */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(-45deg, #061326, #0c2b4e, #0a3142, #121c42, #071925)',
          backgroundSize: '300% 300%',
          animation: 'gradientShift 16s ease infinite',
        }}
      />

      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#061326]/78" />
        </>
      )}

      {/* Subtle Soft Light at Top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 0%, rgba(56,189,248,0.16), transparent 70%)',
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
            'radial-gradient(115% 90% at 50% 40%, transparent 45%, rgba(2,6,16,0.68) 100%)',
        }}
      />
    </div>
  );
}
