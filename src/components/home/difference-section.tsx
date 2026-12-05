"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Cloud,
  CloudOff,
  Cpu,
  EyeOff,
  Lightbulb,
  Lock,
  Music,
  Server,
  Sliders,
  Video,
  Wifi,
  WifiOff,
  Zap,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { MagicCard } from "@/components/magicui/magic-card";

const pillars = [
  {
    icon: Server,
    title: "เสถียรแม้อินเทอร์เน็ตล่ม",
    description:
      "ประมวลผลผ่าน Local Hub ภายในบ้าน สวิตช์ไฟและระบบความปลอดภัยทำงานได้ปกติแม้เน็ตขัดข้อง",
  },
  {
    icon: EyeOff,
    title: "ซ่อนสายกลมกลืนกับสถาปัตยกรรม",
    description:
      "ประสานงานกับสถาปนิกตั้งแต่ขั้นทำแบบไฟฟ้า เก็บงานเดินสายเรียบร้อย ไม่กระทบดีไซน์ผนังและฝ้า",
  },
  {
    icon: Cpu,
    title: "มาตรฐานเปิด ไม่ผูกขาดแบรนด์",
    description:
      "รองรับ KNX, Matter และ Apple HomeKit รวมทุกอุปกรณ์ในแอปเดียว และไม่มีค่าบริการรายเดือน",
  },
];

const devices = [
  {
    id: "lighting",
    label: "Smart Lighting",
    icon: Lightbulb,
    command: "ปรับแสง Warm Dimming 40% (Scene ห้องนั่งเล่น)",
    latency: "6ms",
  },
  {
    id: "lock",
    label: "Door Lock",
    icon: Lock,
    command: "ตรวจสอบสถานะกลอนประตู & ปลดล็อก Biometric",
    latency: "9ms",
  },
  {
    id: "cctv",
    label: "AI CCTV 4K",
    icon: Video,
    command: "บันทึกภาพลง NVR ภายในบ้านต่อเนื่อง 24 ชม.",
    latency: "8ms",
  },
  {
    id: "climate",
    label: "Climate & ERV",
    icon: Sliders,
    command: "รักษาระดับอุณหภูมิ 24°C และกรองอากาศ PM2.5",
    latency: "10ms",
  },
  {
    id: "audio",
    label: "Multi-Room Audio",
    icon: Music,
    command: "เล่นเสียง Hi-Res ผ่าน Local Network ภายในบ้าน",
    latency: "7ms",
  },
];

