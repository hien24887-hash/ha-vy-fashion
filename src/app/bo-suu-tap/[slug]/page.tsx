import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { ZaloButton } from "@/components/ZaloButton";
import { getProduct, getProductsByCategory, products } from "@/data/products";
import { getCategory } from "@/data/categories";
import { formatVnd } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDesc,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <nav className="flex items-center gap-1.5 text-xs text-ink-soft" aria-label="Breadcrumb">
        <Link href="/bo-suu-tap" className="hover:text-ink">
          Bộ sưu tập
        </Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        {category ? (
          <Link
            href={`/bo-suu-tap?danh-muc=${category.slug}`}
            className="hover:text-ink"
          >
            {category.name}
          </Link>
        ) : null}
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <ProductArt
            accentFrom={product.accentFrom}
            accentTo={product.accentTo}
            label={product.name}
            className="aspect-[3/4] w-full"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="tracking-label text-xs uppercase text-gold">
            {category?.name}
          </p>
          <h1 className="font-serif-display mt-3 text-4xl text-ink">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-ink-soft">{product.shortDesc}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-2xl font-medium text-ink">
              {formatVnd(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="text-base text-ink-soft line-through">
                {formatVnd(product.compareAtPrice)}
              </span>
            ) : null}
          </div>

          <p className="mt-8 leading-relaxed text-ink-soft">
            {product.description}
          </p>

          <dl className="mt-8 space-y-4 border-y border-line py-6">
            <div className="flex gap-4">
              <dt className="w-28 shrink-0 text-sm text-ink-soft">
                Chất liệu
              </dt>
              <dd className="text-sm text-ink">{product.material}</dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-28 shrink-0 text-sm text-ink-soft">
                Kích cỡ
              </dt>
              <dd className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="rounded-full border border-line px-3 py-1 text-xs text-ink"
                  >
                    {size}
                  </span>
                ))}
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-28 shrink-0 text-sm text-ink-soft">Màu sắc</dt>
              <dd className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <span
                    key={color.name}
                    className="flex items-center gap-1.5 text-xs text-ink"
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-ink/15"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    {color.name}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <ZaloButton
              label="Đặt Lịch Xem Sản Phẩm Qua Zalo"
              className="w-full sm:w-auto"
            />
            <p className="mt-3 text-xs text-ink-soft">
              Ha Vy Fashion phục vụ theo hình thức tư vấn riêng — vui lòng
              liên hệ để được hỗ trợ về kích cỡ, tuỳ chỉnh và lịch hẹn xem sản
              phẩm trực tiếp.
            </p>
          </div>
        </Reveal>
      </div>

      {related.length > 0 ? (
        <section className="mt-24 border-t border-line pt-16">
          <h2 className="font-serif-display text-2xl text-ink">
            Có Thể Bạn Cũng Thích
          </h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
