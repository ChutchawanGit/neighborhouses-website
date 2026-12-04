"use client";

import Link from "next/link";
import { ArrowRight, Lightbulb, Shield, Video, Music, Sliders, Cpu } from "lucide-react";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { BlurFade } from "@/components/magicui/blur-fade";
import { OrbitingCircles } from "@/components/magicui/orbiting-circles";
import { AnimatedList } from "@/components/magicui/animated-list";

const securityFeed = [
  { title: "ประตูหน้าบ้านปลดล็อก", detail: "Face ID — คุณสมศักดิ์", time: "เมื่อสักครู่" },
  { title: "AI CCTV · โรงจอดรถ", detail: "ตรวจพบรถยนต์เข้าพื้นที่", time: "2 นาทีที่แล้ว" },
  { title: "โหมด Evening Scene", detail: "หรี่ไฟห้องนั่งเล่น 40% · ปิดม่าน", time: "18:30 น." },
  { title: "ERV Air Quality", detail: "PM2.5 ภายในบ้าน 6 µg/m³", time: "ปกติ" },
];

const services = [
  {
    Icon: Lightbulb,
    name: "Smart Lighting",
    badge: "Circadian",
    description:
      "ปรับแสงและอุณหภูมิสีอัตโนมัติตามช่วงเวลาของวัน สั่งงานผ่านสวิตช์ผนังดีไซน์เรียบ แอป หรือเสียง",
    href: "/services/lighting",
    className: "lg:col-span-2 min-h-[260px]",
    background: (
      <div className="absolute right-6 top-6 hidden sm:flex h-44 w-44 items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-[#162A2B] text-[#E5E3BC] flex items-center justify-center text-xs font-bold shadow-md">
          NH
        </div>
        <OrbitingCircles duration={18} radius={52}>
          <span className="px-2 py-0.5 rounded-full bg-[#FAF8F2] border border-[#E0DCD1] text-[10px] font-semibold text-[#162A2B] shadow-xs">
            KNX
          </span>
        </OrbitingCircles>
        <OrbitingCircles duration={26} radius={78} reverse>
          <span className="px-2 py-0.5 rounded-full bg-[#E5E3BC] text-[10px] font-semibold text-[#162A2B] shadow-xs">
            Matter
          </span>
        </OrbitingCircles>
      </div>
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
    badge: "Live Feed",
    description:
      "ตั้งค่า Scene เพื่อควบคุมม่าน แอร์ และความปลอดภัยทั้งหลังให้ทำงานประสานกันแบบเรียลไทม์",
    href: "/services/automation",
    className: "lg:col-span-2",
    background: (
      <div className="absolute right-5 top-1/2 -translate-y-1/2 hidden md:block w-[270px] opacity-90">
        <AnimatedList items={securityFeed} delay={2500} />
      </div>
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
