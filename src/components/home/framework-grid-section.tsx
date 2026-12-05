"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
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
  tagline: string;
  description: string;
  href: string;
  icon: React.ElementType;
  image: string;
  metricLabel: string;
  metricValue: string;
  specs: string[];
}

const modules: SystemModule[] = [
  {
    num: "01",
    code: "CIRCADIAN LIGHTING",
    title: "ระบบแสงสว่างอัจฉริยะ",
    tagline: "แสงที่ปรับเปลี่ยนตามเวลาและอารมณ์ของพื้นที่",
    description:
      "ควบคุมระดับความสว่างและอุณหภูมิสีตั้งแต่ 2200K ถึง 5000K อัตโนมัติ ผสานสวิตช์ผนังดีไซน์สถาปัตยกรรมที่กดใช้งานง่ายสำหรับทุกคนในบ้าน",
    href: "/services/lighting",
    icon: Lightbulb,
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=1600&auto=format&fit=crop",
    metricLabel: "COLOR SPECTRUM",
    metricValue: "2200K — 5000K",
    specs: ["DALI / KNX Dimming", "Circadian Schedule", "Architectural Keypad"],
  },
  {
    num: "02",
    code: "AI SURVEILLANCE",
    title: "กล้องวงจรปิด AI CCTV 4K",
    tagline: "แยกแยะบุคคลและยานพาหนะ บันทึกในบ้าน 100%",
    description:
      "กล้องความละเอียด 4K HDR พร้อมระบบประมวลผล AI แจ้งเตือนเฉพาะเหตุการณ์สำคัญ บันทึกวิดีโอลงเครื่อง NVR ภายในบ้านเพื่อความเป็นส่วนตัวสูงสุด",
    href: "/services/cctv",
    icon: Video,
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1600&auto=format&fit=crop",
    metricLabel: "STORAGE PRIVACY",
    metricValue: "100% LOCAL NVR",
    specs: ["4K Color Night Vision", "Person & Vehicle AI", "Zero Cloud Fee"],
  },
  {
    num: "03",
    code: "BIOMETRIC SECURITY",
    title: "ระบบความปลอดภัยรอบบ้าน",
    tagline: "Digital Door Lock 3D และเซ็นเซอร์รอบตัวบ้าน",
    description:
      "ปลดล็อกประตูด้วยการสแกนใบหน้า 3D และลายนิ้วมือ เชื่อมต่อเซ็นเซอร์ประตู-หน้าต่างเข้ากับระบบไฟและแจ้งเตือนฉุกเฉินทันที",
    href: "/services/security",
    icon: Shield,
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=1600&auto=format&fit=crop",
    metricLabel: "RESPONSE TIME",
    metricValue: "< 0.3 SEC ACCESS",
    specs: ["3D Face Recognition", "Door/Window Sensors", "Perimeter Alarm"],
  },
  {
    num: "04",
    code: "HOME AUTOMATION",
    title: "ระบบบ้านอัตโนมัติ",
    tagline: "สั่งงานม่าน แอร์ และไฟทั้งหลังในสัมผัสเดียว",
    description:
      "สร้าง Scene เฉพาะสำหรับบ้านคุณ เช่น Good Morning, Cinema Mode หรือ Leave Home ให้ทุกอุปกรณ์ทำงานประสานกันอย่างเงียบเชียบและแม่นยำ",
    href: "/services/automation",
    icon: Cpu,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    metricLabel: "CORE PROTOCOL",
    metricValue: "KNX · MATTER",
    specs: ["One-Touch Scenes", "Local Hub Core", "Apple HomeKit Ready"],
  },
  {
    num: "05",
    code: "MULTI-ROOM ACOUSTICS",
    title: "ระบบเสียง Multi-Room Audio",
    tagline: "เสียง Hi-Res ฝังฝ้าเพดานกลมกลืนไร้สายรกตา",
    description:
      "ออกแบบตำแหน่งลำโพงฝังฝ้าตามหลักอะคูสติก สตรีมเพลงแยกอิสระแต่ละห้องหรือเปิดเชื่อมกันทั้งบ้านผ่าน AirPlay 2 และแอปเดียว",
    href: "/services/audio",
    icon: Music,
    image:
      "https://images.unsplash.com/photo-1545127398-14699f92334b?q=80&w=1600&auto=format&fit=crop",
    metricLabel: "AUDIO QUALITY",
    metricValue: "24-BIT HI-RES",
    specs: ["In-Ceiling Speakers", "Multi-Zone Sync", "AirPlay 2 & Spotify"],
  },
  {
    num: "06",
    code: "CLIMATE & ENERGY",
    title: "ระบบแอร์และจัดการพลังงาน",
    tagline: "อากาศบริสุทธิ์พร้อมควบคุมค่าไฟอย่างชาญฉลาด",
    description:
      "เชื่อมต่อเครื่องปรับอากาศและระบบเติมอากาศ ERV กรองฝุ่น PM2.5 อัตโนมัติ พร้อมระบบมอนิเตอร์การใช้ไฟทั้งหลังแบบเรียลไทม์",
    href: "/services/appliances",
    icon: Sliders,
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1600&auto=format&fit=crop",
    metricLabel: "ENERGY SAVING",
    metricValue: "UP TO 28% / YR",
    specs: ["VRV / Split AC Control", "PM2.5 ERV Automation", "Live Energy Meter"],
  },
];

