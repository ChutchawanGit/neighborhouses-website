"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Blinds,
  LampFloor,
  Lightbulb,
  Moon,
  Move3d,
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
import { SmartRoom3D } from "@/components/home/smart-room-3d";

interface ScenePreset {
  id: string;
  label: string;
  thaiLabel: string;
  icon: React.ElementType;
  kelvin: number;
  brightness: number;
  pendantOn: boolean;
  coveOn: boolean;
  floorLampOn: boolean;
  curtainClosed: boolean;
  temp: string;
}

const scenes: ScenePreset[] = [
  {
    id: "morning",
    label: "MORNING",
    thaiLabel: "แสงเช้าธรรมชาติ",
    icon: Sun,
    kelvin: 5000,
    brightness: 95,
    pendantOn: true,
    coveOn: false,
    floorLampOn: false,
    curtainClosed: false,
    temp: "25°C",
  },
  {
    id: "focus",
    label: "FOCUS",
    thaiLabel: "แสงทำงานคมชัด",
    icon: Zap,
    kelvin: 4000,
    brightness: 88,
    pendantOn: true,
    coveOn: true,
    floorLampOn: true,
    curtainClosed: false,
    temp: "24°C",
  },
  {
    id: "lounge",
    label: "LOUNGE",
    thaiLabel: "อบอุ่นยามเย็น",
    icon: Sunset,
    kelvin: 2700,
    brightness: 72,
    pendantOn: true,
    coveOn: true,
    floorLampOn: true,
    curtainClosed: true,
    temp: "23°C",
  },
  {
    id: "guard",
    label: "NIGHT GUARD",
    thaiLabel: "โหมดค่ำคืน & คุ้มกัน",
    icon: Moon,
    kelvin: 2200,
    brightness: 35,
    pendantOn: false,
    coveOn: true,
    floorLampOn: false,
    curtainClosed: true,
    temp: "24°C",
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
  const [brightness, setBrightness] = useState<number>(72);
  const [kelvin, setKelvin] = useState<number>(2700);
  const [pendantOn, setPendantOn] = useState<boolean>(true);
  const [coveOn, setCoveOn] = useState<boolean>(true);
  const [floorLampOn, setFloorLampOn] = useState<boolean>(true);
  const [curtainClosed, setCurtainClosed] = useState<boolean>(true);

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[2];

  const handleSceneChange = (scene: ScenePreset) => {
    setActiveSceneId(scene.id);
    setBrightness(scene.brightness);
    setKelvin(scene.kelvin);
    setPendantOn(scene.pendantOn);
    setCoveOn(scene.coveOn);
    setFloorLampOn(scene.floorLampOn);
    setCurtainClosed(scene.curtainClosed);
  };

  return (
    <section className="relative overflow-hidden bg-[#0C191A] text-[#FDFCF7] pt-8 pb-12 md:pt-14 md:pb-16">
      {/* Architectural blueprint grid */}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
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

          {/* Right 7 Cols: REAL Interactive Three.js 3D Isometric Smart Room */}
          <div className="lg:col-span-7">
            <BlurFade delay={0.14}>
              <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#122324] shadow-2xl">
                {/* 3D WebGL Room Canvas Stage */}
                <div className="relative h-[340px] sm:h-[420px] lg:h-[440px] bg-[#0C191A]">
                  <SmartRoom3D
                    brightness={brightness}
                    kelvin={kelvin}
                    pendantOn={pendantOn}
                    coveOn={coveOn}
                    floorLampOn={floorLampOn}
                    curtainClosed={curtainClosed}
                    isNightGuard={activeSceneId === "guard"}
                  />

                  {/* Top HUD Overlay */}
                  <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0C191A]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#E5E3BC]">
                      <Move3d className="w-3.5 h-3.5 text-[#D6BE8A]" />
                      <span>DRAG TO ROTATE 3D ROOM</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#0C191A]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#FDFCF7]">
                      {kelvin}K · {brightness}% · {activeScene.temp}
                    </span>
                  </div>

                  {/* Bottom-Right Individual 3D Fixture Switches */}
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-center sm:justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPendantOn((v) => !v)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                          pendantOn
                            ? "bg-[#D6BE8A] text-[#162A2B] border-[#FFF5DC]"
                            : "bg-[#0C191A]/85 text-[#FDFCF7]/80 border-white/20 hover:border-[#D6BE8A]"
                        }`}
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>โคมห้อย {pendantOn ? "ON" : "OFF"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCoveOn((v) => !v)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                          coveOn
                            ? "bg-[#D6BE8A] text-[#162A2B] border-[#FFF5DC]"
                            : "bg-[#0C191A]/85 text-[#FDFCF7]/80 border-white/20 hover:border-[#D6BE8A]"
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>ไฟหลืบฝ้า {coveOn ? "ON" : "OFF"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFloorLampOn((v) => !v)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                          floorLampOn
                            ? "bg-[#D6BE8A] text-[#162A2B] border-[#FFF5DC]"
                            : "bg-[#0C191A]/85 text-[#FDFCF7]/80 border-white/20 hover:border-[#D6BE8A]"
                        }`}
                      >
                        <LampFloor className="w-3.5 h-3.5" />
                        <span>โคมตั้งพื้น {floorLampOn ? "ON" : "OFF"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCurtainClosed((v) => !v)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold backdrop-blur-md border transition-all cursor-pointer ${
                          curtainClosed
                            ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC]"
                            : "bg-[#0C191A]/85 text-[#FDFCF7]/80 border-white/20 hover:border-[#D6BE8A]"
                        }`}
                      >
                        <Blinds className="w-3.5 h-3.5" />
                        <span>ม่าน {curtainClosed ? "ปิด" : "เปิด"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Scene Presets + Real Dimmer Deck */}
                <div className="p-4 sm:p-5 bg-[#122324] border-t border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#E5E3BC]">
                      ลองลากหมุนห้อง 3D หรือเลือกโหมดบรรยากาศ: {activeScene.thaiLabel}
                    </span>
                    <span className="text-[11px] font-mono text-[#D6BE8A]">
                      DIMMER {brightness}%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3.5">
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

                  <div className="flex items-center gap-3">
                    <Sun className="w-3.5 h-3.5 text-[#FDFCF7]/45 shrink-0" />
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      aria-label="ปรับความสว่างหลอดไฟ 3D"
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
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0C191A] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0C191A] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
