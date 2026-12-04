"use client";

import { Cpu, EyeOff, Server } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

const pillars = [
  {
    icon: Server,
    title: "เสถียรแม้อินเทอร์เน็ตล่ม",
    description:
      "ประมวลผลผ่าน Local Hub ภายในบ้าน สวิตช์ไฟและระบบความปลอดภัยทำงานได้ปกติแม้เน็ตขัดข้อง",
  },
  {
    icon: EyeOff,
    title: "ซ่อนสายกลมกลืนกับสถาปัตยกรรม",
    description:
      "ประสานงานกับสถาปนิกตั้งแต่ขั้นทำแบบไฟฟ้า เก็บงานเดินสายเรียบร้อย ไม่กระทบดีไซน์ผนังและฝ้า",
  },
  {
    icon: Cpu,
    title: "มาตรฐานเปิด ไม่ผูกขาดแบรนด์",
    description:
      "รองรับ KNX, Matter และ Apple HomeKit รวมทุกอุปกรณ์ในแอปเดียว และไม่มีค่าบริการรายเดือน",
  },
];

export function DifferenceSection() {
  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5E3BC] mb-4">
              WHY NEIGHBOR HOUSES
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.3] mb-4">
              อุปกรณ์ทั่วไปเชื่อมแค่ Wi-Fi
              <span className="block mt-1.5 font-medium text-[#E5E3BC]">
                ระบบของเราวางโครงสร้างเหมือนงานวิศวกรรมอาคาร
              </span>
            </h2>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <BlurFade key={idx} delay={0.1 * (idx + 1)}>
                <div className="h-full rounded-3xl bg-[#1E3738]/80 border border-white/10 hover:border-[#E5E3BC]/30 transition-colors p-8">
                  <div className="w-11 h-11 rounded-2xl bg-[#E5E3BC]/15 text-[#E5E3BC] flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#FDFCF7] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#FDFCF7]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DifferenceSection;
