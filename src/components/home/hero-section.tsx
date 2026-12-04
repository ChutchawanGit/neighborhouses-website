"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] pt-12 pb-16 md:pt-20 md:pb-28">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Focused Editorial Message */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-4">
              ARCHITECTURAL SMART LIVING
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#2B2B26] leading-[1.3] mb-5">
              บ้านอัจฉริยะมาตรฐานสถาปัตยกรรม
              <span className="block mt-2 font-medium text-[#5E6C5B]">
                เสถียร ไร้รอยต่อ และไม่ต้องพึ่งคลาวด์
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#5A5A52] leading-relaxed max-w-lg mb-8">
              ออกแบบและเดินระบบร่วมกับสถาปนิกตั้งแต่ขั้นวางผัง
              ควบคุมแสงสว่าง แอร์ และความปลอดภัยในแอปเดียว โดยไม่มีค่าบริการรายเดือน
            </p>

            {/* Clean Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#162A2B] text-[#FDFCF7] hover:bg-[#1E3738] px-8 py-6 h-auto text-sm font-semibold"
              >
                <Link href="/contact" className="inline-flex items-center justify-center gap-2">
                  <span>นัดสำรวจหน้างานฟรี</span>
                  <ArrowRight className="w-4 h-4 text-[#E5E3BC]" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full bg-transparent hover:bg-[#FAF8F2] border-[#162A2B]/25 text-[#162A2B] px-7 py-6 h-auto text-sm font-medium"
              >
                <Link href="/packages">ดูแพ็คเกจติดตั้ง</Link>
              </Button>
            </div>

            {/* Single Calm Trust Line */}
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#5A5A52] pt-6 border-t border-[#E0DCD1]">
              <ShieldCheck className="w-4 h-4 text-[#5E6C5B] shrink-0" />
              <span>KNX &amp; Matter Certified · รับประกันงานติดตั้งและอุปกรณ์สูงสุด 5 ปี</span>
            </div>
          </div>

          {/* Right Column: Clean Architectural Photography (No Cluttered Overlays) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#E0DCD1] bg-[#FAF8F2] shadow-md">
              <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] relative">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
                  alt="บ้านพักอาศัยที่ออกแบบระบบไฟและ Smart Home ร่วมกับสถาปัตยกรรม"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
