import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ProductArt } from "@/components/ProductArt";
import { SectionLabel } from "@/components/SectionLabel";
import { journalPosts } from "@/data/journal";

export const metadata: Metadata = {
  title: "Tạp Chí",
  description:
    "Những câu chuyện về nghệ thuật may đo, chất liệu bền vững và di sản thương hiệu Ha Vy Fashion.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function JournalPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionLabel>Tạp Chí Ha Vy</SectionLabel>
        <h1 className="font-serif-display mt-4 text-4xl text-ink sm:text-5xl">
          Câu Chuyện & Cảm Hứng
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
          Những ghi chép về nghệ thuật may đo, hành trình chất liệu và di sản
          đứng sau mỗi thiết kế của Ha Vy Fashion.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {journalPosts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.1}>
            <Link href={`/tap-chi/${post.slug}`} className="group block">
              <ProductArt
                accentFrom={post.accentFrom}
                accentTo={post.accentTo}
                label={formatDate(post.date)}
                className="aspect-[4/3] w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <p className="tracking-label mt-4 text-xs uppercase text-gold">
                {formatDate(post.date)}
              </p>
              <h2 className="font-serif-display mt-2 text-xl leading-snug text-ink">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {post.excerpt}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
