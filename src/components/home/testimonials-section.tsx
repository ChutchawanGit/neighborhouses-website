"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

const testimonials = [
  {
    quote:
      "ทีมวิศวกรประสานงานกับอินทีเรียตั้งแต่ช่วงเดินท่อไฟ ทำให้สวิตช์และอุปกรณ์ทุกจุดกลมกลืนกับผนังบ้าน ไม่รกตาเลยครับ",
    author: "คุณสมศักดิ์ จิตรสุขใส",
    scope: "บ้านเดี่ยว จ.นนทบุรี · KNX + Smart Lighting",
  },
  {
    quote:
      "ระบบทำงานเร็วและเสถียรมาก แม้ช่วงที่เน็ตบ้านมีปัญหาก็ยังกดเปิด-ปิดไฟและเช็คกล้องได้ตามปกติ บริการหลังการขายตอบไวมากค่ะ",
    author: "คุณพิมพ์มาดา วิริยะพันธ์",
    scope: "เพนท์เฮาส์ สุขุมวิท · Security + AI CCTV 4K",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-3">
              CLIENT STORIES
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2B2B26] leading-[1.3]">
              เสียงจากเจ้าของบ้านที่ใช้งานจริง
            </h2>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {testimonials.map((t, idx) => (
            <BlurFade key={idx} delay={0.1 * (idx + 1)}>
              <div className="h-full rounded-3xl bg-[#FAF8F2] p-8 sm:p-10 border border-[#E0DCD1] flex flex-col justify-between">
                <p className="text-[#2B2B26] text-base sm:text-lg leading-[1.8] mb-8">
                  “{t.quote}”
                </p>

                <div className="pt-5 border-t border-[#E0DCD1] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-semibold text-sm text-[#2B2B26]">{t.author}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#5E6C5B]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t.scope}</span>
                  </span>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>

        {/* Minimal, High-Trust Consultation CTA */}
        <BlurFade delay={0.2}>
          <div className="rounded-3xl bg-[#FAF8F2] border border-[#E0DCD1] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
            <div className="max-w-xl">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2B2B26] leading-[1.3] mb-2">
                พร้อมวางแผนระบบสำหรับบ้านของคุณ?
              </h3>
              <p className="text-sm sm:text-base text-[#5A5A52]">
                นัดทีมวิศวกรเข้าสำรวจหน้างานและประเมินงบประมาณฟรี ไม่มีข้อผูกมัด
              </p>
            </div>
            <Link href="/contact" className="inline-flex shrink-0">
              <ShimmerButton
                className="px-8 py-4 text-sm"
                shimmerColor="#E5E3BC"
                background="#162A2B"
              >
                <span className="inline-flex items-center gap-2">
                  <span>นัดสำรวจหน้างานฟรี</span>
                  <ArrowRight className="w-4 h-4 text-[#E5E3BC]" />
                </span>
              </ShimmerButton>
            </Link>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

export default TestimonialsSection;
