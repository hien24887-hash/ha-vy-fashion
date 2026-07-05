import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { ProductArt } from "@/components/ProductArt";
import { SectionLabel } from "@/components/SectionLabel";
import { ZaloButton } from "@/components/ZaloButton";

export const metadata: Metadata = {
  title: "Về Chúng Tôi",
  description:
    "Câu chuyện thương hiệu Ha Vy Fashion — nơi di sản thủ công Việt Nam hội tụ cùng tinh thần thiết kế đương đại.",
};

const values = [
  {
    title: "Thủ Công Tinh Xảo",
    body: "Mỗi sản phẩm được hoàn thiện bởi những nghệ nhân giàu kinh nghiệm, với quy trình kiểm định chất lượng nghiêm ngặt qua từng công đoạn.",
  },
  {
    title: "Chất Liệu Thượng Hạng",
    body: "Chúng tôi tuyển chọn chất liệu từ các nhà cung cấp uy tín tại Ý, Nhật Bản và Việt Nam, đảm bảo nguồn gốc minh bạch và chất lượng vượt trội.",
  },
  {
    title: "Trải Nghiệm Cá Nhân Hóa",
    body: "Phục vụ theo hình thức tư vấn riêng (by appointment), giúp mỗi khách hàng nhận được sự chăm sóc và tư vấn trọn vẹn nhất.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-line bg-ivory">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8">
          <Reveal>
            <SectionLabel>Câu Chuyện Thương Hiệu</SectionLabel>
            <h1 className="font-serif-display text-balance mt-5 text-4xl text-ink sm:text-5xl">
              Di Sản Thủ Công, Ngôn Ngữ Đương Đại
            </h1>
            <p className="mt-6 leading-relaxed text-ink-soft">
              Ha Vy Fashion ra đời từ khát vọng đưa tay nghề thủ công Việt
              Nam vươn tầm quốc tế, đồng thời giữ trọn tinh thần thanh lịch,
              tối giản trong từng thiết kế. Chúng tôi không chạy theo xu
              hướng nhất thời, mà hướng đến những giá trị bền vững — nơi mỗi
              sản phẩm là một tác phẩm được đầu tư trọn vẹn về thời gian và
              tâm huyết.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-deep">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <ProductArt
              accentFrom="#2a251d"
              accentTo="#9c7a3d"
              label="Xưởng may Ha Vy"
              className="aspect-[4/5] w-full"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionLabel>Xưởng May</SectionLabel>
            <h2 className="font-serif-display mt-4 text-3xl text-ink">
              Nơi Từng Đường Kim Được Kể Bằng Cả Tâm Huyết
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Tại xưởng may riêng của Ha Vy, mỗi thiết kế được hoàn thiện qua
              hàng chục giờ lao động thủ công của những nghệ nhân giàu kinh
              nghiệm nhất — từ cắt vải, may viền cho đến hoàn thiện chi tiết
              cuối cùng. Chính sự tỉ mỉ ấy tạo nên giá trị bền vững của một
              sản phẩm xa xỉ thực thụ.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Reveal>
            <SectionLabel>Giá Trị Cốt Lõi</SectionLabel>
            <h2 className="font-serif-display mt-4 text-3xl text-ink sm:text-4xl">
              Điều Làm Nên Ha Vy
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.1}>
                <span className="font-serif-display text-3xl text-gold-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif-display mt-3 text-xl text-ink">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {value.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-24 text-center sm:px-8">
          <Reveal>
            <h2 className="font-serif-display text-3xl sm:text-4xl">
              Trải Nghiệm Ha Vy Cùng Chúng Tôi
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ZaloButton className="mt-2" />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
