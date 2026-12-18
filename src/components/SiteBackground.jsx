// Premium dark blue background for a graphic designer portfolio.
// Layers (bottom → top): deep navy base, soft blue glows, fine grid, film grain, vignette.
// Pure CSS gradients only (no blur filters), so it stays light on mobile.
//
// Optional: pass imageSrc="/images/bg.jpg" to put a photo/texture under the glows.
// The image is heavily darkened so text stays readable.

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ backgroundColor: '#060b1a' }}
    >
      {/* Optional image, darkened */}
      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#060b1a]/85" />
        </>
      )}

      {/* Soft amber glows */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(60% 50% at 50% -5%, rgba(59,130,246,0.20), transparent 70%),
            radial-gradient(45% 40% at 100% 80%, rgba(99,102,241,0.14), transparent 70%),
            radial-gradient(40% 35% at 0% 55%, rgba(14,165,233,0.10), transparent 70%),
            radial-gradient(35% 25% at 50% 110%, rgba(251,191,36,0.07), transparent 70%)
          `,
        }}
      />

      {/* Fine grid, fades out toward the bottom */}
      <div
        className="absolute inset-0 opacity-[0.05]"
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
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(2,6,23,0.65) 100%)',
        }}
      />
    </div>
  );
}
