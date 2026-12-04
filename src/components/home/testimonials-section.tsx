"use client";

import { CheckCircle2 } from "lucide-react";

const testimonials = [
  {
    quote:
      "งานติดตั้งมีความเป็นมืออาชีพสูงมาก ทีมวิศวกรประสานงานกับอินทีเรียตั้งแต่ช่วงเดินท่อไฟ ทำให้สวิตช์และอุปกรณ์ทุกจุดกลมกลืนกับผนังบ้าน ไม่รกตาเลยครับ",
    author: "คุณสมศักดิ์ จิตรสุขใส",
    title: "เจ้าของบ้านเดี่ยว จ.นนทบุรี",
    scope: "The Sovereign Bespoke · KNX + Lighting",
  },
  {
    quote:
      "ประทับใจตรงที่ระบบทำงานได้เร็วและเสถียร แม้ช่วงที่เน็ตบ้านมีปัญหาก็ยังกดเปิด-ปิดไฟและเช็คกล้องในบ้านได้ตามปกติ บริการหลังการขายตอบไวมากค่ะ",
    author: "คุณพิมพ์มาดา วิริยะพันธ์",
    title: "เจ้าของเพนท์เฮาส์ สุขุมวิท กรุงเทพฯ",
    scope: "The Manor Signature · Security + CCTV 4K",
  },
  {
    quote:
      "ทางรีสอร์ทต้องการระบบเสียงและแสงที่ควบคุมง่ายสำหรับพนักงาน Neighbor Houses ออกแบบหน้าจอควบคุมให้กดปุ่มเดียวจบ แขกที่มาพักชื่นชมมากครับ",
    author: "คุณนพรัตน์ สุขสวัสดิ์",
    title: "เจ้าของธุรกิจบูทีครีสอร์ท จ.เชียงใหม่",
    scope: "Commercial Integration · Audio + Automation",
  },
  {
    quote:
      "ชอบที่สุดคือไม่มีค่าบริการรายเดือนแอบแฝง และคุณพ่อคุณแม่ใช้งานง่ายมาก ไม่ต้องคอยเปิดหลายแอปเหมือนเมื่อก่อน ช่วยประหยัดค่าไฟได้ชัดเจนด้วยครับ",
    author: "คุณวิชัย เจริญทรัพย์",
    title: "เจ้าของบ้านพักอาศัย จ.ปทุมธานี",
    scope: "The Manor Signature · Climate + Lighting",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-16 md:py-24 border-b border-[#E0DCD1]">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6C5B] mb-3">
            FROM HOMEOWNERS
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#2B2B26] leading-[1.18]">
            ความไว้วางใจจากเจ้าของบ้าน
            <span className="block mt-1 font-serif italic font-normal text-[#5E6C5B]">
              ที่ใช้งานจริงในชีวิตประจำวัน
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-[#FAF8F2] p-8 border border-[#E0DCD1] flex flex-col justify-between"
            >
              <div>
                <p className="font-serif italic text-[#2B2B26] text-base sm:text-lg leading-relaxed mb-6">
                  “{t.quote}”
                </p>
              </div>

              <div className="pt-5 border-t border-[#E0DCD1] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-semibold text-sm text-[#2B2B26]">{t.author}</h4>
                  <p className="text-xs text-[#5A5A52] mt-0.5">{t.title}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-[#F4F1E9] text-[#5E6C5B] border border-[#E0DCD1]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.scope}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
