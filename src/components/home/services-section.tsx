"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Shield, Video, Music, Sliders, Cpu } from "lucide-react";

const services = [
  {
    num: "01",
    code: "LIGHTING",
    icon: Lightbulb,
    title: "ระบบควบคุมแสงสว่าง (Smart Lighting)",
    description:
      "ปรับระดับแสง สี และจังหวะแสงตามเวลา (Circadian Rhythm) อัตโนมัติ สั่งงานผ่านสวิตช์ผนังดีไซน์เรียบ แอป หรือเสียง",
    href: "/services/lighting",
    tag: "Circadian & Dimming",
  },
  {
    num: "02",
    code: "CCTV 4K",
    icon: Video,
    title: "ระบบกล้องวงจรปิด AI CCTV 4K",
    description:
      "คมชัด 4K HDR พร้อมระบบ AI แยกแยะบุคคลและยานพาหนะ บันทึกข้อมูลลงเครื่อง NVR ภายในบ้านเพื่อความเป็นส่วนตัวสูงสุด",
    href: "/services/cctv",
    tag: "Local NVR Storage",
  },
  {
    num: "03",
    code: "SECURITY",
    icon: Shield,
    title: "ระบบรักษาความปลอดภัย (Smart Security)",
    description:
      "Digital Door Lock สแกนใบหน้า 3D ลายนิ้วมือ เซ็นเซอร์ประตูหน้าต่าง และแจ้งเตือนฉุกเฉินเข้าสู่มือถือทันที",
    href: "/services/security",
    tag: "Biometric & Sensors",
  },
  {
    num: "04",
    code: "AUTOMATION",
    icon: Cpu,
    title: "ระบบบ้านอัตโนมัติ (Home Automation)",
    description:
      "ตั้งค่า Scene เช่น 'Good Morning' หรือ 'Leave Home' เพื่อเปิด-ปิดม่าน แอร์ และไฟทั้งหลังพร้อมกันในสัมผัสเดียว",
    href: "/services/automation",
    tag: "One-Touch Scenes",
  },
  {
    num: "05",
    code: "ACOUSTICS",
    icon: Music,
    title: "ระบบเสียง Multi-Room Audio",
    description:
      "สตรีมเพลง Hi-Res แยกโซนหรือพร้อมกันทั้งบ้าน ซ่อนลำโพงในฝ้าเพดานอย่างกลมกลืน ไร้สายรกตา",
    href: "/services/audio",
    tag: "In-Ceiling Audio",
  },
  {
    num: "06",
    code: "CLIMATE",
    icon: Sliders,
    title: "ระบบแอร์และจัดการพลังงาน",
    description:
      "ควบคุมเครื่องปรับอากาศ ระบบเติมอากาศ ERV และตรวจวัดการใช้ไฟฟ้าแบบเรียลไทม์ ช่วยลดภาระค่าไฟระยะยาว",
    href: "/services/appliances",
    tag: "Energy Management",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-16 md:py-24 border-b border-[#E0DCD1]">
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6C5B] mb-3">
              ENGINEERING SYSTEMS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#2B2B26] leading-[1.18]">
              6 ระบบหลักที่ออกแบบให้ทำงานร่วมกัน
              <span className="block mt-1 font-serif italic font-normal text-[#5E6C5B]">
                อย่างกลมกลืนในทุกห้องของบ้าน
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A5A52] max-w-md leading-relaxed">
            เลือกติดตั้งเฉพาะระบบที่จำเป็น หรือออกแบบครบทั้ง 6 ระบบให้เชื่อมโยงกันภายใต้โครงข่ายมาตรฐานเดียว
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.code}
                href={service.href}
                className="group rounded-3xl bg-[#FAF8F2] p-7 border border-[#E0DCD1] hover:border-[#162A2B]/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-2xl bg-[#162A2B] text-[#E5E3BC] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold tracking-wider text-[#5E6C5B]">
                      {service.num} · {service.code}
                    </span>
                  </div>

                  <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#F4F1E9] text-[#5A5A52] border border-[#E0DCD1] mb-3">
                    {service.tag}
                  </span>

                  <h3 className="text-lg font-semibold text-[#2B2B26] mb-2.5 group-hover:text-[#162A2B]">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#5A5A52] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E0DCD1] flex items-center justify-between text-xs font-semibold text-[#162A2B]">
                  <span>ดูรายละเอียดทางเทคนิค</span>
                  <ArrowRight className="w-4 h-4 text-[#5E6C5B] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Button
            asChild
            variant="outline"
            className="rounded-full bg-transparent border-[#162A2B]/25 text-[#162A2B] hover:bg-[#FAF8F2] px-7 py-5 h-auto text-xs font-semibold"
          >
            <Link href="/services">สำรวจบริการและอุปกรณ์ทั้งหมด</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
