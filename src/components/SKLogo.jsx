export default function SKLogo({ className = "w-14 h-14" }) {
  return (
    <div
      className={`${className}
        flex items-center justify-center
        rounded-xl
        border-2 border-amber-400
        bg-[#111111]
        shadow-[0_0_20px_rgba(251,191,36,0.20)]
        box-border
        px-4
        py-3
      `}
    >
      <span
        className="
          text-white
          text-xl
          font-black
          leading-none
          tracking-normal
          whitespace-nowrap
        "
      >
        SK
      </span>
    </div>
  );
}