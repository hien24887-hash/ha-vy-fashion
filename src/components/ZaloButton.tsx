import { MessageCircle } from "lucide-react";

const ZALO_PHONE = "0325229486";

export function ZaloButton({
  variant = "solid",
  className,
  label = "Chat Zalo tư vấn",
}: {
  variant?: "solid" | "outline";
  className?: string;
  label?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-200";
  const styles =
    variant === "solid"
      ? "bg-ink text-ivory hover:bg-charcoal-soft"
      : "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ivory";

  return (
    <a
      href={`https://zalo.me/${ZALO_PHONE}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className ?? ""}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

export { ZALO_PHONE };
