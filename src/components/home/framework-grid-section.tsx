"use client";

import React, { useState } from "react";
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

interface SystemModule {
  num: string;
  code: string;
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  image: string;
  metric: string;
}

const modules: SystemModule[] = [
  {
    num: "01",
    code: "LIGHTING",
    title: "ระบบแสงสว่างอัจฉริยะ",
    description:
      "ปรับอุณหภูมิสี 2200K–5000K และระดับความสว่างตามช่วงเวลาของวันอย่างแนบเนียน",
    href: "/services/lighting",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=1600&auto=format&fit=crop",
    metric: "2200K – 5000K",
  },
  {
    num: "02",
    code: "AI CCTV 4K",
    title: "กล้องวงจรปิด 4K AI",
    description:
      "ตรวจจับบุคคลและยานพาหนะ บันทึกลงเครื่อง NVR ภายในบ้านเพื่อความเป็นส่วนตัว 100%",
    href: "/services/cctv",
    icon: Video,
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1600&auto=format&fit=crop",
    metric: "100% LOCAL NVR",
  },
  {
    num: "03",
    code: "SECURITY",
    title: "ความปลอดภัยรอบบ้าน",
    description:
      "Digital Door Lock สแกนใบหน้า 3D และเซ็นเซอร์รอบตัวบ้านแจ้งเตือนฉุกเฉินทันที",
    href: "/services/security",
    icon: Shield,
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1600&auto=format&fit=crop",
    metric: "< 0.3s ACCESS",
  },
  {
    num: "04",
    code: "AUTOMATION",
    title: "ระบบบ้านอัตโนมัติ",
    description:
      "รวมม่าน แอร์ และแสงสว่างทั้งหลังเป็น One-Touch Scene ทำงานประสานกันในสัมผัสเดียว",
    href: "/services/automation",
    icon: Cpu,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    metric: "KNX · MATTER",
  },
  {
    num: "05",
    code: "ACOUSTICS",
    title: "ระบบเสียง Multi-Room",
    description:
      "ซ่อนลำโพง Hi-Res ฝังฝ้าเพดานอย่างกลมกลืน สตรีมเพลงแยกโซนหรือพร้อมกันทั้งบ้าน",
    href: "/services/audio",
    icon: Music,
    image:
      "https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=1600&auto=format&fit=crop",
    metric: "24-BIT HI-RES",
  },
  {
    num: "06",
    code: "CLIMATE",
    title: "แอร์และจัดการพลังงาน",
    description:
      "คุมเครื่องปรับอากาศ ระบบเติมอากาศ ERV กรองฝุ่น PM2.5 และมอนิเตอร์ค่าไฟแบบเรียลไทม์",
    href: "/services/appliances",
    icon: Sliders,
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1600&auto=format&fit=crop",
    metric: "SAVE UP TO 28%",
  },
];

export function FrameworkGridSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="bg-[#0C191A] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#D6BE8A] mb-3">
                02 // ARCHITECTURAL SYSTEM GALLERY
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.28] text-balance">
                6 โมดูลวิศวกรรมที่ออกแบบให้ทำงานร่วมกัน
                <span className="block mt-1.5 font-medium text-[#E5E3BC]">
                  วางเมาส์หรือแตะเพื่อขยายดูแต่ละระบบ
                </span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D6BE8A] hover:underline shrink-0"
            >
              <span>ดูบริการทั้งหมด</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </BlurFade>

        {/* DESKTOP: Interactive Expanding Horizontal Architectural Gallery (Awwwards Style) */}
        <div className="hidden lg:flex gap-3 h-[490px] w-full">
          {modules.map((mod, idx) => {
            const Icon = mod.icon;
            const isActive = idx === activeIdx;
            return (
              <div
                key={mod.code}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative rounded-3xl overflow-hidden border transition-all duration-700 ease-out cursor-pointer ${
                  isActive
                    ? "flex-[3.4] border-[#D6BE8A]/80 shadow-2xl"
                    : "flex-[0.68] border-white/15 hover:border-white/35"
                }`}
              >
                {/* Full-Bleed Architectural Image */}
                <img
                  src={mod.image}
                  alt={mod.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    isActive ? "scale-100 brightness-90" : "scale-110 brightness-50 grayscale-[35%]"
                  }`}
                />
                {/* Editorial Gradient Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#0C191A]/95 via-[#0C191A]/35 to-[#0C191A]/20"
                      : "bg-gradient-to-t from-[#0C191A]/90 via-[#0C191A]/55 to-[#0C191A]/40"
                  }`}
                />

                {/* Top Corner Icon & Metric */}
                <div className="relative z-10 h-full flex flex-col justify-between p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${
                        isActive
                          ? "bg-[#D6BE8A] text-[#162A2B] border-[#FFF5DC]"
                          : "bg-[#0C191A]/70 text-[#E5E3BC] border-white/20"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {isActive && (
                      <span className="px-3 py-1 rounded-full bg-[#0C191A]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] font-semibold tracking-widest text-[#D6BE8A]">
                        {mod.metric}
                      </span>
                    )}
                  </div>

                  {/* Collapsed Vertical Title vs Expanded Full Details */}
                  {isActive ? (
                    <div className="max-w-md">
                      <span className="inline-block font-mono text-xs font-bold tracking-[0.2em] text-[#D6BE8A] mb-2">
                        {mod.num} // {mod.code}
                      </span>
                      <h3 className="text-2xl xl:text-3xl font-bold text-[#FDFCF7] leading-tight mb-2.5">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-[#FDFCF7]/80 leading-relaxed mb-5">
                        {mod.description}
                      </p>
                      <Link
                        href={mod.href}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D6BE8A] text-[#162A2B] hover:bg-[#E5E3BC] text-xs font-bold transition-colors"
                      >
                        <span>สำรวจระบบนี้</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3 pb-2">
                      <span
                        className="font-mono text-[11px] font-bold tracking-[0.22em] text-[#FDFCF7]/80 uppercase whitespace-nowrap"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                      >
                        {mod.code}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#D6BE8A]">
                        {mod.num}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* MOBILE & TABLET: Smooth Horizontal Snap Gallery (Easy to Swipe!) */}
        <div className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.code}
                href={mod.href}
                className="snap-center shrink-0 w-[82vw] sm:w-[360px] rounded-3xl overflow-hidden border border-white/15 bg-[#122324] flex flex-col justify-between shadow-xl"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={mod.image}
                    alt={mod.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#122324] via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full bg-[#0C191A]/85 text-[#D6BE8A] font-mono text-[10px] font-bold">
                      {mod.num} · {mod.code}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#0C191A]/85 text-[#FDFCF7] font-mono text-[10px]">
                      {mod.metric}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-[#D6BE8A]" />
                      <h3 className="text-lg font-bold text-[#FDFCF7]">{mod.title}</h3>
                    </div>
                    <p className="text-xs text-[#FDFCF7]/75 leading-relaxed mb-4">
                      {mod.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6BE8A]">
                    <span>สำรวจระบบนี้</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FrameworkGridSection;
