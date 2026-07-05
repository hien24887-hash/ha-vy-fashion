import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-32 text-center sm:px-8">
      <p className="font-serif-display text-6xl text-gold-soft">404</p>
      <h1 className="font-serif-display mt-4 text-3xl text-ink">
        Không Tìm Thấy Trang
      </h1>
      <p className="mt-4 text-ink-soft">
        Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-ivory hover:bg-charcoal-soft"
      >
        Về Trang Chủ
      </Link>
    </div>
  );
}
