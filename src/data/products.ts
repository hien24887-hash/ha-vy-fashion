export type Product = {
  slug: string;
  name: string;
  categorySlug: "nu" | "nam" | "phu-kien";
  shortDesc: string;
  description: string;
  material: string;
  price: number;
  compareAtPrice?: number;
  sizes: string[];
  colors: { name: string; hex: string }[];
  accentFrom: string;
  accentTo: string;
  featured?: boolean;
};

export const products: Product[] = [
  // Nữ
  {
    slug: "dam-lua-odessa",
    name: "Đầm Lụa Odessa",
    categorySlug: "nu",
    shortDesc: "Đầm lụa dáng suông, thắt eo lụa cùng tông",
    description:
      "Được dựng từ lụa tơ tằm nguyên bản, Odessa mang dáng suông thanh thoát với đường cắt tối giản, tôn lên vóc dáng một cách tự nhiên. Từng đường viền được may tay tỉ mỉ tại xưởng may riêng của Ha Vy, đảm bảo độ rủ hoàn hảo trong mọi chuyển động.",
    material: "100% lụa tơ tằm cao cấp",
    price: 18500000,
    compareAtPrice: 22000000,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Vàng Cát", hex: "#c9a768" },
      { name: "Đen Huyền", hex: "#17140f" },
    ],
    accentFrom: "#3a3324",
    accentTo: "#c9a768",
    featured: true,
  },
  {
    slug: "ao-khoac-da-elan",
    name: "Áo Khoác Dạ Élan",
    categorySlug: "nu",
    shortDesc: "Áo khoác dạ len cashmere, form oversized",
    description:
      "Élan là lời khẳng định cho mùa đông thanh lịch — form oversized được cân chỉnh khéo léo để giữ vẻ nữ tính, dệt từ len cashmere nhập khẩu Ý, ấm áp mà không nặng nề. Cúc áo được chế tác từ sừng tự nhiên, khắc logo Ha Vy.",
    material: "90% len cashmere, 10% lụa lót",
    price: 26900000,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Be Sương", hex: "#e2d9c4" },
      { name: "Nâu Đất", hex: "#4a463e" },
    ],
    accentFrom: "#4a463e",
    accentTo: "#e2d9c4",
    featured: true,
  },
  {
    slug: "chan-vay-midi-serene",
    name: "Chân Váy Midi Serene",
    categorySlug: "nu",
    shortDesc: "Chân váy midi xếp ly, vải wool blend",
    description:
      "Serene tôn vinh sự chuyển động qua từng lớp xếp ly mềm mại, được xử lý nhiệt để giữ nếp bền vững theo thời gian. Một mảnh ghép thiết yếu cho tủ đồ công sở sang trọng.",
    material: "Wool blend cao cấp",
    price: 12800000,
    sizes: ["S", "M", "L"],
    colors: [{ name: "Xám Trầm", hex: "#4a463e" }],
    accentFrom: "#2a251d",
    accentTo: "#9c7a3d",
  },
  {
    slug: "ao-so-mi-lua-camille",
    name: "Áo Sơ Mi Lụa Camille",
    categorySlug: "nu",
    shortDesc: "Sơ mi lụa cổ điển, cúc trai tự nhiên",
    description:
      "Camille kết hợp form dáng sơ mi kinh điển với chất lụa rơi mềm, đường cổ được dựng thủ công để giữ phom dáng qua thời gian dài sử dụng. Phù hợp cho cả môi trường công sở lẫn dạ tiệc.",
    material: "100% lụa satin",
    price: 9800000,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Trắng Ngà", hex: "#f1ece1" },
      { name: "Vàng Cát", hex: "#c9a768" },
    ],
    accentFrom: "#e2d9c4",
    accentTo: "#9c7a3d",
  },
  {
    slug: "dam-maxi-aurora",
    name: "Đầm Maxi Aurora",
    categorySlug: "nu",
    shortDesc: "Đầm dạ hội tay dài, đính kết thủ công",
    description:
      "Aurora được tạo nên cho những khoảnh khắc cần được ghi nhớ — phần đính kết pha lê được thực hiện hoàn toàn thủ công, mất hơn 40 giờ cho mỗi chiếc đầm. Thiết kế tay dài, xẻ tà nhẹ nhàng nhưng đầy uy lực.",
    material: "Lụa organza & pha lê Swarovski",
    price: 45000000,
    sizes: ["S", "M"],
    colors: [{ name: "Đen Huyền", hex: "#17140f" }],
    accentFrom: "#17140f",
    accentTo: "#9c7a3d",
    featured: true,
  },
  {
    slug: "blazer-len-valentina",
    name: "Blazer Len Valentina",
    categorySlug: "nu",
    shortDesc: "Blazer form vai vuông, cấu trúc chuẩn",
    description:
      "Valentina được thiết kế theo phom vai vuông kinh điển, tôn dáng và truyền tải sự tự tin. Lớp lót lụa bên trong mang lại cảm giác thoải mái suốt cả ngày dài.",
    material: "Len wool Ý, lót lụa",
    price: 21500000,
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Đen Huyền", hex: "#17140f" },
      { name: "Be Sương", hex: "#e2d9c4" },
    ],
    accentFrom: "#1c1812",
    accentTo: "#c9a768",
  },
  // Nam
  {
    slug: "vest-hai-manh-monsieur",
    name: "Vest Hai Mảnh Monsieur",
    categorySlug: "nam",
    shortDesc: "Vest hai mảnh may đo, vải len Ý",
    description:
      "Monsieur là tinh hoa của nghệ thuật may đo — từng đường kim mũi chỉ được thực hiện bởi nghệ nhân với hơn 20 năm kinh nghiệm. Phom dáng cân đối tôn lên thần thái lịch lãm, bản lĩnh.",
    material: "100% len Ý Vitale Barberis",
    price: 32000000,
    sizes: ["48", "50", "52", "54"],
    colors: [
      { name: "Xanh Than", hex: "#2a251d" },
      { name: "Đen Huyền", hex: "#17140f" },
    ],
    accentFrom: "#1c1812",
    accentTo: "#4a463e",
    featured: true,
  },
  {
    slug: "ao-khoac-da-lam-heritage",
    name: "Áo Khoác Dạ Lạm Heritage",
    categorySlug: "nam",
    shortDesc: "Áo khoác dạ dáng dài, form Anh cổ điển",
    description:
      "Heritage lấy cảm hứng từ trang phục quý tộc Anh thế kỷ 19, được tái hiện với chất dạ nhập khẩu nặng và ấm. Một khoản đầu tư bền vững qua nhiều mùa đông.",
    material: "Dạ len cao cấp 600gsm",
    price: 28900000,
    sizes: ["M", "L", "XL"],
    colors: [{ name: "Nâu Đất", hex: "#4a463e" }],
    accentFrom: "#2a251d",
    accentTo: "#9c7a3d",
  },
  {
    slug: "so-mi-lua-artisan",
    name: "Sơ Mi Lụa Artisan",
    categorySlug: "nam",
    shortDesc: "Sơ mi lụa nam, cổ classic, cúc sừng",
    description:
      "Artisan mang lại cảm giác rơi mềm đặc trưng của lụa cao cấp, đường cổ classic và cúc sừng tự nhiên chế tác thủ công tạo nên vẻ thanh lịch không phô trương.",
    material: "100% lụa mulberry",
    price: 11200000,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Trắng Ngà", hex: "#f1ece1" },
      { name: "Xanh Than", hex: "#2a251d" },
    ],
    accentFrom: "#e2d9c4",
    accentTo: "#4a463e",
  },
  {
    slug: "quan-tay-wool-oscar",
    name: "Quần Tây Wool Oscar",
    categorySlug: "nam",
    shortDesc: "Quần tây wool, form slim tinh gọn",
    description:
      "Oscar được cắt may với độ chính xác cao, ống quần thẳng thanh mảnh tôn dáng người mặc. Chất wool co giãn nhẹ mang lại sự thoải mái tối đa khi vận động.",
    material: "Wool blend co giãn",
    price: 8900000,
    sizes: ["29", "30", "31", "32", "34"],
    colors: [{ name: "Xám Trầm", hex: "#4a463e" }],
    accentFrom: "#2a251d",
    accentTo: "#9c7a3d",
  },
  {
    slug: "ao-len-cashmere-hugo",
    name: "Áo Len Cashmere Hugo",
    categorySlug: "nam",
    shortDesc: "Áo len cổ tròn, cashmere nguyên bản",
    description:
      "Hugo được dệt hoàn toàn từ sợi cashmere nguyên bản, mềm mại và nhẹ tênh trên da nhưng vẫn giữ ấm vượt trội. Một item thiết yếu cho phong cách smart-casual.",
    material: "100% cashmere Mongolia",
    price: 15600000,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Be Sương", hex: "#e2d9c4" },
      { name: "Đen Huyền", hex: "#17140f" },
    ],
    accentFrom: "#4a463e",
    accentTo: "#e2d9c4",
  },
  {
    slug: "blazer-linen-marchetti",
    name: "Blazer Linen Marchetti",
    categorySlug: "nam",
    shortDesc: "Blazer linen không lót, form thoáng",
    description:
      "Marchetti phù hợp cho khí hậu nhiệt đới, chất linen thoáng khí kết hợp phom dáng không lót giúp người mặc luôn thoải mái mà vẫn giữ vẻ chỉn chu.",
    material: "100% linen Bỉ",
    price: 17400000,
    sizes: ["48", "50", "52"],
    colors: [{ name: "Vàng Cát", hex: "#c9a768" }],
    accentFrom: "#9c7a3d",
    accentTo: "#e2d9c4",
  },
  // Phụ kiện
  {
    slug: "tui-xach-aurelie",
    name: "Túi Xách Aurélie",
    categorySlug: "phu-kien",
    shortDesc: "Túi xách da bò thật, khóa vàng 18K",
    description:
      "Aurélie được chế tác từ da bò thật thuộc loại full-grain, khóa mạ vàng 18K được đánh bóng thủ công. Không gian bên trong được tối ưu cho những vật dụng thiết yếu hằng ngày.",
    material: "Da bò full-grain, khóa mạ vàng 18K",
    price: 24500000,
    sizes: ["Một size"],
    colors: [
      { name: "Nâu Đất", hex: "#4a463e" },
      { name: "Đen Huyền", hex: "#17140f" },
    ],
    accentFrom: "#4a463e",
    accentTo: "#9c7a3d",
    featured: true,
  },
  {
    slug: "giay-da-oxford-remi",
    name: "Giày Da Oxford Rémi",
    categorySlug: "phu-kien",
    shortDesc: "Giày Oxford da bò, đế da khâu tay",
    description:
      "Rémi được hoàn thiện qua hơn 200 công đoạn thủ công, đế da khâu Goodyear Welt cho phép sửa chữa và sử dụng bền bỉ qua nhiều thập kỷ.",
    material: "Da bò Ý, đế da Goodyear Welt",
    price: 16800000,
    sizes: ["39", "40", "41", "42", "43"],
    colors: [{ name: "Nâu Đất", hex: "#4a463e" }],
    accentFrom: "#2a251d",
    accentTo: "#c9a768",
  },
  {
    slug: "khan-lua-monogram",
    name: "Khăn Lụa Monogram",
    categorySlug: "phu-kien",
    shortDesc: "Khăn lụa vuông, họa tiết monogram HV",
    description:
      "Được in bằng kỹ thuật lụa truyền thống, khăn Monogram khắc họa họa tiết chữ lồng HV cách điệu — điểm nhấn tinh tế cho bất kỳ trang phục nào.",
    material: "100% lụa twill",
    price: 6200000,
    sizes: ["90x90 cm"],
    colors: [
      { name: "Vàng Cát", hex: "#c9a768" },
      { name: "Đen Huyền", hex: "#17140f" },
    ],
    accentFrom: "#c9a768",
    accentTo: "#17140f",
  },
  {
    slug: "that-lung-da-bespoke",
    name: "Thắt Lưng Da Bespoke",
    categorySlug: "phu-kien",
    shortDesc: "Thắt lưng da thật, khóa bạc chạm khắc",
    description:
      "Được đo ni theo yêu cầu, thắt lưng Bespoke kết hợp da bò thuộc chậm truyền thống cùng khóa bạc 925 chạm khắc họa tiết riêng của Ha Vy.",
    material: "Da bò thuộc chậm, khóa bạc 925",
    price: 8400000,
    sizes: ["90cm", "95cm", "100cm", "105cm"],
    colors: [{ name: "Đen Huyền", hex: "#17140f" }],
    accentFrom: "#17140f",
    accentTo: "#4a463e",
  },
  {
    slug: "kinh-mat-heiress",
    name: "Kính Mát Heiress",
    categorySlug: "phu-kien",
    shortDesc: "Kính mát gọng acetate, tròng phân cực",
    description:
      "Heiress sở hữu gọng acetate Ý được đánh bóng 9 lớp, tròng kính phân cực chống UV400 bảo vệ toàn diện mà vẫn giữ được nét sang trọng, hiện đại.",
    material: "Acetate Ý, tròng phân cực UV400",
    price: 9200000,
    sizes: ["Một size"],
    colors: [
      { name: "Đen Huyền", hex: "#17140f" },
      { name: "Vàng Cát", hex: "#c9a768" },
    ],
    accentFrom: "#17140f",
    accentTo: "#9c7a3d",
  },
  {
    slug: "vong-co-perle",
    name: "Vòng Cổ Perle",
    categorySlug: "phu-kien",
    shortDesc: "Vòng cổ ngọc trai Akoya, khóa vàng 18K",
    description:
      "Perle được xâu chuỗi từ ngọc trai Akoya tự nhiên tuyển chọn kỹ lưỡng theo độ tròn và ánh sáng, khóa cài mạ vàng 18K hoàn thiện tinh xảo.",
    material: "Ngọc trai Akoya, khóa vàng 18K",
    price: 32800000,
    sizes: ["42cm"],
    colors: [{ name: "Trắng Ngọc Trai", hex: "#f1ece1" }],
    accentFrom: "#e2d9c4",
    accentTo: "#c9a768",
    featured: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
