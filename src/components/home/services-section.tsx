"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb, Shield, Video, Music, Sliders, Cpu } from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { BlurFade } from "@/components/magicui/blur-fade";

const services = [
  {
    Icon: Lightbulb,
    name: "Smart Lighting",
    badge: "Circadian",
    description:
      "ปรับแสงและอุณหภูมิสีอัตโนมัติตามช่วงเวลาของวัน สั่งงานผ่านสวิตช์ผนังดีไซน์เรียบ แอป หรือเสียง",
    href: "/services/lighting",
    className: "lg:col-span-2",
    background: (
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-gradient-to-br from-[#E5E3BC]/45 via-[#E5E3BC]/10 to-transparent blur-2xl" />
    ),
  },
  {
    Icon: Video,
    name: "AI CCTV 4K",
    badge: "Local NVR",
    description: "กล้องตรวจจับบุคคลและรถ บันทึกลงเครื่องในบ้านเพื่อความเป็นส่วนตัว",
    href: "/services/cctv",
    className: "lg:col-span-1",
  },
  {
    Icon: Shield,
    name: "Smart Security",
    badge: "Biometric",
    description: "Digital Door Lock สแกนใบหน้า 3D ลายนิ้วมือ และเซ็นเซอร์รอบบ้าน",
    href: "/services/security",
    className: "lg:col-span-1",
  },
  {
    Icon: Cpu,
    name: "Home Automation",
    badge: "One-Touch",
    description:
      "ตั้งค่า Scene เช่น 'Good Morning' หรือ 'Leave Home' เพื่อคุมม่าน แอร์ และไฟทั้งหลังในสัมผัสเดียว",
    href: "/services/automation",
    className: "lg:col-span-2",
    background: (
      <div className="absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-gradient-to-tl from-[#5E6C5B]/20 via-transparent to-transparent blur-2xl" />
    ),
  },
  {
    Icon: Music,
    name: "Multi-Room Audio",
    badge: "Acoustics",
    description: "ระบบเสียง Hi-Res ฝังฝ้าเพดานอย่างกลมกลืน ไร้สายรกตา",
    href: "/services/audio",
    className: "lg:col-span-1",
  },
  {
    Icon: Sliders,
    name: "Climate & Energy",
    badge: "Efficiency",
    description: "ควบคุมเครื่องปรับอากาศ ระบบเติมอากาศ ERV และตรวจวัดพลังงานแบบเรียลไทม์",
    href: "/services/appliances",
    className: "lg:col-span-2",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28">
      <div className="container">
        <BlurFade>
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
        </BlurFade>

        <BlurFade delay={0.1}>
          <BentoGrid>
            {services.map((service) => (
              <BentoCard key={service.name} {...service} />
            ))}
          </BentoGrid>
        </BlurFade>
      </div>
    </section>
  );
}

export default ServicesSection;
