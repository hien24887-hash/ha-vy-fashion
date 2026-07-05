# Hướng Dẫn Đưa Lên GitHub & Triển Khai Hostinger

## 1. Đưa code lên GitHub

Dự án đã có Git local. Bạn chỉ cần tạo một repository trống trên GitHub rồi liên kết:

```bash
git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
git branch -M main
git push -u origin main
```

> Nếu repo GitHub đã có sẵn README/license, hãy dùng `git pull origin main --allow-unrelated-histories` trước khi push, hoặc tạo repo hoàn toàn trống (không tick "Add README") để tránh xung đột.

Từ lần sau, mỗi khi có thay đổi:

```bash
git add -A
git commit -m "Mô tả thay đổi"
git push
```

## 2. Triển khai lên Hostinger

Next.js chạy như một **Node.js server** (không phải static HTML thuần), nên cần gói Hostinger có hỗ trợ Node.js. Hostinger cung cấp chính thức 2 lựa chọn:

### Lựa chọn A — Hostinger Web Hosting (gói Premium/Business trở lên) với tính năng Node.js App

Đây là cách đơn giản nhất, không cần biết Linux/VPS:

1. Đăng nhập **hPanel** → chọn website → **Advanced → Node.js**.
2. Bấm **Create Application**, chọn:
   - Node.js version: **20.x** hoặc mới hơn (khớp bản dùng khi phát triển).
   - Application root: thư mục chứa mã nguồn (ví dụ `havyfashion`).
   - Application startup file: để trống hoặc `node_modules/.bin/next` tuỳ giao diện Hostinger hiển thị (Hostinger sẽ chạy `npm run start` nếu bạn khai báo script khởi động là `npm start`).
3. Kết nối **Git deployment** (hPanel hỗ trợ pull trực tiếp từ GitHub repo) hoặc tải code lên qua File Manager/FTP.
4. Vào phần **NPM Install** trong giao diện Node.js để cài dependencies (`npm install`), sau đó chạy **npm run build**.
5. Đặt **Startup command**: `npm run start` (ứng dụng sẽ lắng nghe cổng do Hostinger cấp qua biến môi trường `PORT`).
6. Trỏ domain/subdomain vào ứng dụng Node.js này trong hPanel.

Hostinger có hướng dẫn/mẫu chính thức cho Next.js tại: `github.com/hostinger/deploy-nextjs` — có thể tham khảo nếu giao diện hPanel thay đổi.

### Lựa chọn B — Hostinger VPS (khuyến nghị nếu cần toàn quyền kiểm soát)

1. Thuê gói **VPS** (Ubuntu), SSH vào server.
2. Cài Node.js (khuyến nghị dùng `nvm` để quản lý phiên bản):
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
   nvm install 20
   ```
3. Clone repo GitHub:
   ```bash
   git clone https://github.com/<ten-tai-khoan>/<ten-repo>.git
   cd <ten-repo>
   npm install
   npm run build
   ```
4. Cài **PM2** để giữ tiến trình Node chạy nền và tự khởi động lại:
   ```bash
   npm install -g pm2
   pm2 start npm --name "ha-vy-fashion" -- start
   pm2 save
   pm2 startup
   ```
5. Cài **Nginx** làm reverse proxy trỏ domain vào cổng Next.js (mặc định 3000), và dùng Certbot để bật HTTPS miễn phí (Let's Encrypt).
6. Trỏ bản ghi DNS của domain (mua qua Hostinger hoặc nơi khác) về IP của VPS.

## 3. Biến môi trường

Nếu sau này bổ sung backend (email, thanh toán...), tạo file `.env.production` trên server (không commit lên Git) chứa các khóa bí mật, và cấu hình lại trong hPanel/PM2 tương ứng.

## 4. Khi có domain thật

Hiện tại `metadataBase` trong `src/app/layout.tsx` đang tạm đặt là `https://havyfashion.vn`. Khi có domain chính thức, cập nhật lại giá trị này để Open Graph/SEO hoạt động chính xác.
