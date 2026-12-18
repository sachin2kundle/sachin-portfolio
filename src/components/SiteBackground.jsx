// Rich Indigo-Purple Creative Theme for Graphic Designer Portfolio

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{
        background: 'linear-gradient(135deg, #0f1024 0%, #1b1742 50%, #090915 100%)',
      }}
    >
      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0f1024]/82" />
        </>
      )}

      {/* Soft Indigo & Subtle Warm Glows */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(55% 45% at 50% 0%, rgba(99,102,241,0.28), transparent 70%),
            radial-gradient(45% 40% at 90% 75%, rgba(168,85,247,0.18), transparent 70%),
            radial-gradient(40% 35% at 10% 80%, rgba(56,189,248,0.12), transparent 70%)
          `,
        }}
      />

      {/* Fine Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#c7d2fe 1px, transparent 1px), linear-gradient(90deg, #c7d2fe 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 80%)',
          maskImage: 'linear-gradient(to bottom, black, transparent 80%)',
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
            'radial-gradient(120% 90% at 50% 40%, transparent 48%, rgba(5,5,15,0.7) 100%)',
        }}
      />
    </div>
  );
}
