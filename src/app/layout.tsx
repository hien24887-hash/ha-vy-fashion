import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ha Vy Fashion — Thời Trang Xa Xỉ",
    template: "%s — Ha Vy Fashion",
  },
  description:
    "Ha Vy Fashion — thương hiệu thời trang xa xỉ Việt Nam, gìn giữ tinh thần thủ công trong từng thiết kế. Đặt lịch tư vấn riêng qua Zalo.",
  metadataBase: new URL("https://ha-vy-fashion.vercel.app"),
  openGraph: {
    title: "Ha Vy Fashion — Thời Trang Xa Xỉ",
    description:
      "Thương hiệu thời trang xa xỉ Việt Nam, gìn giữ tinh thần thủ công trong từng thiết kế.",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
