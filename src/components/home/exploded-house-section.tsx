"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Lightbulb,
  Minimize2,
  Music,
  Server,
  Shield,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

interface ArchLayer {
  id: string;
  num: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  href: string;
  icon: React.ElementType;
  surface: string;
  accent: string;
}

const layers: ArchLayer[] = [
  {
    id: "acoustics",
    num: "04",
    code: "CEILING & PERIMETER",
    title: "ระบบเสียงฝังฝ้า & AI CCTV 4K",
    subtitle: "ซ่อนลำโพงแนบเนียนกับฝ้าเพดาน พร้อมกล้องตรวจจับรอบบ้าน",
    description:
      "กระจายเสียง Hi-Res Audio แยกโซนทุกห้องโดยไร้สายรกตา ควบคู่กับกล้อง AI CCTV 4K บันทึกข้อมูลลง NVR ภายในบ้าน 100%",
    specs: ["In-Ceiling Speakers", "4K HDR AI Detection", "Local NVR Storage"],
    href: "/services/audio",
    icon: Music,
    surface: "bg-[#FAF8F2] border-[#162A2B]/25 text-[#162A2B]",
    accent: "#5E6C5B",
  },
  {
    id: "lighting",
    num: "03",
    code: "AMBIANCE & CLIMATE",
    title: "ระบบแสง Circadian & คุมอุณหภูมิ",
    subtitle: "ปรับแสง สี ม่านไฟฟ้า และแอร์ ERV อัตโนมัติตามช่วงเวลา",
    description:
      "สร้างบรรยากาศที่สอดคล้องกับแสงธรรมชาติในแต่ละช่วงวัน ลดภาระค่าไฟด้วยการจัดการแอร์และพลังงานแบบเรียลไทม์",
    specs: ["2200K–5000K Dimming", "Motorized Curtains", "ERV Air & Energy"],
    href: "/services/lighting",
    icon: Lightbulb,
    surface: "bg-[#E5E3BC] border-[#162A2B]/30 text-[#162A2B]",
    accent: "#162A2B",
  },
  {
    id: "security",
    num: "02",
    code: "ACCESS & SENSORS",
    title: "ระบบความปลอดภัย & เซ็นเซอร์อัจฉริยะ",
    subtitle: "สแกนใบหน้า 3D เซ็นเซอร์ประตู และแจ้งเตือนทันทีเมื่อผิดปกติ",
    description:
      "เชื่อมต่อ Digital Door Lock และเซ็นเซอร์จับการเคลื่อนไหวเข้ากับระบบไฟและไซเรน เพื่อดูแลสมาชิกทุกคนในบ้านอย่างเงียบเชียบ",
    specs: ["3D Face & Biometric", "Presence Sensors", "Instant Alert"],
    href: "/services/security",
    icon: Shield,
    surface: "bg-[#D6BE8A] border-[#162A2B]/35 text-[#162A2B]",
    accent: "#162A2B",
  },
  {
    id: "backbone",
    num: "01",
    code: "LOCAL CORE BACKBONE",
    title: "โครงข่าย KNX & Local Hub ภายในบ้าน",
    subtitle: "หัวใจหลักที่ทำให้บ้านทำงานเสถียร < 8ms แม้ไม่มีอินเทอร์เน็ต",
    description:
      "เดินท่อร้อยสายมาตรฐาน วสท. แยกโครงข่ายควบคุมออกจาก Wi-Fi ทั่วไป ประมวลผลภายในบ้าน ไม่ต้องพึ่ง Cloud และไม่มีค่ารายเดือน",
    specs: ["KNX / Matter / Zigbee", "Zero Monthly Fee", "Offline Failover"],
    href: "/services/automation",
    icon: Server,
    surface: "bg-[#162A2B] border-[#D6BE8A]/60 text-[#FDFCF7]",
    accent: "#D6BE8A",
  },
];

