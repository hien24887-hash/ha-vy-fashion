import type { Metadata } from "next";
import { MessageCircle, Phone, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { ZaloButton, ZALO_PHONE } from "@/components/ZaloButton";

export const metadata: Metadata = {
  title: "Liên Hệ",
  description:
    "Liên hệ Ha Vy Fashion qua Zalo để đặt lịch tư vấn riêng và xem sản phẩm trực tiếp.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
      <Reveal>
        <SectionLabel>Liên Hệ</SectionLabel>
        <h1 className="font-serif-display mt-4 text-4xl text-ink sm:text-5xl">
          Đặt Lịch Tư Vấn Riêng
        </h1>
        <p className="mt-6 leading-relaxed text-ink-soft">
          Ha Vy Fashion phục vụ theo hình thức tư vấn riêng (by appointment).
          Vui lòng liên hệ qua Zalo để được đội ngũ của chúng tôi hỗ trợ đặt
          lịch xem sản phẩm trực tiếp, tư vấn kích cỡ và tuỳ chỉnh theo yêu
          cầu.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 flex justify-center">
          <ZaloButton label={`Chat Zalo: ${ZALO_PHONE}`} />
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-16 grid gap-8 border-t border-line pt-16 text-left sm:grid-cols-3">
          <div>
            <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
            <p className="tracking-label mt-4 text-xs uppercase text-ink-soft">
              Zalo
            </p>
            <a
              href={`https://zalo.me/${ZALO_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-ink hover:text-gold"
            >
              {ZALO_PHONE}
            </a>
          </div>
          <div>
            <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
            <p className="tracking-label mt-4 text-xs uppercase text-ink-soft">
              Điện Thoại
            </p>
            <a
              href={`tel:${ZALO_PHONE}`}
              className="mt-1 block text-ink hover:text-gold"
            >
              {ZALO_PHONE}
            </a>
          </div>
          <div>
            <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
            <p className="tracking-label mt-4 text-xs uppercase text-ink-soft">
              Giờ Phục Vụ
            </p>
            <p className="mt-1 text-ink">
              Thứ Ba – Chủ Nhật
              <br />
              9:00 – 19:00
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
