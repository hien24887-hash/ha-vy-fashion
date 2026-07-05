import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductArt } from "@/components/ProductArt";
import { getJournalPost, journalPosts } from "@/data/journal";

export function generateStaticParams() {
  return journalPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <nav className="flex items-center gap-1.5 text-xs text-ink-soft" aria-label="Breadcrumb">
        <Link href="/tap-chi" className="hover:text-ink">
          Tạp chí
        </Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span className="text-ink">{post.title}</span>
      </nav>

      <Reveal>
        <p className="tracking-label mt-6 text-xs uppercase text-gold">
          {formatDate(post.date)}
        </p>
        <h1 className="font-serif-display mt-4 text-4xl leading-tight text-ink">
          {post.title}
        </h1>
      </Reveal>

      <Reveal delay={0.1}>
        <ProductArt
          accentFrom={post.accentFrom}
          accentTo={post.accentTo}
          label={post.title}
          className="mt-10 aspect-[16/9] w-full"
        />
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-ink-soft">
          {post.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </article>
  );
}
