import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { SectionLabel } from "@/components/SectionLabel";
import { ZaloButton } from "@/components/ZaloButton";
import { categories } from "@/data/categories";
import { getFeaturedProducts } from "@/data/products";

export default function Home() {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[calc(100dvh-64px)] items-end overflow-hidden bg-charcoal text-ivory">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, #1c1812 0%, #2a251d 45%, #4a3a1f 100%)",
          }}
          aria-hidden="true"
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.05]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="hero-grain" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.6" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grain)" />
        </svg>

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8 sm:pb-28">
          <Reveal>
            <p className="tracking-label text-xs uppercase text-gold-soft">
              Bộ Sưu Tập Mới
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif-display mt-5 max-w-3xl text-balance text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Vẻ Đẹp Vượt Thời Gian, Dệt Nên Từ Sự Tinh Xảo
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/70">
              Ha Vy Fashion — nơi tay nghề thủ công Việt Nam hội tụ cùng tinh
              thần thiết kế tối giản, sang trọng. Mỗi thiết kế là một câu
              chuyện được kể bằng chất liệu thượng hạng.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/bo-suu-tap"
                className="inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-gold-soft"
              >
                Khám Phá Bộ Sưu Tập
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <ZaloButton
                variant="outline"
                className="border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand intro strip */}
      <section className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <Reveal>
            <SectionLabel>Triết Lý Thương Hiệu</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-serif-display text-balance mt-6 text-3xl leading-snug text-ink sm:text-4xl">
              Chúng tôi tin rằng sự xa xỉ đích thực nằm ở sự tối giản, chất
              liệu thượng hạng và bàn tay nghệ nhân.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/ve-chung-toi"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline decoration-gold-soft decoration-2 underline-offset-4 hover:text-gold"
            >
              Tìm hiểu câu chuyện Ha Vy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-ivory-deep">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <SectionLabel>Danh Mục</SectionLabel>
            <h2 className="font-serif-display mt-4 text-3xl text-ink sm:text-4xl">
              Khám Phá Theo Bộ Sưu Tập
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {categories.map((category, i) => (
              <Reveal key={category.slug} delay={i * 0.1}>
                <Link
                  href={`/bo-suu-tap?danh-muc=${category.slug}`}
                  className="group block"
                >
                  <ProductArt
                    accentFrom={category.accentFrom}
                    accentTo={category.accentTo}
                    label={category.name}
                    monogram="HV"
                    className="aspect-[4/5] w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <h3 className="font-serif-display mt-4 text-xl text-ink">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">
                    {category.tagline}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionLabel>Được Yêu Thích</SectionLabel>
                <h2 className="font-serif-display mt-4 text-3xl text-ink sm:text-4xl">
                  Thiết Kế Tiêu Biểu
                </h2>
              </div>
              <Link
                href="/bo-suu-tap"
                className="tracking-label hidden text-xs uppercase text-ink-soft hover:text-ink sm:inline-flex"
              >
                Xem Tất Cả
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, i) => (
              <Reveal key={product.slug} delay={i * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
          <Reveal>
            <p className="font-serif-display text-balance text-2xl italic leading-relaxed sm:text-3xl">
              “Ha Vy không chỉ tạo ra trang phục — đó là nơi di sản thủ công
              Việt Nam được kể lại bằng ngôn ngữ đương đại.”
            </p>
            <p className="tracking-label mt-6 text-xs uppercase text-gold-soft">
              Nhà Sáng Lập Ha Vy Fashion
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-ivory-deep">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 py-24 text-center sm:px-8">
          <Reveal>
            <SectionLabel>Trải Nghiệm Riêng Tư</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif-display text-balance text-3xl text-ink sm:text-4xl">
              Đặt Lịch Tư Vấn Cùng Đội Ngũ Ha Vy
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-lg text-base leading-relaxed text-ink-soft">
              Chúng tôi phục vụ theo hình thức tư vấn riêng để mang đến trải
              nghiệm cá nhân hóa trọn vẹn nhất. Liên hệ ngay qua Zalo để được
              hỗ trợ.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <ZaloButton className="mt-2" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
