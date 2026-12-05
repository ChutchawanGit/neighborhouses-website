"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  Lightbulb,
  Music,
  Shield,
  Sliders,
  Video,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

const modules = [
  {
    num: "01",
    code: "LIGHTING",
    title: "ระบบแสงสว่างอัจฉริยะ",
    description:
      "ปรับอุณหภูมิสีและระดับแสงตามจังหวะชีวภาพ ควบคุมผ่านสวิตช์ผนังดีไซน์เรียบ",
    href: "/services/lighting",
    icon: Lightbulb,
    tileClass: "bg-[#D6BE8A] text-[#162A2B] border-[#D6BE8A]",
    mutedClass: "text-[#162A2B]/80",
    chipClass: "bg-[#162A2B]/10 text-[#162A2B]",
    spanClass: "lg:col-span-2",
  },
  {
    num: "02",
    code: "AI CCTV 4K",
    title: "กล้องวงจรปิด 4K",
    description: "ตรวจจับบุคคลและรถ บันทึกข้อมูลลงเครื่อง NVR ภายในบ้าน 100%",
    href: "/services/cctv",
    icon: Video,
    tileClass: "bg-[#1E3738] text-[#FDFCF7] border-white/15",
    mutedClass: "text-[#FDFCF7]/75",
    chipClass: "bg-white/10 text-[#E5E3BC]",
    spanClass: "lg:col-span-1",
  },
  {
    num: "03",
    code: "SECURITY",
    title: "ความปลอดภัยรอบบ้าน",
    description: "Digital Door Lock สแกนใบหน้า 3D และเซ็นเซอร์แจ้งเตือนทันที",
    href: "/services/security",
    icon: Shield,
    tileClass: "bg-[#F4F1E9] text-[#162A2B] border-[#E0DCD1]",
    mutedClass: "text-[#5A5A52]",
    chipClass: "bg-[#162A2B]/8 text-[#162A2B]",
    spanClass: "lg:col-span-1",
  },
  {
    num: "04",
    code: "AUTOMATION",
    title: "ระบบบ้านอัตโนมัติ",
    description:
      "รวมม่านไฟฟ้า แอร์ และแสงสว่างเป็น One-Touch Scene ทำงานร่วมกันทั้งหลัง",
    href: "/services/automation",
    icon: Cpu,
    tileClass: "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC]",
    mutedClass: "text-[#162A2B]/80",
    chipClass: "bg-[#162A2B]/10 text-[#162A2B]",
    spanClass: "lg:col-span-2",
  },
  {
    num: "05",
    code: "ACOUSTICS",
    title: "ระบบเสียง Multi-Room",
    description: "ซ่อนลำโพง Hi-Res ฝังฝ้าเพดานอย่างกลมกลืน ไร้สายรกตา",
    href: "/services/audio",
    icon: Music,
    tileClass: "bg-[#D4E0DC] text-[#162A2B] border-[#D4E0DC]",
    mutedClass: "text-[#162A2B]/80",
    chipClass: "bg-[#162A2B]/10 text-[#162A2B]",
    spanClass: "lg:col-span-1",
  },
  {
    num: "06",
    code: "CLIMATE & ENERGY",
    title: "ระบบแอร์และจัดการพลังงาน",
    description:
      "ควบคุมแอร์ ระบบเติมอากาศ ERV และวัดการใช้ไฟฟ้าแบบเรียลไทม์ ลดค่าไฟระยะยาว",
    href: "/services/appliances",
    icon: Sliders,
    tileClass: "bg-[#E8D8C3] text-[#162A2B] border-[#E8D8C3]",
    mutedClass: "text-[#162A2B]/80",
    chipClass: "bg-[#162A2B]/10 text-[#162A2B]",
    spanClass: "lg:col-span-2",
  },
];

export function FrameworkGridSection() {
  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#D6BE8A] mb-3">
                02 // SYSTEM FRAMEWORK
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.28] text-balance">
                6 โมดูลวิศวกรรมที่ออกแบบให้ทำงานร่วมกัน
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5E3BC] hover:underline shrink-0"
            >
              <span>ดูรายละเอียดระบบทั้งหมด</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </BlurFade>

        {/* Modular Color-Block Architectural Grid (Dropbox Framework Inspired) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {modules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <BlurFade
                key={mod.code}
                delay={0.05 * (idx + 1)}
                className={mod.spanClass}
              >
                <Link
                  href={mod.href}
                  className={`group relative h-full min-h-[210px] sm:min-h-[230px] rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${mod.tileClass}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest ${mod.chipClass}`}
                      >
                        {mod.num} · {mod.code}
                      </span>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${mod.chipClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-2">
                          {mod.title}
                        </h3>
                        <p className={`text-sm leading-relaxed max-w-md ${mod.mutedClass}`}>
                          {mod.description}
                        </p>
                      </div>
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${mod.chipClass}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FrameworkGridSection;
