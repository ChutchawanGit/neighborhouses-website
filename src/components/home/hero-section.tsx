"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Lock,
  ShieldCheck,
  Sliders,
  WifiOff,
  Wrench,
} from "lucide-react";

const assurances = [
  { icon: WifiOff, text: "ทำงานได้แม้เน็ตล่ม (Local-First Control)" },
  { icon: Cpu, text: "รองรับ KNX, Matter และ Apple HomeKit" },
  { icon: Wrench, text: "เดินท่อร้อยสายซ่อนเรียบเนียนตามแบบ" },
  { icon: Sliders, text: "รวมทุกอุปกรณ์ในแอปเดียว ไม่กระจัดกระจาย" },
  { icon: Lock, text: "ไม่มีค่า Subscription รายเดือนแอบแฝง" },
  { icon: ShieldCheck, text: "ทีมวิศวกรดูแล On-Site สูงสุด 5 ปี" },
];

const floatingBadges = [
  "Local-First Privacy · ข้อมูลอยู่ในบ้าน 100%",
  "Zero Monthly Fees · ไม่มีค่ารายเดือน",
  "5-Year On-Site Warranty · รับประกันศูนย์ไทย",
];

export function HeroSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] pt-10 pb-16 md:pt-16 md:pb-24 border-b border-[#E0DCD1]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline, Assurances & Trust Strip */}
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6C5B] mb-4">
              ARCHITECTURAL SMART HOME ENGINEERING
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-semibold tracking-tight text-[#2B2B26] leading-[1.14] mb-5">
              บ้านที่เข้าใจจังหวะชีวิตคุณ
              <span className="block mt-1 font-serif italic font-normal text-[#5E6C5B]">
                โดยไม่ต้องปรับตัวเข้าหาเทคโนโลยี
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#5A5A52] leading-relaxed max-w-2xl mb-8">
              เราออกแบบและติดตั้งระบบบ้านอัจฉริยะร่วมกับสถาปนิกและผู้รับเหมาตั้งแต่ขั้นวางผัง
              เพื่อให้แสงสว่าง ความปลอดภัย และอุณหภูมิทำงานร่วมกันอย่างเงียบเชียบและเสถียรในระยะยาว
            </p>

            {/* 2-Column Engineering Assurances */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-9 max-w-xl">
              {assurances.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center gap-2.5 text-sm text-[#2B2B26]">
                    <Icon className="w-4 h-4 text-[#5E6C5B] shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Dual Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#162A2B] text-[#FDFCF7] hover:bg-[#1E3738] px-7 py-6 h-auto text-sm font-semibold tracking-wide transition-colors"
              >
                <Link href="/contact" className="inline-flex items-center gap-2">
                  <span>นัดสำรวจหน้างานฟรี</span>
                  <ArrowRight className="w-4 h-4 text-[#E5E3BC]" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full bg-transparent hover:bg-[#FAF8F2] border-[#162A2B]/25 text-[#162A2B] px-7 py-6 h-auto text-sm font-medium tracking-wide"
              >
                <Link href="/calculator">คำนวณงบประมาณเบื้องต้น</Link>
              </Button>
            </div>

            {/* Certification & Origin Proof Strip */}
            <div className="pt-5 border-t border-[#E0DCD1] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5A5A52]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#2B2B26]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5E6C5B]" />
                KNX &amp; Matter Certified
              </span>
              <span className="text-[#D2CEC2]">·</span>
              <span>มาตรฐานการเดินสายไฟ วสท.</span>
              <span className="text-[#D2CEC2]">·</span>
              <span>ประสบการณ์ติดตั้งกว่า 500+ โครงการ</span>
              <span className="text-[#D2CEC2]">·</span>
              <span>อุปกรณ์รับประกันศูนย์ไทย 100%</span>
            </div>
          </div>

          {/* Right Column: Architectural Visual + Floating Trust Pills */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-[#E0DCD1] bg-[#FAF8F2] shadow-lg">
              <div className="aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] relative">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
                  alt="บ้านพักอาศัยที่ออกแบบระบบไฟและ Smart Home ร่วมกับสถาปัตยกรรม"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162A2B]/65 via-transparent to-transparent" />

                {/* Floating Trust Pills */}
                <div className="absolute bottom-5 left-5 right-5 flex flex-col items-start gap-2">
                  {floatingBadges.map((badge, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F2]/95 text-[#162A2B] text-xs font-medium shadow-sm border border-[#E0DCD1]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5E6C5B]" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
