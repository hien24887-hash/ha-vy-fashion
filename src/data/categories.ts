export type Category = {
  slug: string;
  name: string;
  tagline: string;
  accentFrom: string;
  accentTo: string;
};

export const categories: Category[] = [
  {
    slug: "nu",
    name: "Nữ",
    tagline: "Đường nét thanh lịch, chất liệu thượng hạng",
    accentFrom: "#3a3324",
    accentTo: "#9c7a3d",
  },
  {
    slug: "nam",
    name: "Nam",
    tagline: "Bản lĩnh tinh tế trong từng đường may",
    accentFrom: "#1c1812",
    accentTo: "#4a463e",
  },
  {
    slug: "phu-kien",
    name: "Phụ Kiện",
    tagline: "Điểm nhấn hoàn thiện phong cách",
    accentFrom: "#4a3a1f",
    accentTo: "#c9a768",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
