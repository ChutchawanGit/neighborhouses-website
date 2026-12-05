"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Music,
  Server,
  Shield,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

interface ArchLayer {
  id: string;
  num: string;
  elevation: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  href: string;
  icon: React.ElementType;
}

const layers: ArchLayer[] = [
  {
    id: "acoustics",
    num: "04",
    elevation: "+3.40 M · CEILING",
    code: "CEILING & PERIMETER",
    title: "ระบบเสียงฝังฝ้า & AI CCTV 4K",
    subtitle: "ซ่อนลำโพงแนบเนียนกับฝ้าเพดาน พร้อมกล้องตรวจจับรอบบ้าน",
    description:
      "กระจายเสียง Hi-Res Audio แยกโซนทุกห้องโดยไร้สายรกตา ควบคู่กับกล้อง AI CCTV 4K บันทึกข้อมูลลง NVR ภายในบ้าน 100%",
    specs: ["In-Ceiling Speakers", "4K HDR AI Detection", "Local NVR Storage"],
    href: "/services/audio",
    icon: Music,
  },
  {
    id: "lighting",
    num: "03",
    elevation: "+2.80 M · AMBIANCE",
    code: "AMBIANCE & CLIMATE",
    title: "ระบบแสง Circadian & คุมอุณหภูมิ",
    subtitle: "ปรับแสง สี ม่านไฟฟ้า และแอร์ ERV อัตโนมัติตามช่วงเวลา",
    description:
      "สร้างบรรยากาศที่สอดคล้องกับแสงธรรมชาติในแต่ละช่วงวัน ลดภาระค่าไฟด้วยการจัดการแอร์และพลังงานแบบเรียลไทม์",
    specs: ["2200K–5000K Dimming", "Motorized Curtains", "ERV Air & Energy"],
    href: "/services/lighting",
    icon: Lightbulb,
  },
  {
    id: "security",
    num: "02",
    elevation: "+1.20 M · ACCESS",
    code: "ACCESS & SENSORS",
    title: "ระบบความปลอดภัย & เซ็นเซอร์อัจฉริยะ",
    subtitle: "สแกนใบหน้า 3D เซ็นเซอร์ประตู และแจ้งเตือนทันทีเมื่อผิดปกติ",
    description:
      "เชื่อมต่อ Digital Door Lock และเซ็นเซอร์จับการเคลื่อนไหวเข้ากับระบบไฟและไซเรน เพื่อดูแลสมาชิกทุกคนในบ้านอย่างเงียบเชียบ",
    specs: ["3D Face & Biometric", "Presence Sensors", "Instant Alert"],
    href: "/services/security",
    icon: Shield,
  },
  {
    id: "backbone",
    num: "01",
    elevation: "±0.00 M · CORE",
    code: "LOCAL CORE BACKBONE",
    title: "โครงข่าย KNX & Local Hub ภายในบ้าน",
    subtitle: "หัวใจหลักที่ทำให้บ้านทำงานเสถียร < 8ms แม้ไม่มีอินเทอร์เน็ต",
    description:
      "เดินท่อร้อยสายมาตรฐาน วสท. แยกโครงข่ายควบคุมออกจาก Wi-Fi ทั่วไป ประมวลผลภายในบ้าน ไม่ต้องพึ่ง Cloud และไม่มีค่ารายเดือน",
    specs: ["KNX / Matter / Zigbee", "Zero Monthly Fee", "Offline Failover"],
    href: "/services/automation",
    icon: Server,
  },
];

export function ExplodedHouseSection() {
  const [selectedId, setSelectedId] = useState<string>("lighting");

  const activeLayer = layers.find((l) => l.id === selectedId) ?? layers[1];
  const ActiveIcon = activeLayer.icon;

  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28 border-b border-[#E0DCD1]">
      <div className="container">
        <BlurFade>
          <div className="max-w-2xl mb-12 md:mb-14">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-3">
              01 // ARCHITECTURAL CROSS-SECTION
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2B2B26] leading-[1.28] text-balance">
              ผ่าโครงสร้าง 4 ชั้นระบบบ้านอัจฉริยะ
              <span className="block mt-1.5 font-medium text-[#5E6C5B]">
                เลือกแต่ละระดับความสูงเพื่อดูงานวางระบบวิศวกรรม
              </span>
            </h2>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 6 Cols: Clean Non-Overlapping Architectural Elevation Tiers */}
          <div className="lg:col-span-6 relative">
            {/* Vertical Architectural KNX Conduit Line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-7 top-6 bottom-6 w-[2px] bg-[#E0DCD1]"
            />

            <div className="flex flex-col gap-3.5">
              {layers.map((layer) => {
                const Icon = layer.icon;
                const isSelected = layer.id === selectedId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedId(layer.id)}
                    className={`relative z-10 w-full text-left rounded-2xl p-5 sm:p-6 border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? "bg-[#162A2B] text-[#FDFCF7] border-[#162A2B] shadow-xl translate-x-1"
                        : "bg-[#FAF8F2] text-[#2B2B26] border-[#E0DCD1] hover:border-[#162A2B]/40 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#D6BE8A] text-[#162A2B]"
                            : "bg-[#F4F1E9] text-[#162A2B] border border-[#E0DCD1]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`font-mono text-[10px] font-bold tracking-widest uppercase ${
                              isSelected ? "text-[#D6BE8A]" : "text-[#5E6C5B]"
                            }`}
                          >
                            LAYER {layer.num} · {layer.elevation}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold leading-snug truncate">
                          {layer.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? "text-[#D6BE8A] translate-x-1"
                          : "text-[#5E6C5B]/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 6 Cols: Architectural Spec Inspector Card */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-3xl bg-[#FAF8F2] border border-[#E0DCD1] p-7 sm:p-10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#162A2B] text-[#E5E3BC] text-[11px] font-mono font-semibold tracking-wider">
                    LAYER {activeLayer.num} · {activeLayer.code}
                  </span>
                  <div className="w-11 h-11 rounded-2xl bg-[#F4F1E9] border border-[#E0DCD1] text-[#162A2B] flex items-center justify-center">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                </div>

                <p className="text-xs font-mono text-[#5E6C5B] mb-2">
                  ELEVATION {activeLayer.elevation}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#2B2B26] leading-[1.3] mb-3">
                  {activeLayer.title}
                </h3>
                <p className="text-sm font-medium text-[#5E6C5B] mb-4">
                  {activeLayer.subtitle}
                </p>
                <p className="text-sm sm:text-base text-[#5A5A52] leading-relaxed mb-7">
                  {activeLayer.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {activeLayer.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3.5 py-1.5 rounded-full bg-[#F4F1E9] border border-[#E0DCD1] text-xs font-semibold text-[#2B2B26]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#E0DCD1] flex items-center justify-between">
                <span className="text-xs font-mono text-[#5A5A52]">
                  {activeLayer.num} / 04 ARCHITECTURE TIER
                </span>
                <Link
                  href={activeLayer.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#162A2B] hover:underline"
                >
                  <span>ดูสเปควิศวกรรม</span>
                  <ArrowRight className="w-4 h-4 text-[#5E6C5B]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExplodedHouseSection;
