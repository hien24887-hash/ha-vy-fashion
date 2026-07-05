import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { ZaloButton } from "./ZaloButton";

const links = [
  { href: "/bo-suu-tap", label: "Bộ Sưu Tập" },
  { href: "/ve-chung-toi", label: "Về Chúng Tôi" },
  { href: "/tap-chi", label: "Tạp Chí" },
  { href: "/lien-he", label: "Liên Hệ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-serif-display text-xl tracking-[0.15em] text-ink"
        >
          HA&nbsp;VY
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="tracking-label text-xs uppercase text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ZaloButton
            variant="outline"
            label="Đặt Lịch Tư Vấn"
            className="px-5 py-2.5 text-xs"
          />
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
