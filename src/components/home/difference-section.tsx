"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Cpu, EyeOff, Server } from "lucide-react";

const pillars = [
  {
    icon: Server,
    title: "เสถียรแม้อินเทอร์เน็ตล่ม",
    description:
      "ประมวลผลคำสั่งบน Local Hub ภายในบ้าน (ตอบสนอง < 12ms) สวิตช์ไฟและระบบความปลอดภัยทำงานได้ปกติแม้ผู้ให้บริการอินเทอร์เน็ตขัดข้อง",
  },
  {
    icon: EyeOff,
    title: "กลมกลืนกับงานสถาปัตยกรรม",
    description:
      "ประสานงานร่วมกับสถาปนิกและอินทีเรียตั้งแต่ขั้นทำแบบไฟฟ้า ซ่อนสายและโมดูลควบคุมอย่างเรียบร้อย ไม่กระทบความสวยงามของผนังและฝ้า",
  },
  {
    icon: Cpu,
    title: "มาตรฐานเปิด ไม่ผูกขาดแบรนด์",
    description:
      "รองรับโปรโตคอลสากล KNX, Matter, Zigbee 3.0 และ Apple HomeKit ควบคุมทุกอย่างในแอปเดียว และสามารถต่อยอดอุปกรณ์ในอนาคตได้อิสระ",
  },
];

export function DifferenceSection() {
  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-16 md:py-24">
      <div className="container">
        {/* Centered Editorial Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5E3BC] mb-4">
            THE DIFFERENCE
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.18] mb-5">
            อุปกรณ์ทั่วไปเชื่อมแค่ Wi-Fi
            <span className="block mt-1 font-serif italic font-normal text-[#E5E3BC]">
              ระบบของเราวางโครงสร้างเหมือนงานวิศวกรรมอาคาร
            </span>
          </h2>
          <p className="text-base text-[#FDFCF7]/75 leading-relaxed max-w-2xl mx-auto">
            ปัญหาหลักของ Smart Home ที่ซื้อมาติดเองคือ สัญญาณหลุดบ่อย แอปแยกกันคนละยี่ห้อ และใช้งานไม่ได้เมื่อเน็ตบ้านมีปัญหา
            Neighbor Houses จึงออกแบบระบบเป็นโครงข่ายเฉพาะทางที่แยกอิสระจาก Wi-Fi ทั่วไป
          </p>
        </div>

        {/* Realistic System Status Card (Transparent Illustration) */}
        <div className="max-w-2xl mx-auto mb-14">
          <div className="rounded-3xl bg-[#FAF8F2] text-[#2B2B26] p-6 sm:p-8 border border-[#E0DCD1] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E0DCD1]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E6C5B]">
                  UNIFIED LOCAL CONTROLLER · EXAMPLE
                </p>
                <h3 className="text-lg font-semibold text-[#2B2B26] mt-0.5">
                  สถานะระบบบ้านพักอาศัย — ทำงานปกติ (Local Mode)
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5E3BC] text-[#162A2B] text-xs font-semibold">
                <Check className="w-3.5 h-3.5" />
                Uptime 99.98%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-5">
              <div className="p-4 rounded-2xl bg-[#F4F1E9] border border-[#E0DCD1]">
                <p className="text-[11px] text-[#5A5A52] mb-1">Local Response</p>
                <p className="text-xl font-semibold text-[#162A2B]">&lt; 12 ms</p>
                <p className="text-[11px] text-[#5E6C5B] mt-1">ไม่ง้อ Cloud ภายนอก</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F4F1E9] border border-[#E0DCD1]">
                <p className="text-[11px] text-[#5A5A52] mb-1">Active Nodes</p>
                <p className="text-xl font-semibold text-[#162A2B]">48 จุด</p>
                <p className="text-[11px] text-[#5E6C5B] mt-1">ไฟ · แอร์ · ม่าน · กล้อง</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F4F1E9] border border-[#E0DCD1]">
                <p className="text-[11px] text-[#5A5A52] mb-1">Monthly Fee</p>
                <p className="text-xl font-semibold text-[#162A2B]">0 บาท</p>
                <p className="text-[11px] text-[#5E6C5B] mt-1">ไม่มีค่าเช่าเซิร์ฟเวอร์</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5A5A52]">
              <span>* ภาพจำลองหน้าจอควบคุมระบบจริงสำหรับเจ้าของบ้าน</span>
              <Link
                href="/projects"
                className="font-semibold text-[#162A2B] hover:underline inline-flex items-center gap-1"
              >
                <span>ดูตัวอย่างผลงานติดตั้งจริง</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 3 Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="rounded-3xl bg-[#1E3738] border border-white/10 p-7"
              >
                <div className="w-11 h-11 rounded-full bg-[#E5E3BC]/15 border border-[#E5E3BC]/30 text-[#E5E3BC] flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#FDFCF7] mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#FDFCF7]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Button
            asChild
            variant="outline"
            className="rounded-full bg-transparent border-white/25 text-[#FDFCF7] hover:bg-white/10 hover:text-[#FDFCF7] px-7 py-5 h-auto text-xs font-semibold tracking-wide"
          >
            <Link href="/services">ดูรายละเอียดสถาปัตยกรรมระบบทั้งหมด</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default DifferenceSection;
