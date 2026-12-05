"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Blinds,
  Lightbulb,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Sunset,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Marquee } from "@/components/magicui/marquee";

interface ScenePreset {
  id: string;
  label: string;
  thaiLabel: string;
  icon: React.ElementType;
  kelvin: string;
  defaultBrightness: number;
  pendantOn: boolean;
  coveOn: boolean;
  curtainClosedPct: number; // 0 = open, 100 = fully closed
  temp: string;
  security: string;
  lampColor: string;
  coneColor: string;
  roomTint: string;
}

const scenes: ScenePreset[] = [
  {
    id: "morning",
    label: "MORNING",
    thaiLabel: "แสงเช้าธรรมชาติ",
    icon: Sun,
    kelvin: "5000K",
    defaultBrightness: 95,
    pendantOn: true,
    coveOn: false,
    curtainClosedPct: 8,
    temp: "25°C",
    security: "Disarmed",
    lampColor: "#FFFDF5",
    coneColor: "rgba(255, 252, 240, 0.42)",
    roomTint: "rgba(255, 250, 235, 0.06)",
  },
  {
    id: "focus",
    label: "FOCUS",
    thaiLabel: "แสงทำงานคมชัด",
    icon: Zap,
    kelvin: "4000K",
    defaultBrightness: 84,
    pendantOn: true,
    coveOn: true,
    curtainClosedPct: 35,
    temp: "24°C",
    security: "Perimeter",
    lampColor: "#FFF7E0",
    coneColor: "rgba(255, 244, 214, 0.45)",
    roomTint: "rgba(229, 227, 188, 0.08)",
  },
  {
    id: "lounge",
    label: "LOUNGE",
    thaiLabel: "อบอุ่นยามเย็น",
    icon: Sunset,
    kelvin: "2700K",
    defaultBrightness: 64,
    pendantOn: true,
    coveOn: true,
    curtainClosedPct: 72,
    temp: "23°C",
    security: "Perimeter",
    lampColor: "#FFD98A",
    coneColor: "rgba(255, 198, 102, 0.52)",
    roomTint: "rgba(255, 178, 72, 0.14)",
  },
  {
    id: "guard",
    label: "NIGHT GUARD",
    thaiLabel: "โหมดค่ำคืน & คุ้มกัน",
    icon: Moon,
    kelvin: "2200K",
    defaultBrightness: 28,
    pendantOn: false,
    coveOn: true,
    curtainClosedPct: 96,
    temp: "24°C",
    security: "Armed 24/7",
    lampColor: "#FFB45C",
    coneColor: "rgba(255, 152, 62, 0.4)",
    roomTint: "rgba(10, 22, 24, 0.42)",
  },
];

// Exact coordinates matching the 3 hanging pendant fixtures in the room photo
const pendantFixtures = [
  { left: "63.8%", top: "45.6%" },
  { left: "67.8%", top: "45.6%" },
  { left: "71.8%", top: "45.6%" },
];

const partners = [
  "KNX Association",
  "Matter Certified",
  "Apple HomeKit",
  "Lutron Lighting",
  "Aqara Pro",
  "Ubiquiti UniFi",
  "Sonos Architectural",
  "Google Home",
];

