import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { ZALO_PHONE } from "./ZaloButton";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif-display text-2xl tracking-[0.15em]">
              HA&nbsp;VY
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
              Thương hiệu thời trang xa xỉ Việt Nam, gìn giữ tinh thần thủ
              công trong từng thiết kế.
            </p>
          </div>

          <div>
            <p className="tracking-label text-xs uppercase text-gold-soft">
              Khám Phá
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              <li>
                <Link href="/bo-suu-tap" className="hover:text-ivory">
                  Bộ sưu tập
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi" className="hover:text-ivory">
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <Link href="/tap-chi" className="hover:text-ivory">
                  Tạp chí
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="tracking-label text-xs uppercase text-gold-soft">
              Liên Hệ
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ivory/75">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
                <a href={`tel:${ZALO_PHONE}`} className="hover:text-ivory">
                  {ZALO_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
                <a
                  href={`https://zalo.me/${ZALO_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  Chat Zalo
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="tracking-label text-xs uppercase text-gold-soft">
              Phục Vụ Theo Lịch Hẹn
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/75">
              Thứ Ba – Chủ Nhật
              <br />
              9:00 – 19:00
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line-dark pt-6 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ha Vy Fashion. Bảo lưu mọi quyền.</p>
          <p>Trang web bản demo — nội dung minh họa.</p>
        </div>
      </div>
    </footer>
  );
}
