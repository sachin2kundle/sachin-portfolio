// Clear & Visible Animated Mesh Gradient Theme

export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
      style={{ backgroundColor: '#050b18' }}
    >
      <style>{`
        @keyframes meshMove1 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(18%, 12%) scale(1.2); }
        }
        @keyframes meshMove2 {
          0%, 100% { transform: translate(0%, 0%) scale(1.1); }
          50% { transform: translate(-20%, -10%) scale(0.95); }
        }
        @keyframes meshMove3 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(12%, -18%) scale(1.25); }
        }
      `}</style>

      {/* Mesh Blob 1: Bright Royal Blue (Top Left) */}
      <div
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-55"
        style={{
          background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)',
          filter: 'blur(90px)',
          animation: 'meshMove1 10s ease-in-out infinite',
        }}
      />

      {/* Mesh Blob 2: Vibrant Teal-Cyan (Right Side) */}
      <div
        className="absolute top-1/4 -right-32 w-[580px] h-[580px] rounded-full opacity-50"
        style={{
          background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
          filter: 'blur(90px)',
          animation: 'meshMove2 12s ease-in-out infinite',
        }}
      />

      {/* Mesh Blob 3: Rich Indigo-Purple (Bottom Center) */}
      <div
        className="absolute -bottom-32 left-1/4 w-[620px] h-[620px] rounded-full opacity-45"
        style={{
          background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
          filter: 'blur(100px)',
          animation: 'meshMove3 14s ease-in-out infinite',
        }}
      />

      {/* Soft Dark Overlay so text & yellow buttons stay readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 45%, transparent 30%, rgba(3, 7, 18, 0.72) 100%)',
        }}
      />
    </div>
  );
}
