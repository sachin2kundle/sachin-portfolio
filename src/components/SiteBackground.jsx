// Floating Soft Bokeh Orbs Animated Theme (Great for Photography/Design Portfolio)

const ORBS = [
  { size: 180, left: '8%', bottom: '-10%', color: 'rgba(14,165,233,0.18)', duration: '18s', delay: '0s' },
  { size: 240, left: '28%', bottom: '-15%', color: 'rgba(20,184,166,0.14)', duration: '24s', delay: '3s' },
  { size: 140, left: '52%', bottom: '-12%', color: 'rgba(245,158,11,0.12)', duration: '16s', delay: '1s' },
  { size: 220, left: '72%', bottom: '-18%', color: 'rgba(59,130,246,0.16)', duration: '22s', delay: '4s' },
  { size: 160, left: '88%', bottom: '-10%', color: 'rgba(99,102,241,0.15)', duration: '20s', delay: '2s' },
];

export default function SiteBackground({ imageSrc }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      style={{
        background: 'linear-gradient(150deg, #061523 0%, #0a243a 55%, #040c14 100%)',
      }}
    >
      <style>{`
        @keyframes riseOrb {
          0% { transform: translateY(0) scale(0.9); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(-120vh) scale(1.15); opacity: 0; }
        }
      `}</style>

      {imageSrc && (
        <>
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#061523]/80" />
        </>
      )}

      {/* Floating Bokeh Orbs */}
      {ORBS.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-2xl"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.left,
            bottom: orb.bottom,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            animation: `riseOrb ${orb.duration} ease-in-out ${orb.delay} infinite`,
          }}
        />
      ))}

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(115% 90% at 50% 40%, transparent 45%, rgba(2,7,15,0.7) 100%)',
        }}
      />
    </div>
  );
}
