# Ha Vy Fashion

Website showcase thời trang xa xỉ cho **HA VY FASHION** — xây dựng bằng Next.js (App Router) + Tailwind CSS 4. Đây là bản demo/thử nghiệm: không có giỏ hàng/thanh toán online, khách hàng liên hệ đặt lịch tư vấn qua Zalo.

## Công nghệ

- [Next.js 16](https://nextjs.org) (App Router, React 19)
- Tailwind CSS 4
- Framer Motion (hiệu ứng cuộn mượt)
- Lucide Icons

## Cấu trúc nội dung

Toàn bộ dữ liệu sản phẩm/danh mục/bài viết là dữ liệu tĩnh trong `src/data/` (không có cơ sở dữ liệu). Hình ảnh sản phẩm hiện dùng thẻ gradient + monogram "HV" làm ảnh minh họa tạm thời — xem hướng dẫn thay ảnh thật bên dưới.

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build
npm run start     # chạy bản production
```

## Thay ảnh sản phẩm thật

Khi có ảnh sản phẩm thật, thay `ProductArt` (`src/components/ProductArt.tsx`) bằng `next/image` trỏ đến ảnh thật trong từng nơi component được dùng:

- `src/components/ProductCard.tsx`
- `src/app/bo-suu-tap/[slug]/page.tsx`
- `src/app/page.tsx` (trang chủ)
- `src/app/ve-chung-toi/page.tsx`, `src/app/tap-chi/**`

Ảnh nên đặt trong `public/images/` và tối thiểu tỉ lệ 3:4 cho ảnh sản phẩm.

## Cập nhật thông tin liên hệ

Số Zalo/điện thoại đang đặt tại `src/components/ZaloButton.tsx` (hằng số `ZALO_PHONE`).

## Triển khai

Xem [DEPLOY.md](./DEPLOY.md) để biết hướng dẫn đưa dự án lên GitHub và triển khai trên Hostinger.