export function ExplodedHouseSection() {
  const [exploded, setExploded] = useState(true);
  const [selectedId, setSelectedId] = useState<string>("lighting");

  const activeLayer = layers.find((l) => l.id === selectedId) ?? layers[1];
  const ActiveIcon = activeLayer.icon;

  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28 border-b border-[#E0DCD1] overflow-x-clip">
      <div className="container">
        {/* Section Header + Explode/Assemble Toggle */}
        <BlurFade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-3">
                01 // ARCHITECTURAL EXPLODED VIEW
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2B2B26] leading-[1.28] text-balance">
                ผ่าโครงสร้าง 4 ชั้นระบบบ้านอัจฉริยะ
                <span className="block mt-1.5 font-medium text-[#5E6C5B]">
                  คลิกแต่ละชั้นเพื่อสำรวจงานวิศวกรรมภายใน
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#162A2B] text-[#FDFCF7] hover:bg-[#1E3738] text-xs font-semibold tracking-wide shadow-md transition-all cursor-pointer shrink-0"
            >
              {exploded ? (
                <>
                  <Minimize2 className="w-4 h-4 text-[#D6BE8A]" />
                  <span>รวมชั้นโครงสร้าง (Assemble)</span>
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4 text-[#D6BE8A]" />
                  <span>แยกชั้นระบบ (Explode 3D)</span>
                </>
              )}
            </button>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Cols: Interactive 3D Isometric Stacked Layers */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div
              className="relative w-full max-w-[360px] sm:max-w-[420px] flex items-center justify-center transition-all duration-500"
              style={{
                height: exploded ? "380px" : "270px",
                perspective: "1100px",
              }}
            >
              {layers.map((layer, idx) => {
                const Icon = layer.icon;
                const isSelected = layer.id === selectedId;
                // Index 0 is top layer (Roof), index 3 is bottom layer (Backbone)
                const baseStep = exploded ? 72 : 24;
                const yPos = (idx - 1.5) * baseStep;
                const xShift = isSelected && exploded ? 16 : 0;

                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedId(layer.id)}
                    aria-label={`เลือกชั้น ${layer.num} ${layer.title}`}
                    className={`absolute w-[230px] h-[145px] sm:w-[270px] sm:h-[165px] rounded-2xl border-2 transition-all duration-500 ease-out cursor-pointer text-left p-4 flex flex-col justify-between shadow-xl ${
                      layer.surface
                    } ${
                      isSelected
                        ? "ring-4 ring-[#D6BE8A]/60 shadow-2xl z-30"
                        : "opacity-90 hover:opacity-100"
                    }`}
                    style={{
                      zIndex: isSelected ? 40 : 20 - idx,
                      transform: `translate3d(${xShift}px, ${yPos}px, 0) rotateX(54deg) rotateZ(-36deg) scale(${
                        isSelected ? 1.04 : 0.98
                      })`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-widest opacity-80">
                        LAYER {layer.num}
                      </span>
                      <Icon className="w-4 h-4 shrink-0" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold leading-snug">
                        {layer.code}
                      </p>
                      <div className="mt-1.5 flex gap-1">
                        <span className="h-1 w-8 rounded-full bg-current opacity-60" />
                        <span className="h-1 w-4 rounded-full bg-current opacity-30" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Compact Quick-Tap Layer Pills (Great on Mobile!) */}
            <div className="grid grid-cols-4 gap-2 w-full max-w-md mt-4">
              {layers
                .slice()
                .reverse()
                .map((layer) => {
                  const isSelected = layer.id === selectedId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      className={`py-2 px-2 rounded-xl text-xs font-mono font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#162A2B] text-[#E5E3BC] border-[#162A2B] shadow-sm"
                          : "bg-[#FAF8F2] text-[#5A5A52] border-[#E0DCD1] hover:border-[#162A2B]/35"
                      }`}
                    >
                      L{layer.num}
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Right 6 Cols: Synchronized Engineering Spec Inspector */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#FAF8F2] border border-[#E0DCD1] p-7 sm:p-10 shadow-sm transition-all duration-300">
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#162A2B] text-[#E5E3BC] text-[11px] font-mono font-semibold tracking-wider">
                  LAYER {activeLayer.num} · {activeLayer.code}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F4F1E9] border border-[#E0DCD1] text-[#162A2B] flex items-center justify-center">
                  <ActiveIcon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#2B2B26] leading-[1.3] mb-2">
                {activeLayer.title}
              </h3>
              <p className="text-sm font-medium text-[#5E6C5B] mb-4">
                {activeLayer.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#5A5A52] leading-relaxed mb-6">
                {activeLayer.description}
              </p>

              {/* Spec Chips */}
              <div className="flex flex-wrap gap-2 mb-7">
                {activeLayer.specs.map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1.5 rounded-full bg-[#F4F1E9] border border-[#E0DCD1] text-xs font-medium text-[#2B2B26]"
                  >
                    {spec}
                  </span>
                ))}
              </div>

              <div className="pt-5 border-t border-[#E0DCD1] flex items-center justify-between">
                <Link
                  href={activeLayer.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#162A2B] hover:underline"
                >
                  <span>ดูรายละเอียดทางวิศวกรรมของชั้นนี้</span>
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
