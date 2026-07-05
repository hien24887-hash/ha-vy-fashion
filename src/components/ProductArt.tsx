export function ProductArt({
  accentFrom,
  accentTo,
  label,
  className,
  monogram = "HV",
}: {
  accentFrom: string;
  accentTo: string;
  label?: string;
  className?: string;
  monogram?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className ?? ""}`}
      style={{
        background: `linear-gradient(155deg, ${accentFrom} 0%, ${accentTo} 100%)`,
      }}
      role="img"
      aria-label={label ?? "Hình ảnh minh họa sản phẩm Ha Vy Fashion"}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grain-${accentFrom.replace("#", "")}`}
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.6" fill="white" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grain-${accentFrom.replace("#", "")})`}
        />
      </svg>
      <span className="pointer-events-none select-none font-serif-display text-[3.5rem] leading-none tracking-wide text-white/25 sm:text-[5rem]">
        {monogram}
      </span>
      {label ? (
        <span className="tracking-label absolute bottom-4 left-4 right-4 truncate text-[0.65rem] uppercase text-white/70 sm:bottom-6 sm:left-6 sm:right-6">
          {label}
        </span>
      ) : null}
    </div>
  );
}
