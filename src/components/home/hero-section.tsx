"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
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
  temp: string;
  curtain: string;
  security: string;
  overlayClass: string;
  ambientGlow: string;
}

const scenes: ScenePreset[] = [
  {
    id: "morning",
    label: "MORNING",
    thaiLabel: "แสงเช้าสดใส",
    icon: Sun,
    kelvin: "5000K",
    defaultBrightness: 95,
    temp: "25°C",
    curtain: "เปิด 100%",
    security: "Disarmed",
    overlayClass: "from-[#162A2B]/65 via-[#162A2B]/20 to-amber-100/10",
    ambientGlow: "rgba(255, 248, 220, 0.28)",
  },
  {
    id: "focus",
    label: "FOCUS",
    thaiLabel: "โหมดทำงาน",
    icon: Zap,
    kelvin: "4000K",
    defaultBrightness: 82,
    temp: "24°C",
    curtain: "เปิด 65%",
    security: "Perimeter",
    overlayClass: "from-[#162A2B]/75 via-[#162A2B]/35 to-sky-200/10",
    ambientGlow: "rgba(229, 227, 188, 0.22)",
  },
  {
    id: "lounge",
    label: "LOUNGE",
    thaiLabel: "พักผ่อนยามเย็น",
    icon: Sunset,
    kelvin: "2700K",
    defaultBrightness: 52,
    temp: "23°C",
    curtain: "ปิด 80%",
    security: "Perimeter",
    overlayClass: "from-[#101E1F]/85 via-[#241B10]/45 to-amber-500/20",
    ambientGlow: "rgba(214, 190, 138, 0.35)",
  },
  {
    id: "guard",
    label: "NIGHT GUARD",
    thaiLabel: "คุ้มกันยามค่ำคืน",
    icon: Moon,
    kelvin: "2200K",
    defaultBrightness: 24,
    temp: "24°C",
    curtain: "ปิดสนิท",
    security: "Armed 24/7",
    overlayClass: "from-[#0A1415]/92 via-[#0F1E1F]/70 to-[#162A2B]/40",
    ambientGlow: "rgba(94, 108, 91, 0.25)",
  },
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
  const [brightness, setBrightness] = useState<number>(52);

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[2];

  const handleSceneChange = (scene: ScenePreset) => {
    setActiveSceneId(scene.id);
    setBrightness(scene.defaultBrightness);
  };

  // Map 15-100 brightness slider to subtle realistic photo brightness
  const imageBrightness = 0.42 + (brightness / 100) * 0.65;
  const warmthSepia =
    activeScene.id === "lounge"
      ? 0.24
      : activeScene.id === "guard"
      ? 0.1
      : activeScene.id === "morning"
      ? 0.02
      : 0.06;

  return (
    <section className="relative overflow-hidden bg-[#0E1D1E] text-[#FDFCF7] pt-8 pb-12 md:pt-14 md:pb-16">
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E5E3BC 1px, transparent 1px), linear-gradient(to bottom, #E5E3BC 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="container relative z-10">
        {/* Top Telemetry HUD Strip (Jaguar Racing precision) */}
        <BlurFade delay={0.04}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/10 text-[11px] font-mono tracking-[0.14em] uppercase text-[#E5E3BC]/80">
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

        {/* Main 12-Column Editorial + Live Room Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Cols: Crisp Balanced Copy & CTAs */}
          <div className="lg:col-span-6">
            <BlurFade delay={0.1}>
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-[#FDFCF7] leading-[1.24] text-balance mb-5">
                บ้านที่รับรู้ทุกจังหวะชีวิต
                <span className="block mt-2 font-medium text-[#D6BE8A]">
                  มาตรฐานวิศวกรรมสถาปัตยกรรม
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.18}>
              <p className="text-sm sm:text-base lg:text-lg text-[#FDFCF7]/75 leading-relaxed max-w-xl text-balance mb-8">
                ผสานระบบแสง อุณหภูมิ เสียง และความปลอดภัยเข้ากับโครงสร้างบ้านตั้งแต่ขั้นวางผัง
                ทำงานเสถียรแบบ Local-First ไร้ค่าบริการรายเดือน
              </p>
            </BlurFade>

            {/* Primary & Secondary CTAs */}
            <BlurFade delay={0.24}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                <Link href="/contact" className="inline-flex">
                  <ShimmerButton
                    className="w-full sm:w-auto px-8 py-4 text-sm text-[#162A2B]"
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
                  className="rounded-full bg-transparent border-white/25 text-[#FDFCF7] hover:bg-white/10 hover:text-[#FDFCF7] px-7 py-6 h-auto text-sm font-medium"
                >
                  <Link href="/calculator">คำนวณงบประมาณเบื้องต้น</Link>
                </Button>
              </div>
            </BlurFade>

            {/* 3 Sharp Architectural Metrics */}
            <BlurFade delay={0.3}>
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

          {/* Right 6 Cols: Live Interactive Architectural Room Stage */}
          <div className="lg:col-span-6">
            <BlurFade delay={0.18}>
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#162A2B] shadow-2xl">
                {/* Live Lit Room Viewport */}
                <div className="relative aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-[#0A1415]">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
                    alt="จำลองการควบคุมแสงและบรรยากาศบ้านอัจฉริยะแบบเรียลไทม์"
                    className="w-full h-full object-cover transition-all duration-500 ease-out"
                    style={{
                      filter: `brightness(${imageBrightness}) sepia(${warmthSepia}) contrast(1.04)`,
                    }}
                  />
                  {/* Dynamic Lighting Gradient Scrim */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t transition-all duration-500 ${activeScene.overlayClass}`}
                  />
                  {/* Dynamic Ambient Ceiling Glow */}
                  <div
                    className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[85%] h-48 rounded-full blur-3xl transition-all duration-500"
                    style={{
                      backgroundColor: activeScene.ambientGlow,
                      opacity: Math.max(0.25, brightness / 100),
                    }}
                  />

                  {/* Top-Left Live HUD Pill */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0E1D1E]/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#E5E3BC]">
                      <Sparkles className="w-3 h-3 text-[#D6BE8A]" />
                      <span>LIVE ROOM · {activeScene.label}</span>
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-[#0E1D1E]/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-[#FDFCF7]">
                      {activeScene.kelvin} · {brightness}%
                    </span>
                  </div>

                  {/* Bottom Telemetry Chips inside Viewport */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-[#0E1D1E]/80 backdrop-blur-md border border-white/10 px-3 py-2">
                      <p className="text-[10px] font-mono uppercase text-[#FDFCF7]/55">CLIMATE</p>
                      <p className="text-xs sm:text-sm font-semibold text-[#FDFCF7]">{activeScene.temp}</p>
                    </div>
                    <div className="rounded-xl bg-[#0E1D1E]/80 backdrop-blur-md border border-white/10 px-3 py-2">
                      <p className="text-[10px] font-mono uppercase text-[#FDFCF7]/55">CURTAIN</p>
                      <p className="text-xs sm:text-sm font-semibold text-[#FDFCF7]">{activeScene.curtain}</p>
                    </div>
                    <div className="rounded-xl bg-[#0E1D1E]/80 backdrop-blur-md border border-white/10 px-3 py-2">
                      <p className="text-[10px] font-mono uppercase text-[#FDFCF7]/55">SECURITY</p>
                      <p className="text-xs sm:text-sm font-semibold text-[#D6BE8A]">{activeScene.security}</p>
                    </div>
                  </div>
                </div>

                {/* Tactile Scene & Dimmer Console (Nothing Playground inspired) */}
                <div className="p-4 sm:p-5 bg-[#122324] border-t border-white/10">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-[11px] font-semibold text-[#E5E3BC]">
                      ลองกดเปลี่ยนบรรยากาศห้อง: {activeScene.thaiLabel}
                    </span>
                    <span className="text-[11px] font-mono text-[#FDFCF7]/60">
                      DIMMER {brightness}%
                    </span>
                  </div>

                  {/* 4 Tactile Scene Buttons */}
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

                  {/* Tactile Dimmer Slider */}
                  <div className="flex items-center gap-3">
                    <Sun className="w-3.5 h-3.5 text-[#FDFCF7]/50 shrink-0" />
                    <input
                      type="range"
                      min={15}
                      max={100}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      aria-label="ปรับระดับความสว่างห้องจำลอง"
                      className="w-full h-1.5 rounded-full appearance-none bg-white/15 accent-[#D6BE8A] cursor-pointer"
                    />
                    <Sun className="w-4 h-4 text-[#D6BE8A] shrink-0" />
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>
        </div>

        {/* Partner Standards Marquee */}
        <div className="mt-12 pt-8 border-t border-white/10">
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
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0E1D1E] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0E1D1E] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
