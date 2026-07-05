export function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`tracking-label text-xs uppercase ${light ? "text-gold-soft" : "text-gold"}`}
    >
      {children}
    </p>
  );
}
