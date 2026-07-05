import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { SectionLabel } from "@/components/SectionLabel";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Bộ Sưu Tập",
  description:
    "Khám phá toàn bộ bộ sưu tập thời trang xa xỉ Ha Vy Fashion — nữ, nam và phụ kiện.",
};

export default async function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const rawCategory = params["danh-muc"];
  const activeCategory =
    typeof rawCategory === "string" ? rawCategory : undefined;

  const list = activeCategory
    ? products.filter((p) => p.categorySlug === activeCategory)
    : products;

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionLabel>Bộ Sưu Tập</SectionLabel>
        <h1 className="font-serif-display mt-4 text-4xl text-ink sm:text-5xl">
          Toàn Bộ Thiết Kế
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          Mỗi thiết kế của Ha Vy đều được hoàn thiện thủ công với chất liệu
          thượng hạng. Liên hệ Zalo để được tư vấn kích cỡ và đặt lịch xem
          sản phẩm trực tiếp.
        </p>
      </Reveal>

      <div className="mt-10 flex flex-wrap gap-3 border-b border-line pb-8">
        <Link
          href="/bo-suu-tap"
          className={`tracking-label rounded-full border px-5 py-2.5 text-xs uppercase transition-colors ${
            !activeCategory
              ? "border-ink bg-ink text-ivory"
              : "border-line text-ink-soft hover:border-ink hover:text-ink"
          }`}
        >
          Tất Cả
        </Link>
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/bo-suu-tap?danh-muc=${category.slug}`}
            className={`tracking-label rounded-full border px-5 py-2.5 text-xs uppercase transition-colors ${
              activeCategory === category.slug
                ? "border-ink bg-ink text-ivory"
                : "border-line text-ink-soft hover:border-ink hover:text-ink"
            }`}
          >
            {category.name}
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((product, i) => (
          <Reveal key={product.slug} delay={(i % 6) * 0.06}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-ink-soft">
          Không tìm thấy sản phẩm nào trong danh mục này.
        </p>
      ) : null}
    </div>
  );
}
