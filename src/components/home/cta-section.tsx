"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";

export function CTASection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-16 md:py-24">
      <div className="container">
        <div className="rounded-3xl bg-[#FAF8F2] border border-[#E0DCD1] p-8 sm:p-12 md:p-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6C5B] mb-3">
                PRIVATE CONSULTATION
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#2B2B26] leading-[1.2] mb-4">
                วางแผนระบบบ้านอัจฉริยะกับทีมวิศวกร
                <span className="block mt-1 font-serif italic font-normal text-[#5E6C5B]">
                  สำรวจหน้างานและให้คำปรึกษาฟรี ไม่มีข้อผูกมัด
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#5A5A52] leading-relaxed max-w-2xl mb-6">
                ไม่ว่าบ้านของคุณกำลังอยู่ในขั้นตอนเขียนแบบ ก่อสร้าง หรือรีโนเวท
                ทีมวิศวกรของเราพร้อมช่วยตรวจแบบไฟฟ้า วางผังระบบ และประเมินงบประมาณที่เหมาะสมให้คุณ
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#162A2B] text-[#FDFCF7] hover:bg-[#1E3738] px-7 py-6 h-auto text-sm font-semibold"
                >
                  <Link href="/contact" className="inline-flex items-center gap-2">
                    <span>นัดหมายสำรวจหน้างานฟรี</span>
                    <ArrowRight className="w-4 h-4 text-[#E5E3BC]" />
                  </Link>
                </Button>

                <a
                  href="tel:021234567"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#162A2B]/25 hover:bg-[#F4F1E9] text-[#162A2B] text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5E6C5B]" />
                  <span>โทร 02-123-4567</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#E0DCD1] lg:pl-8 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#5E6C5B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#2B2B26]">อุปกรณ์แท้ศูนย์ไทย 100%</p>
                  <p className="text-xs text-[#5A5A52] mt-0.5">รับประกันอุปกรณ์และงานติดตั้งสูงสุด 5 ปี</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#5E6C5B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#2B2B26]">ส่งมอบแบบ As-Built Drawing</p>
                  <p className="text-xs text-[#5A5A52] mt-0.5">มีเอกสารผังวงจรครบถ้วน ดูแลต่อได้ในระยะยาว</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#5E6C5B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#2B2B26]">ไม่มีค่าบริการรายเดือน</p>
                  <p className="text-xs text-[#5A5A52] mt-0.5">ระบบ Local-First ทำงานเสถียรในบ้านของคุณเอง</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
