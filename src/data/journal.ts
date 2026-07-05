export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  accentFrom: string;
  accentTo: string;
};

export const journalPosts: JournalPost[] = [
  {
    slug: "nghe-thuat-may-do",
    title: "Nghệ Thuật May Đo: Khi Từng Đường Kim Kể Một Câu Chuyện",
    excerpt:
      "Tại xưởng may Ha Vy, mỗi thiết kế được hoàn thiện qua hàng chục giờ lao động thủ công của những nghệ nhân giàu kinh nghiệm nhất.",
    content: [
      "Trước khi trở thành một thiết kế hoàn chỉnh, mỗi sản phẩm của Ha Vy đều bắt đầu từ một bản phác thảo được cân nhắc kỹ lưỡng về form dáng, tỉ lệ và chất liệu.",
      "Đội ngũ nghệ nhân của chúng tôi, nhiều người đã gắn bó với nghề hơn hai mươi năm, thực hiện từng công đoạn bằng tay — từ cắt vải, may viền cho đến hoàn thiện chi tiết cuối cùng.",
      "Chính sự tỉ mỉ ấy tạo nên giá trị bền vững của một sản phẩm xa xỉ thực thụ: không chỉ đẹp trong khoảnh khắc, mà còn đồng hành cùng người sở hữu qua nhiều năm tháng.",
    ],
    date: "2026-05-12",
    accentFrom: "#3a3324",
    accentTo: "#9c7a3d",
  },
  {
    slug: "chat-lieu-ben-vung",
    title: "Hành Trình Tìm Kiếm Chất Liệu Bền Vững",
    excerpt:
      "Ha Vy cam kết chỉ sử dụng những chất liệu có nguồn gốc rõ ràng, được tuyển chọn từ các nhà cung cấp uy tín tại Ý, Nhật Bản và Việt Nam.",
    content: [
      "Chúng tôi tin rằng sự xa xỉ thực thụ phải song hành cùng trách nhiệm với môi trường và cộng đồng. Vì vậy, mọi chất liệu tại Ha Vy đều được truy xuất nguồn gốc minh bạch.",
      "Từ lụa tơ tằm Bảo Lộc, len cashmere Mongolia, đến da thuộc chậm truyền thống — mỗi chất liệu đều trải qua quy trình kiểm định nghiêm ngặt trước khi được đưa vào sản xuất.",
      "Đây là cách chúng tôi xây dựng một thương hiệu thời trang xa xỉ mang bản sắc Việt Nam nhưng vẫn đạt chuẩn mực quốc tế.",
    ],
    date: "2026-04-03",
    accentFrom: "#4a463e",
    accentTo: "#e2d9c4",
  },
  {
    slug: "di-san-va-hien-dai",
    title: "Di Sản Và Hiện Đại: Câu Chuyện Thương Hiệu Ha Vy",
    excerpt:
      "Ra đời từ tình yêu dành cho vẻ đẹp cổ điển và tinh thần đổi mới không ngừng, Ha Vy Fashion là hành trình kết nối di sản Việt Nam với ngôn ngữ thời trang đương đại.",
    content: [
      "Ha Vy Fashion được sáng lập với khát vọng đưa tay nghề thủ công Việt Nam vươn tầm quốc tế, đồng thời giữ trọn tinh thần thanh lịch, tối giản trong từng thiết kế.",
      "Chúng tôi không chạy theo xu hướng nhất thời, mà hướng đến những giá trị bền vững — nơi mỗi sản phẩm là một tác phẩm được đầu tư trọn vẹn về thời gian và tâm huyết.",
      "Đó cũng là lý do vì sao Ha Vy lựa chọn phục vụ theo hình thức tư vấn riêng (by appointment), để mỗi khách hàng đều nhận được trải nghiệm cá nhân hóa trọn vẹn nhất.",
    ],
    date: "2026-02-18",
    accentFrom: "#17140f",
    accentTo: "#9c7a3d",
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((p) => p.slug === slug);
}
