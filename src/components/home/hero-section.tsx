"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Marquee } from "@/components/magicui/marquee";
import { BorderBeam } from "@/components/magicui/border-beam";
import { WordRotate } from "@/components/magicui/word-rotate";

const partners = [
  "KNX Association",
  "Matter Standard",
  "Apple HomeKit",
  "Lutron Lighting",
  "Aqara Pro",
  "Ubiquiti UniFi",
  "Sonos Architectural",
  "Google Home",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F4F1E9] text-[#2B2B26] pt-12 pb-12 md:pt-20 md:pb-16">
      {/* Subtle Architectural Dot Pattern Backdrop */}
      <DotPattern
        width={24}
        height={24}
        cr={1}
        className="opacity-45 [mask-image:radial-gradient(600px_circle_at_70%_35%,white,transparent)]"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Staggered BlurFade Editorial Content */}
          <div className="lg:col-span-6">
            <BlurFade delay={0.05}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-4">
                ARCHITECTURAL SMART LIVING
              </p>
            </BlurFade>

            <BlurFade delay={0.12}>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#2B2B26] leading-[1.3] mb-5">
                บ้านอัจฉริยะมาตรฐานสถาปัตยกรรม
                <span className="block mt-2 font-medium text-[#5E6C5B]">
                  <WordRotate
                    words={[
                      "เสถียร ไร้รอยต่อ และไม่ต้องพึ่งคลาวด์",
                      "กลมกลืนกับทุกงานออกแบบภายใน",
                      "ควบคุมทั้งบ้านในแอปเดียว ไร้ค่ารายเดือน",
                    ]}
                  />
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.2}>
              <p className="text-base sm:text-lg text-[#5A5A52] leading-relaxed max-w-lg mb-8">
                ออกแบบและเดินระบบร่วมกับสถาปนิกตั้งแต่ขั้นวางผัง
                ควบคุมแสงสว่าง แอร์ และความปลอดภัยในแอปเดียว โดยไม่มีค่าบริการรายเดือน
              </p>
            </BlurFade>

            {/* Shimmer Primary CTA + Outlined Secondary */}
            <BlurFade delay={0.28}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
                <Link href="/contact" className="inline-flex">
                  <ShimmerButton
                    className="w-full sm:w-auto px-8 py-4 text-sm"
                    shimmerColor="#E5E3BC"
                    background="#162A2B"
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      <span>นัดสำรวจหน้างานฟรี</span>
                      <ArrowRight className="w-4 h-4 text-[#E5E3BC]" />
                    </span>
                  </ShimmerButton>
                </Link>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full bg-transparent hover:bg-[#FAF8F2] border-[#162A2B]/25 text-[#162A2B] px-7 py-6 h-auto text-sm font-medium"
                >
                  <Link href="/packages">ดูแพ็คเกจติดตั้ง</Link>
                </Button>
              </div>
            </BlurFade>

            {/* Credibility Metrics with NumberTicker */}
            <BlurFade delay={0.35}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E0DCD1]">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#162A2B]">
                    <NumberTicker value={500} suffix="+" />
                  </p>
                  <p className="text-xs text-[#5A5A52] mt-0.5">โครงการที่ติดตั้ง</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#162A2B]">
                    <NumberTicker value={99.98} decimalPlaces={2} suffix="%" />
                  </p>
                  <p className="text-xs text-[#5A5A52] mt-0.5">ความเสถียรระบบ</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-[#162A2B]">
                    <NumberTicker value={5} suffix=" ปี" />
                  </p>
                  <p className="text-xs text-[#5A5A52] mt-0.5">รับประกัน On-Site</p>
                </div>
              </div>
            </BlurFade>
          </div>

          {/* Right Column: Architectural Photography with Subtle BorderBeam */}
          <div className="lg:col-span-6">
            <BlurFade delay={0.2}>
              <div className="relative rounded-3xl overflow-hidden border border-[#E0DCD1] bg-[#FAF8F2] shadow-lg">
                <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] relative">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
                    alt="บ้านพักอาศัยที่ออกแบบระบบไฟและ Smart Home ร่วมกับสถาปัตยกรรม"
                    className="w-full h-full object-cover"
                  />
                </div>
                <BorderBeam
                  size={240}
                  duration={14}
                  colorFrom="#E5E3BC"
                  colorTo="#5E6C5B"
                />
              </div>
            </BlurFade>
          </div>
        </div>

        {/* Ecosystem & Standards Marquee Strip */}
        <BlurFade delay={0.4}>
          <div className="mt-14 pt-8 border-t border-[#E0DCD1]">
            <div className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6C5B] mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>รองรับมาตรฐานสากลและแบรนด์ชั้นนำ</span>
            </div>
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
              <Marquee pauseOnHover className="[--duration:30s]">
                {partners.map((partner) => (
                  <div
                    key={partner}
                    className="px-5 py-2 rounded-full bg-[#FAF8F2] border border-[#E0DCD1] text-xs font-semibold text-[#2B2B26] whitespace-nowrap shadow-xs"
                  >
                    {partner}
                  </div>
                ))}
              </Marquee>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F4F1E9] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F4F1E9] to-transparent" />
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

export default HeroSection;
