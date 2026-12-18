// Premium rich blue theme background for a graphic designer portfolio.
// Layers (bottom → top): royal navy base, vibrant blue glows, fine grid, film grain, vignette.
// Pure CSS gradients only (no blur filters), so it stays light on mobile.

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background: 'linear-gradient(135deg, #0a1938 0%, #0f2b5c 50%, #071329 100%)',
      }}
    >
      {/* Optional image, darkened with blue tint */}
      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a1938]/80" />
        </>
      )}

      {/* Vibrant blue glows */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(65% 55% at 50% -5%, rgba(56,189,248,0.28), transparent 70%),
            radial-gradient(50% 45% at 100% 75%, rgba(59,130,246,0.24), transparent 70%),
            radial-gradient(45% 40% at 0% 50%, rgba(14,165,233,0.20), transparent 70%),
            radial-gradient(40% 30% at 50% 105%, rgba(37,99,235,0.22), transparent 70%)
          `,
        }}
      />

      {/* Fine grid, fades out toward the bottom */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#93c5fd 1px, transparent 1px), linear-gradient(90deg, #93c5fd 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 75%)',
          maskImage: 'linear-gradient(to bottom, black, transparent 75%)',
        }}
      />

      {/* Film grain for a printed / premium feel */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Soft blue-black vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 40%, transparent 50%, rgba(4,12,30,0.6) 100%)',
        }}
      />
    </div>
  );
}
