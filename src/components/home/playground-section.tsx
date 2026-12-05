"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Cloud,
  CloudOff,
  Lightbulb,
  Lock,
  Minus,
  Plus,
  Power,
  Server,
  Sliders,
  Video,
  Wifi,
  WifiOff,
  Zap,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedBeam } from "@/components/magicui/animated-beam";

const switchItems = [
  { id: "mainLight", label: "ไฟหลัก", code: "CH-01", watts: 42 },
  { id: "coveLight", label: "ไฟหลืบฝ้า", code: "CH-02", watts: 28 },
  { id: "curtain", label: "ม่านไฟฟ้า", code: "CH-03", watts: 15 },
  { id: "quietMode", label: "โหมดเงียบ", code: "SCN-04", watts: 0 },
];

const failoverDevices = [
  { id: "lighting", label: "Lighting", icon: Lightbulb, latency: "6ms" },
  { id: "lock", label: "Door Lock", icon: Lock, latency: "8ms" },
  { id: "cctv", label: "CCTV 4K", icon: Video, latency: "7ms" },
  { id: "climate", label: "Climate", icon: Sliders, latency: "9ms" },
];

export function PlaygroundSection() {
  // Toy 01: Tactile Wall Switch & Thermostat State
  const [switches, setSwitches] = useState<Record<string, boolean>>({
    mainLight: true,
    coveLight: true,
    curtain: false,
    quietMode: false,
  });
  const [targetTemp, setTargetTemp] = useState(24);

  // Toy 02: Local-First Failover State
  const [isOffline, setIsOffline] = useState(false);
  const [activeDevIdx, setActiveDevIdx] = useState(0);

  const beamBoxRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const d0Ref = useRef<HTMLButtonElement>(null);
  const d1Ref = useRef<HTMLButtonElement>(null);
  const d2Ref = useRef<HTMLButtonElement>(null);
  const d3Ref = useRef<HTMLButtonElement>(null);
  const devRefs = [d0Ref, d1Ref, d2Ref, d3Ref];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveDevIdx((prev) => (prev + 1) % failoverDevices.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const toggleSwitch = (id: string) => {
    setSwitches((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Compute simulated live power draw
  const switchWatts = switchItems.reduce(
    (sum, item) => sum + (switches[item.id] ? item.watts : 0),
    0
  );
  const acWatts = Math.max(320, (28 - targetTemp) * 145);
  const totalWatts = switchWatts + acWatts;
  const activeCount = Object.values(switches).filter(Boolean).length;

  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28 border-b border-[#E0DCD1]">
      <div className="container">
        <BlurFade>
          <div className="max-w-2xl mb-12 md:mb-14">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-3">
              03 // INTERACTIVE HARDWARE PLAYGROUND
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2B2B26] leading-[1.28] text-balance">
              ทดลองสัมผัสการควบคุมจริง
              <span className="block mt-1.5 font-medium text-[#5E6C5B]">
                ออกแบบให้กดง่ายและตอบสนองทันทีในทุกสถานการณ์
              </span>
            </h2>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* TOY 01: Nothing-inspired Tactile Architectural Wall Panel */}
          <BlurFade delay={0.08}>
            <div className="h-full rounded-3xl bg-[#122324] text-[#FDFCF7] border border-[#162A2B] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D6BE8A]">
                      TOY 01 · TACTILE WALL PANEL
                    </p>
                    <h3 className="text-lg font-bold mt-1">แผงควบคุมผนัง &amp; อุณหภูมิ</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-[11px] text-[#E5E3BC]">
                    {activeCount}/4 ACTIVE
                  </span>
                </div>

                {/* Dot-Matrix LCD Readout */}
                <div
                  className="rounded-2xl bg-[#0A1415] border border-white/10 p-4 sm:p-5 mb-6"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(229, 227, 188, 0.12) 1px, transparent 1px)",
                    backgroundSize: "10px 10px",
                  }}
                >
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <p className="text-[10px] font-mono uppercase text-[#FDFCF7]/55">
                        TARGET TEMP
                      </p>
                      <p className="text-2xl sm:text-3xl font-mono font-bold text-[#D6BE8A] mt-1 tabular-nums">
                        {targetTemp}°C
                      </p>
                    </div>
                    <div className="border-x border-white/10">
                      <p className="text-[10px] font-mono uppercase text-[#FDFCF7]/55">
                        LIVE LOAD
                      </p>
                      <p className="text-2xl sm:text-3xl font-mono font-bold text-[#FDFCF7] mt-1 tabular-nums">
                        {totalWatts}W
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono uppercase text-[#FDFCF7]/55">
                        STATUS
                      </p>
                      <p className="text-xs sm:text-sm font-mono font-semibold text-[#E5E3BC] mt-2.5">
                        {switches.quietMode ? "QUIET" : "NORMAL"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 4 Tactile Hardware Switches */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {switchItems.map((item) => {
                    const isOn = switches[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleSwitch(item.id)}
                        className={`group flex items-center justify-between gap-2 p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                          isOn
                            ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC] shadow-md"
                            : "bg-[#162A2B] text-[#FDFCF7]/80 border-white/10 hover:border-white/25"
                        }`}
                      >
                        <div className="text-left min-w-0">
                          <span className="block text-[10px] font-mono opacity-70">
                            {item.code}
                          </span>
                          <span className="block text-xs sm:text-sm font-bold truncate">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`w-2 h-2 rounded-full transition-colors ${
                              isOn ? "bg-[#162A2B]" : "bg-white/25"
                            }`}
                          />
                          <Power className="w-4 h-4" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tactile Temperature Control Bar */}
              <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#FDFCF7]">
                    ปรับอุณหภูมิห้อง (ERV &amp; Climate)
                  </p>
                  <p className="text-[11px] text-[#FDFCF7]/60">
                    ลองกดเพิ่ม/ลด เพื่อดูค่าพลังงานแบบเรียลไทม์
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 p-1 rounded-full bg-[#0A1415] border border-white/15 shrink-0">
                  <button
                    type="button"
                    onClick={() => setTargetTemp((t) => Math.max(20, t - 1))}
                    aria-label="ลดอุณหภูมิ"
                    className="w-9 h-9 rounded-full bg-[#162A2B] hover:bg-[#D6BE8A] hover:text-[#162A2B] text-[#FDFCF7] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-sm font-bold w-11 text-center text-[#D6BE8A] tabular-nums">
                    {targetTemp}°C
                  </span>
                  <button
                    type="button"
                    onClick={() => setTargetTemp((t) => Math.min(28, t + 1))}
                    aria-label="เพิ่มอุณหภูมิ"
                    className="w-9 h-9 rounded-full bg-[#162A2B] hover:bg-[#D6BE8A] hover:text-[#162A2B] text-[#FDFCF7] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </BlurFade>

          {/* TOY 02: Local-First Failover Architecture Console */}
          <BlurFade delay={0.14}>
            <div className="h-full rounded-3xl bg-[#162A2B] text-[#FDFCF7] border border-[#162A2B] p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D6BE8A]">
                      TOY 02 · OFFLINE FAILOVER TEST
                    </p>
                    <h3 className="text-lg font-bold mt-1">ทดสอบระบบเมื่อเน็ตบ้านล่ม</h3>
                  </div>

                  {/* Online / Offline Switch */}
                  <div className="inline-flex items-center p-1 rounded-full bg-[#0E1D1E] border border-white/15">
                    <button
                      type="button"
                      onClick={() => setIsOffline(false)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        !isOffline
                          ? "bg-[#E5E3BC] text-[#162A2B]"
                          : "text-[#FDFCF7]/70 hover:text-[#FDFCF7]"
                      }`}
                    >
                      <Wifi className="w-3 h-3" />
                      <span>Online</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOffline(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                        isOffline
                          ? "bg-amber-400 text-[#162A2B]"
                          : "text-[#FDFCF7]/70 hover:text-[#FDFCF7]"
                      }`}
                    >
                      <WifiOff className="w-3 h-3" />
                      <span>จำลองเน็ตล่ม</span>
                    </button>
                  </div>
                </div>

                {/* Responsive Interactive AnimatedBeam Diagram */}
                <div
                  ref={beamBoxRef}
                  className="relative py-3 overflow-hidden"
                >
                  {/* Cloud Indicator */}
                  <div className="relative z-10 flex justify-center mb-8">
                    <div
                      ref={cloudRef}
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-medium transition-all ${
                        isOffline
                          ? "bg-red-950/70 border-red-400/50 text-red-200"
                          : "bg-[#0E1D1E] border-white/15 text-[#FDFCF7]/85"
                      }`}
                    >
                      {isOffline ? (
                        <>
                          <CloudOff className="w-3.5 h-3.5 text-red-400" />
                          <span>Internet: ขาดการเชื่อมต่อ</span>
                        </>
                      ) : (
                        <>
                          <Cloud className="w-3.5 h-3.5 text-[#D6BE8A]" />
                          <span>Internet: ปกติ</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Center Local Hub */}
                  <div className="relative z-10 flex justify-center mb-8">
                    <div className="relative flex items-center justify-center">
                      <span className="absolute w-28 h-28 rounded-full bg-[#D6BE8A]/15 animate-ping [animation-duration:3s]" />
                      <div
                        ref={hubRef}
                        className="relative w-24 h-24 rounded-full bg-[#D6BE8A] text-[#162A2B] border-4 border-[#162A2B] shadow-2xl flex flex-col items-center justify-center"
                      >
                        <Server className="w-5 h-5 mb-1" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          LOCAL HUB
                        </span>
                        <span className="text-[9px] font-mono font-semibold opacity-80">
                          {failoverDevices[activeDevIdx].latency}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 4 Local Devices Row (2x2 on mobile, 4-col on sm+) */}
                  <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {failoverDevices.map((dev, idx) => {
                      const Icon = dev.icon;
                      const isActive = activeDevIdx === idx;
                      return (
                        <button
                          key={dev.id}
                          ref={devRefs[idx]}
                          type="button"
                          onClick={() => setActiveDevIdx(idx)}
                          className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl border transition-all duration-300 cursor-pointer ${
                            isActive
                              ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC] shadow-md"
                              : "bg-[#122324] text-[#FDFCF7] border-white/15 hover:border-[#D6BE8A]/50"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 ${
                              isActive ? "text-[#162A2B]" : "text-[#D6BE8A]"
                            }`}
                          />
                          <span className="text-[11px] font-semibold whitespace-nowrap">
                            {dev.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Beams */}
                  <AnimatedBeam
                    containerRef={beamBoxRef}
                    fromRef={cloudRef}
                    toRef={hubRef}
                    duration={2.2}
                    dashed
                    disabled={isOffline}
                  />
                  {devRefs.map((ref, idx) => (
                    <AnimatedBeam
                      key={failoverDevices[idx].id}
                      containerRef={beamBoxRef}
                      fromRef={hubRef}
                      toRef={ref}
                      duration={2.3 + idx * 0.2}
                      delay={idx * 0.25}
                      active={activeDevIdx === idx}
                      beamColor="#D6BE8A"
                    />
                  ))}
                </div>
              </div>

              {/* Failover Readout Footer */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#FDFCF7]/90">
                  <Zap className="w-4 h-4 text-[#D6BE8A] shrink-0" />
                  <span>
                    {isOffline
                      ? "ระบบภายในบ้านยังทำงานครบ 100% ผ่าน Local Hub"
                      : "อุปกรณ์ทั้งหมดเชื่อมต่อตรงเข้า Local Core ภายในบ้าน"}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#0E1D1E] border border-[#D6BE8A]/30 text-[#D6BE8A] font-mono text-[10px]">
                  {isOffline ? "OFFLINE READY" : "SYNC < 10MS"}
                </span>
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

export default PlaygroundSection;
