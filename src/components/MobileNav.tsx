"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ZaloButton } from "./ZaloButton";

const links = [
  { href: "/bo-suu-tap", label: "Bộ Sưu Tập" },
  { href: "/ve-chung-toi", label: "Về Chúng Tôi" },
  { href: "/tap-chi", label: "Tạp Chí" },
  { href: "/lien-he", label: "Liên Hệ" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center text-ink"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div className="fixed inset-0 top-16 z-40 flex flex-col bg-ivory px-6 py-10">
              <nav className="flex flex-col gap-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="tracking-label border-b border-line py-5 text-sm uppercase text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <ZaloButton className="mt-8 w-full" />
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
