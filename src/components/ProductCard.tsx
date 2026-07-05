import Link from "next/link";
import type { Product } from "@/data/products";
import { formatVnd } from "@/lib/format";
import { ProductArt } from "./ProductArt";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/bo-suu-tap/${product.slug}`}
      className="group block"
      aria-label={`Xem chi tiết ${product.name}`}
    >
      <ProductArt
        accentFrom={product.accentFrom}
        accentTo={product.accentTo}
        label={product.name}
        className="aspect-[3/4] w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif-display text-lg text-ink">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-ink-soft">{product.shortDesc}</p>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-ink">
        {formatVnd(product.price)}
      </p>
    </Link>
  );
}