export function HeroSection() {
  const [activeSceneId, setActiveSceneId] = useState<string>("lounge");
  const [brightness, setBrightness] = useState<number>(64);
  const [pendantOn, setPendantOn] = useState<boolean>(true);
  const [coveOn, setCoveOn] = useState<boolean>(true);
  const [curtainClosed, setCurtainClosed] = useState<number>(72);

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[2];

  const handleSceneChange = (scene: ScenePreset) => {
    setActiveSceneId(scene.id);
    setBrightness(scene.defaultBrightness);
    setPendantOn(scene.pendantOn);
    setCoveOn(scene.coveOn);
    setCurtainClosed(scene.curtainClosedPct);
  };

  // Realistic lighting physics: room base exposure reacts to curtain openness + active lamps
  const daylightContribution = ((100 - curtainClosed) / 100) * 0.42;
  const lampContribution =
    ((pendantOn ? 0.34 : 0) + (coveOn ? 0.22 : 0)) * (brightness / 100);
  const effectiveExposure = Math.min(
    1.12,
    Math.max(0.32, 0.34 + daylightContribution + lampContribution)
  );
  const lampOpacity = Math.max(0.15, brightness / 100);

  return (
    <section className="relative overflow-hidden bg-[#0D1A1B] text-[#FDFCF7] pt-8 pb-12 md:pt-14 md:pb-16">
      {/* Architectural blueprint grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E5E3BC 1px, transparent 1px), linear-gradient(to bottom, #E5E3BC 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="container relative z-10">
        {/* Top Telemetry HUD Strip */}
        <BlurFade delay={0.04}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-white/10 text-[11px] font-mono tracking-[0.14em] uppercase text-[#E5E3BC]/80">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#D6BE8A] animate-pulse" />
              <span>ARCHITECTURAL SMART LIVING</span>
            </div>
            <div className="hidden sm:flex items-center gap-5 text-[#FDFCF7]/65">
              <span>KNX · MATTER · LOCAL CORE</span>
              <span className="text-[#D6BE8A]">RESPONSE &lt; 8MS</span>
            </div>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Cols: Editorial Headline & Metrics */}
          <div className="lg:col-span-5">
            <BlurFade delay={0.08}>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#FDFCF7] leading-[1.26] text-balance mb-5">
                บ้านที่รับรู้ทุกจังหวะชีวิต
                <span className="block mt-2 font-medium text-[#D6BE8A]">
                  มาตรฐานวิศวกรรมสถาปัตยกรรม
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.14}>
              <p className="text-sm sm:text-base text-[#FDFCF7]/75 leading-relaxed max-w-lg text-balance mb-8">
                ผสานแสง อุณหภูมิ ม่านไฟฟ้า และความปลอดภัยเข้ากับโครงสร้างบ้านตั้งแต่ขั้นวางผัง
                ทำงานเสถียรแบบ Local-First ไร้ค่าบริการรายเดือน
              </p>
            </BlurFade>

            <BlurFade delay={0.2}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-9">
                <Link href="/contact" className="inline-flex">
                  <ShimmerButton
                    className="w-full sm:w-auto px-7 py-4 text-sm text-[#162A2B]"
                    shimmerColor="#FFFFFF"
                    background="#D6BE8A"
                  >
                    <span className="inline-flex items-center justify-center gap-2 text-[#162A2B] font-bold">
                      <span>นัดสำรวจหน้างานฟรี</span>
                      <ArrowRight className="w-4 h-4 text-[#162A2B]" />
                    </span>
                  </ShimmerButton>
                </Link>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full bg-transparent border-white/25 text-[#FDFCF7] hover:bg-white/10 hover:text-[#FDFCF7] px-6 py-6 h-auto text-sm font-medium"
                >
                  <Link href="/calculator">คำนวณงบประมาณ</Link>
                </Button>
              </div>
            </BlurFade>

            <BlurFade delay={0.26}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#FDFCF7]">
                    <NumberTicker value={500} suffix="+" />
                  </p>
                  <p className="text-xs text-[#FDFCF7]/65 mt-1">โครงการที่ติดตั้ง</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#D6BE8A]">
                    <NumberTicker value={99.98} decimalPlaces={2} suffix="%" />
                  </p>
                  <p className="text-xs text-[#FDFCF7]/65 mt-1">ความเสถียรระบบ</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#FDFCF7]">
                    <NumberTicker value={5} suffix=" ปี" />
                  </p>
                  <p className="text-xs text-[#FDFCF7]/65 mt-1">ประกัน On-Site</p>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Right 7 Cols: Photorealistic Live Lighting & Fixture Stage */}
          <div className="lg:col-span-7">
            <BlurFade delay={0.14}>
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#122324] shadow-2xl">
                {/* Interactive Lit Room Stage */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#081112] select-none">
                  {/* Base Architectural Room Photograph */}
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
                    alt="จำลองการเปิด-ปิดหลอดไฟและม่านไฟฟ้าภายในบ้านอัจฉริยะ"
                    className="w-full h-full object-cover transition-all duration-500 ease-out"
                    style={{
                      filter: `brightness(${effectiveExposure}) contrast(1.06) saturate(${
                        activeScene.id === "guard" ? 0.85 : 1.04
                      })`,
                    }}
                  />

                  {/* Subtle Color Temperature Room Wash */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-colors duration-500 mix-blend-soft-light"
                    style={{ backgroundColor: activeScene.roomTint }}
                  />

                  {/* 1. Motorized Architectural Sheer/Blackout Curtain on Left Glass Facade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 transition-all duration-700 ease-out overflow-hidden"
                    style={{
                      width: `${Math.round(curtainClosed * 0.44)}%`,
                    }}
                  >
                    <div
                      className="w-full h-full border-r border-[#D6BE8A]/35 shadow-2xl"
                      style={{
                        background:
                          "repeating-linear-gradient(90deg, rgba(20,34,35,0.84) 0px, rgba(32,48,49,0.72) 10px, rgba(16,28,29,0.9) 22px)",
                        backdropFilter: "blur(3px)",
                      }}
                    />
                  </div>

                  {/* 2. 3 Realistic Pendant Bulb Filaments + Volumetric Light Cones over Kitchen Island */}
                  {pendantFixtures.map((pos, idx) => (
                    <div
                      key={idx}
                      className="pointer-events-none absolute z-20 -translate-x-1/2"
                      style={{ left: pos.left, top: pos.top }}
                    >
                      {/* Volumetric downward cone */}
                      <div
                        className="w-24 sm:w-32 h-36 sm:h-48 -translate-x-1/2 left-1/2 relative transition-all duration-500 mix-blend-screen"
                        style={{
                          opacity: pendantOn ? lampOpacity : 0,
                          background: `radial-gradient(ellipse 50% 80% at 50% 4%, ${activeScene.coneColor} 0%, transparent 78%)`,
                          clipPath: "polygon(38% 0%, 62% 0%, 100% 100%, 0% 100%)",
                        }}
                      />
                      {/* Glowing bulb filament core */}
                      <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300"
                        style={{
                          width: pendantOn ? "14px" : "6px",
                          height: pendantOn ? "14px" : "6px",
                          opacity: pendantOn ? Math.max(0.45, lampOpacity) : 0.15,
                          backgroundColor: pendantOn ? activeScene.lampColor : "#3a4545",
                          boxShadow: pendantOn
                            ? `0 0 12px 4px ${activeScene.lampColor}, 0 0 34px 12px ${activeScene.coneColor}`
                            : "none",
                        }}
                      />
                    </div>
                  ))}

                  {/* 3. Architectural Hidden Wall-Wash / Cove LED along Right Wood Feature Wall */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[6%] right-[4%] w-[26%] h-[68%] z-20 transition-all duration-500 mix-blend-screen"
                    style={{
                      opacity: coveOn ? lampOpacity : 0,
                      background: `radial-gradient(ellipse 75% 55% at 75% 15%, ${activeScene.coneColor} 0%, transparent 75%)`,
                    }}
                  />
                  {/* Thin Crisp LED Cove Strip Highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[12%] right-[6%] w-[22%] h-[3px] rotate-[16deg] rounded-full z-20 transition-all duration-500"
                    style={{
                      opacity: coveOn ? lampOpacity : 0,
                      backgroundColor: activeScene.lampColor,
                      boxShadow: coveOn
                        ? `0 0 14px 4px ${activeScene.lampColor}`
                        : "none",
                    }}
                  />

                  {/* Clickable Interactive Fixture Hotspot Buttons right on the Room! */}
                  <button
                    type="button"
                    onClick={() => setPendantOn((v) => !v)}
                    title="คลิกเพื่อเปิด/ปิดโคมไฟห้อยเพดาน"
                    className={`absolute z-30 left-[67.8%] top-[33%] -translate-x-1/2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                      pendantOn
                        ? "bg-[#D6BE8A]/90 text-[#162A2B] border-[#FFF5DC] shadow-lg"
                        : "bg-[#0D1A1B]/80 text-[#FDFCF7]/80 border-white/25 hover:border-[#D6BE8A]"
                    }`}
                  >
                    <Lightbulb className="w-3 h-3" />
                    <span className="hidden sm:inline">ไฟโคมห้อย</span>
                    <span>{pendantOn ? "ON" : "OFF"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCoveOn((v) => !v)}
                    title="คลิกเพื่อเปิด/ปิดไฟซ่อนผนังไม้"
                    className={`absolute z-30 right-[6%] top-[44%] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                      coveOn
                        ? "bg-[#D6BE8A]/90 text-[#162A2B] border-[#FFF5DC] shadow-lg"
                        : "bg-[#0D1A1B]/80 text-[#FDFCF7]/80 border-white/25 hover:border-[#D6BE8A]"
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    <span className="hidden sm:inline">ไฟหลืบผนัง</span>
                    <span>{coveOn ? "ON" : "OFF"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurtainClosed((c) => (c > 50 ? 8 : 85))}
                    title="คลิกเพื่อเปิด/ปิดม่านไฟฟ้า"
                    className="absolute z-30 left-[4%] bottom-[16%] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0D1A1B]/85 text-[#E5E3BC] border border-white/20 hover:border-[#D6BE8A] text-[10px] font-semibold backdrop-blur-md transition-all cursor-pointer"
                  >
                    <Blinds className="w-3 h-3 text-[#D6BE8A]" />
                    <span>ม่าน {curtainClosed > 50 ? "ปิด" : "เปิด"}</span>
                  </button>

                  {/* Top HUD Overlay */}
                  <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D1A1B]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#E5E3BC]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D6BE8A] animate-pulse" />
                      <span>LIVE · {activeScene.label}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#0D1A1B]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#FDFCF7]">
                      {activeScene.kelvin} · {brightness}% · {activeScene.temp}
                    </span>
                  </div>
                </div>

                {/* Bottom Precision Scene & Dimmer Deck */}
                <div className="p-4 sm:p-5 bg-[#122324] border-t border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#E5E3BC]">
                      คลิกที่หลอดไฟบนภาพ หรือเลือกโหมดบรรยากาศ: {activeScene.thaiLabel}
                    </span>
                    <span className="text-[11px] font-mono text-[#D6BE8A]">
                      DIMMER {brightness}%
                    </span>
                  </div>

                  {/* 4 Scene Presets */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                    {scenes.map((scene) => {
                      const Icon = scene.icon;
                      const isSelected = scene.id === activeScene.id;
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          onClick={() => handleSceneChange(scene)}
                          className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-[11px] font-semibold transition-all duration-200 cursor-pointer border ${
                            isSelected
                              ? "bg-[#D6BE8A] text-[#162A2B] border-[#D6BE8A] shadow-md"
                              : "bg-[#162A2B] text-[#FDFCF7]/80 border-white/10 hover:border-[#D6BE8A]/50 hover:text-[#FDFCF7]"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{scene.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Precision Dimmer Slider */}
                  <div className="flex items-center gap-3">
                    <Sun className="w-3.5 h-3.5 text-[#FDFCF7]/45 shrink-0" />
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      aria-label="ปรับความสว่างหลอดไฟในห้องจำลอง"
                      className="w-full h-1.5 rounded-full appearance-none bg-white/15 accent-[#D6BE8A] cursor-pointer"
                    />
                    <Sun className="w-4 h-4 text-[#D6BE8A] shrink-0" />
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>
        </div>

        {/* Certified Ecosystem Marquee */}
        <div className="mt-12 pt-7 border-t border-white/10">
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#E5E3BC]/75 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D6BE8A]" />
            <span>CERTIFIED ARCHITECTURAL ECOSYSTEMS</span>
          </div>
          <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
            <Marquee pauseOnHover className="[--duration:30s]">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-[#FDFCF7]/85 whitespace-nowrap"
                >
                  {partner}
                </div>
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0D1A1B] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0D1A1B] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