export function FrameworkGridSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = modules[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <section className="bg-[#0D1A1B] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#D6BE8A] mb-3">
                02 // INTEGRATED ENGINEERING MODULES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.28] text-balance">
                6 โมดูลวิศวกรรมที่ออกแบบให้ทำงานร่วมกัน
                <span className="block mt-1.5 font-medium text-[#E5E3BC]">
                  ผสานเทคโนโลยีและสถาปัตยกรรมเป็นหนึ่งเดียว
                </span>
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D6BE8A] hover:underline shrink-0"
            >
              <span>ดูรายละเอียดระบบทั้งหมด</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </BlurFade>

        {/* Master-Detail Architectural Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 5 Cols: Interactive 6-Module Index Selector */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {modules.map((mod, idx) => {
              const Icon = mod.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={mod.code}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`group w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-[#162A2B] border-[#D6BE8A] shadow-lg"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold tracking-widest shrink-0 ${
                        isSelected ? "text-[#D6BE8A]" : "text-[#FDFCF7]/40"
                      }`}
                    >
                      {mod.num}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[#D6BE8A] text-[#162A2B]"
                          : "bg-white/5 text-[#E5E3BC]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`text-sm sm:text-base font-bold truncate ${
                          isSelected ? "text-[#FDFCF7]" : "text-[#FDFCF7]/80"
                        }`}
                      >
                        {mod.title}
                      </h3>
                      <p className="text-xs text-[#FDFCF7]/55 truncate mt-0.5">
                        {mod.tagline}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                      isSelected
                        ? "text-[#D6BE8A] translate-x-0.5"
                        : "text-[#FDFCF7]/30 group-hover:text-[#FDFCF7]/70"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Cinematic Architectural Preview Stage */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl overflow-hidden border border-white/15 bg-[#122324] flex flex-col justify-between shadow-2xl">
              {/* Architectural Visual with Precision Technical HUD Overlay */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#081112]">
                <img
                  key={active.image}
                  src={active.image}
                  alt={active.title}
                  className="w-full h-full object-cover transition-transform duration-700 scale-[1.01]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#122324] via-[#122324]/30 to-transparent" />

                {/* Corner Technical Reticle & Telemetry Readout */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D1A1B]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold tracking-widest text-[#D6BE8A]">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    <span>
                      MODULE {active.num} · {active.code}
                    </span>
                  </span>

                  <div className="px-3 py-1.5 rounded-full bg-[#0D1A1B]/85 backdrop-blur-md border border-white/15 text-right">
                    <span className="block text-[9px] font-mono text-[#FDFCF7]/55 leading-none">
                      {active.metricLabel}
                    </span>
                    <span className="block text-[11px] font-mono font-bold text-[#E5E3BC] mt-0.5 leading-none">
                      {active.metricValue}
                    </span>
                  </div>
                </div>
              </div>

              {/* Detail Readout Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#FDFCF7] mb-2.5">
                    {active.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#FDFCF7]/75 leading-relaxed mb-6">
                    {active.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {active.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1.5 rounded-full bg-[#162A2B] border border-white/15 text-xs font-medium text-[#E5E3BC]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-[#FDFCF7]/55">
                    {active.num} / 06 ARCHITECTURAL SYSTEM
                  </span>
                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D6BE8A] text-[#162A2B] hover:bg-[#E5E3BC] text-xs font-bold transition-colors"
                  >
                    <span>สำรวจรายละเอียดระบบนี้</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FrameworkGridSection;
