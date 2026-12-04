"use client";

import React, { useRef } from "react";
import { Cpu, EyeOff, Lightbulb, Lock, Server, Sliders, Video, Music } from "lucide-react";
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

export function DifferenceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const cctvRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef<HTMLDivElement>(null);
  const climateRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLDivElement>(null);

  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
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

        {/* Interactive AnimatedBeam Architecture Diagram (Responsive Mobile + Desktop) */}
        <BlurFade delay={0.1}>
          <div
            ref={containerRef}
            className="relative max-w-3xl mx-auto mb-14 rounded-3xl bg-[#1E3738]/70 border border-white/10 p-5 sm:p-10 overflow-hidden"
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
              {/* Left / Top Group: Lighting & Security */}
              <div className="grid grid-cols-2 md:flex md:flex-col gap-3 sm:gap-6 w-full md:w-auto">
                <div
                  ref={lightRef}
                  className="flex items-center justify-center md:justify-start gap-2 px-3 py-2.5 rounded-2xl bg-[#162A2B] border border-white/15 shadow-md"
                >
                  <Lightbulb className="w-4 h-4 text-[#E5E3BC] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">Smart Lighting</span>
                </div>
                <div
                  ref={lockRef}
                  className="flex items-center justify-center md:justify-start gap-2 px-3 py-2.5 rounded-2xl bg-[#162A2B] border border-white/15 shadow-md"
                >
                  <Lock className="w-4 h-4 text-[#E5E3BC] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">Door Lock</span>
                </div>
              </div>

              {/* Center Hub */}
              <div
                ref={hubRef}
                className="relative flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#E5E3BC] text-[#162A2B] shadow-2xl border-4 border-[#162A2B] shrink-0"
              >
                <Server className="w-6 h-6 sm:w-7 sm:h-7 mb-1" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Local Hub</span>
                <span className="text-[9px] font-medium opacity-80">&lt; 12ms</span>
              </div>

              {/* Right / Bottom Group: CCTV, Climate, Audio */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-col gap-3 sm:gap-5 w-full md:w-auto">
                <div
                  ref={cctvRef}
                  className="flex items-center justify-center md:justify-start gap-2 px-3 py-2.5 rounded-2xl bg-[#162A2B] border border-white/15 shadow-md"
                >
                  <Video className="w-4 h-4 text-[#E5E3BC] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">AI CCTV 4K</span>
                </div>
                <div
                  ref={climateRef}
                  className="flex items-center justify-center md:justify-start gap-2 px-3 py-2.5 rounded-2xl bg-[#162A2B] border border-white/15 shadow-md"
                >
                  <Sliders className="w-4 h-4 text-[#E5E3BC] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">Climate &amp; ERV</span>
                </div>
                <div
                  ref={audioRef}
                  className="col-span-2 sm:col-span-1 flex items-center justify-center md:justify-start gap-2 px-3 py-2.5 rounded-2xl bg-[#162A2B] border border-white/15 shadow-md"
                >
                  <Music className="w-4 h-4 text-[#E5E3BC] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-medium whitespace-nowrap">Multi-Room Audio</span>
                </div>
              </div>
            </div>

            {/* Animated Beams connecting all systems to Local Hub */}
            <AnimatedBeam containerRef={containerRef} fromRef={lightRef} toRef={hubRef} curvature={-30} duration={3} />
            <AnimatedBeam containerRef={containerRef} fromRef={lockRef} toRef={hubRef} curvature={30} duration={3.4} delay={0.4} />
            <AnimatedBeam containerRef={containerRef} fromRef={cctvRef} toRef={hubRef} curvature={-35} reverse duration={3.2} delay={0.2} />
            <AnimatedBeam containerRef={containerRef} fromRef={climateRef} toRef={hubRef} curvature={0} reverse duration={2.8} delay={0.6} />
            <AnimatedBeam containerRef={containerRef} fromRef={audioRef} toRef={hubRef} curvature={35} reverse duration={3.6} delay={0.8} />

            <p className="relative z-10 text-center text-[11px] text-[#E5E3BC]/80 mt-6">
              ทุกอุปกรณ์เชื่อมต่อตรงเข้าสู่ Local Hub ภายในบ้าน — ทำงานต่อเนื่องแม้ไม่มีอินเทอร์เน็ต
            </p>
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
