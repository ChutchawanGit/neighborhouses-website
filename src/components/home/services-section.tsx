"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb, Shield, Video, Music, Sliders, Cpu } from "lucide-react";

const services = [
  {
    icon: Lightbulb,
    title: "Smart Lighting",
    description: "ปรับแสงและอุณหภูมิสีอัตโนมัติตามช่วงเวลา",
    href: "/services/lighting",
  },
  {
    icon: Video,
    title: "AI CCTV 4K",
    description: "กล้องตรวจจับบุคคลและรถ บันทึกข้อมูลภายในบ้าน",
    href: "/services/cctv",
  },
  {
    icon: Shield,
    title: "Smart Security",
    description: "Digital Door Lock สแกนใบหน้า และเซ็นเซอร์ประตู",
    href: "/services/security",
  },
  {
    icon: Cpu,
    title: "Home Automation",
    description: "สั่งงานม่าน แอร์ และไฟทั้งหลังในสัมผัสเดียว",
    href: "/services/automation",
  },
  {
    icon: Music,
    title: "Multi-Room Audio",
    description: "ระบบเสียง Hi-Res ฝังฝ้าเพดานกลมกลืนไร้สาย",
    href: "/services/audio",
  },
  {
    icon: Sliders,
    title: "Climate & Energy",
    description: "ควบคุมแอร์ ระบบเติมอากาศ และจัดการพลังงาน",
    href: "/services/appliances",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-3">
              ENGINEERING SYSTEMS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2B2B26] leading-[1.3]">
              6 ระบบหลักสำหรับบ้านยุคใหม่
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#162A2B] hover:underline shrink-0"
          >
            <span>ดูบริการทั้งหมด</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-3xl bg-[#FAF8F2] p-7 border border-[#E0DCD1] hover:border-[#162A2B]/30 transition-all duration-200 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#162A2B] text-[#E5E3BC] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-base font-semibold text-[#2B2B26]">
                      {service.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#5E6C5B] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-sm text-[#5A5A52] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
