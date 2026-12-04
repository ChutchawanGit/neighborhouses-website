"use client";

import { Compass, HardHat, Sliders, ShieldCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Compass,
    title: "สำรวจหน้างาน & วางผังระบบ",
    description:
      "ทีมวิศวกรเข้าสำรวจพื้นที่จริงหรือตรวจแบบแปลนไฟฟ้าร่วมกับสถาปนิก พร้อมสรุปจุดติดตั้งและงบประมาณที่ชัดเจน",
  },
  {
    step: "02",
    icon: HardHat,
    title: "เดินสาย & ติดตั้งอุปกรณ์",
    description:
      "เข้าทำงานตามไทม์ไลน์ก่อสร้างหรือรีโนเวท เดินท่อร้อยสายซ่อนอย่างประณีตตามมาตรฐาน วสท. โดยไม่กระทบงานตกแต่งภายใน",
  },
  {
    step: "03",
    icon: Sliders,
    title: "ตั้งค่า Local Hub & ปรับจูน Scene",
    description:
      "โปรแกรมระบบ Local-First เชื่อมต่อแสง ม่าน แอร์ และกล้อง พร้อมปรับแต่ง Scene ให้ตรงกับกิจวัตรของสมาชิกทุกคนในบ้าน",
  },
  {
    step: "04",
    icon: ShieldCheck,
    title: "ส่งมอบงาน & ดูแล On-Site 5 ปี",
    description:
      "อบรมการใช้งานจนคล่องทั้งครอบครัว ส่งมอบเอกสารผังสายไฟ (As-Built Drawing) พร้อมบริการดูแลหลังการขายถึงหน้างาน",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-16 md:py-24">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5E3BC] mb-3">
            HOW WE WORK
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.18]">
            4 ขั้นตอนการทำงานอย่างเป็นระบบ
            <span className="block mt-1 font-serif italic font-normal text-[#E5E3BC]">
              ชัดเจนตั้งแต่แบบร่างจนถึงวันส่งมอบ
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-3xl bg-[#1E3738] border border-white/10 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#E5E3BC]/15 border border-[#E5E3BC]/30 text-[#E5E3BC] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#E5E3BC]/80">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#FDFCF7] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FDFCF7]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