export function DifferenceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cloudRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLButtonElement>(null);
  const lockRef = useRef<HTMLButtonElement>(null);
  const cctvRef = useRef<HTMLButtonElement>(null);
  const climateRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLButtonElement>(null);

  const [isOfflineSim, setIsOfflineSim] = useState(false);
  const [activeDeviceIdx, setActiveDeviceIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle active device telemetry so the diagram feels alive automatically
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveDeviceIdx((prev) => (prev + 1) % devices.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeDevice = devices[activeDeviceIdx];

  const getRefById = (id: string) => {
    switch (id) {
      case "lighting":
        return lightRef;
      case "lock":
        return lockRef;
      case "cctv":
        return cctvRef;
      case "climate":
        return climateRef;
      default:
        return audioRef;
    }
  };

  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5E3BC] mb-4">
              WHY NEIGHBOR HOUSES
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.3] mb-4">
              อุปกรณ์ทั่วไปเชื่อมแค่ Wi-Fi
              <span className="block mt-1.5 font-medium text-[#E5E3BC]">
                ระบบของเราวางโครงสร้างเหมือนงานวิศวกรรมอาคาร
              </span>
            </h2>
          </div>
        </BlurFade>

        {/* Interactive Local-First Failover Simulator */}
        <BlurFade delay={0.1}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="max-w-4xl mx-auto mb-14 rounded-3xl bg-[#1E3738]/75 border border-white/15 p-5 sm:p-8 shadow-2xl"
          >
            {/* Top Interactive Controls Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5E3BC] animate-pulse" />
                <span className="text-xs font-semibold tracking-wide text-[#FDFCF7]">
                  Local-First Architecture Simulator
                </span>
              </div>

              {/* Interactive Online / Offline Failover Toggle */}
              <div className="inline-flex items-center p-1 rounded-full bg-[#162A2B] border border-white/15">
                <button
                  type="button"
                  onClick={() => setIsOfflineSim(false)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    !isOfflineSim
                      ? "bg-[#E5E3BC] text-[#162A2B] shadow-sm"
                      : "text-[#FDFCF7]/70 hover:text-[#FDFCF7]"
                  }`}
                >
                  <Wifi className="w-3.5 h-3.5" />
                  <span>อินเทอร์เน็ตปกติ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOfflineSim(true)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isOfflineSim
                      ? "bg-amber-400 text-[#162A2B] shadow-sm"
                      : "text-[#FDFCF7]/70 hover:text-[#FDFCF7]"
                  }`}
                >
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>จำลองเน็ตบ้านล่ม</span>
                </button>
              </div>
            </div>

            {/* Diagram Canvas */}
            <div
              ref={containerRef}
              className="relative py-4 sm:py-6 overflow-hidden"
            >
              {/* Cloud / External Internet Node (Top Center) */}
              <div className="relative z-10 flex justify-center mb-10 sm:mb-12">
                <div
                  ref={cloudRef}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium transition-all duration-300 ${
                    isOfflineSim
                      ? "bg-red-950/60 border-red-400/50 text-red-200"
                      : "bg-[#162A2B] border-white/20 text-[#FDFCF7]/85"
                  }`}
                >
                  {isOfflineSim ? (
                    <>
                      <CloudOff className="w-3.5 h-3.5 text-red-400" />
                      <span>External Internet: ขาดการเชื่อมต่อ</span>
                    </>
                  ) : (
                    <>
                      <Cloud className="w-3.5 h-3.5 text-[#E5E3BC]" />
                      <span>External Internet: เชื่อมต่อปกติ (Remote Access)</span>
                    </>
                  )}
                </div>
              </div>

              {/* Main Hub + 5 Interactive Device Nodes */}
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-7 md:gap-8">
                {/* Left / Top Group */}
                <div className="grid grid-cols-2 md:flex md:flex-col gap-3 sm:gap-6 w-full md:w-auto">
                  {devices.slice(0, 2).map((dev) => {
                    const Icon = dev.icon;
                    const idx = devices.findIndex((d) => d.id === dev.id);
                    const isActive = activeDeviceIdx === idx;
                    return (
                      <button
                        key={dev.id}
                        ref={getRefById(dev.id)}
                        type="button"
                        onClick={() => {
                          setActiveDeviceIdx(idx);
                          setIsPaused(true);
                        }}
                        className={`flex items-center justify-center md:justify-start gap-2.5 px-3.5 py-2.5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC] shadow-lg scale-[1.03]"
                            : "bg-[#162A2B] text-[#FDFCF7] border-white/15 hover:border-[#E5E3BC]/50"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#162A2B]" : "text-[#E5E3BC]"
                          }`}
                        />
                        <span className="text-[11px] sm:text-xs font-semibold whitespace-nowrap">
                          {dev.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Center Local Hub with Pulse Ring */}
                <div className="relative flex items-center justify-center shrink-0">
                  <span className="absolute w-32 h-32 rounded-full bg-[#E5E3BC]/15 animate-ping [animation-duration:3s]" />
                  <div
                    ref={hubRef}
                    className="relative flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#E5E3BC] text-[#162A2B] shadow-2xl border-4 border-[#162A2B]"
                  >
                    <Server className="w-6 h-6 sm:w-7 sm:h-7 mb-1" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      Local Hub
                    </span>
                    <span className="text-[9px] font-semibold opacity-80">
                      {activeDevice.latency} · Local
                    </span>
                  </div>
                </div>

                {/* Right / Bottom Group */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-3 sm:gap-5 w-full md:w-auto">
                  {devices.slice(2).map((dev) => {
                    const Icon = dev.icon;
                    const idx = devices.findIndex((d) => d.id === dev.id);
                    const isActive = activeDeviceIdx === idx;
                    return (
                      <button
                        key={dev.id}
                        ref={getRefById(dev.id)}
                        type="button"
                        onClick={() => {
                          setActiveDeviceIdx(idx);
                          setIsPaused(true);
                        }}
                        className={`flex items-center justify-center md:justify-start gap-2.5 px-3.5 py-2.5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                          dev.id === "audio" ? "col-span-2 sm:col-span-1" : ""
                        } ${
                          isActive
                            ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC] shadow-lg scale-[1.03]"
                            : "bg-[#162A2B] text-[#FDFCF7] border-white/15 hover:border-[#E5E3BC]/50"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#162A2B]" : "text-[#E5E3BC]"
                          }`}
                        />
                        <span className="text-[11px] sm:text-xs font-semibold whitespace-nowrap">
                          {dev.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Beams */}
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={cloudRef}
                toRef={hubRef}
                duration={2.4}
                dashed
                disabled={isOfflineSim}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={lightRef}
                toRef={hubRef}
                curvature={-28}
                duration={2.4}
                active={activeDevice.id === "lighting"}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={lockRef}
                toRef={hubRef}
                curvature={28}
                duration={2.8}
                delay={0.4}
                active={activeDevice.id === "lock"}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={cctvRef}
                toRef={hubRef}
                curvature={-32}
                reverse
                duration={2.6}
                delay={0.2}
                active={activeDevice.id === "cctv"}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={climateRef}
                toRef={hubRef}
                curvature={0}
                reverse
                duration={2.3}
                delay={0.5}
                active={activeDevice.id === "climate"}
              />
              <AnimatedBeam
                containerRef={containerRef}
                fromRef={audioRef}
                toRef={hubRef}
                curvature={32}
                reverse
                duration={2.9}
                delay={0.7}
                active={activeDevice.id === "audio"}
              />
            </div>

            {/* Live Telemetry Status Readout */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-[#FDFCF7]">
                <Zap className="w-4 h-4 text-[#E5E3BC] shrink-0" />
                <span>
                  <strong className="text-[#E5E3BC]">{activeDevice.label}:</strong>{" "}
                  {activeDevice.command}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#162A2B] border border-[#E5E3BC]/30 text-[#E5E3BC] font-mono text-[11px] shrink-0">
                {isOfflineSim ? "FAILOVER ACTIVE · 100% LOCAL" : `LOCAL SYNC · ${activeDevice.latency}`}
              </span>
            </div>
          </div>
        </BlurFade>

        {/* 3 Engineering Pillars with MagicCard Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <BlurFade key={idx} delay={0.1 * (idx + 1)}>
                <MagicCard
                  gradientColor="rgba(229, 227, 188, 0.14)"
                  className="h-full rounded-3xl bg-[#1E3738]/80 border border-white/10 hover:border-[#E5E3BC]/35 transition-colors p-8"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#E5E3BC]/15 text-[#E5E3BC] flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#FDFCF7] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#FDFCF7]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </MagicCard>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default DifferenceSection;
