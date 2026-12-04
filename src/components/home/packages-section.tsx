"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

const packages = [
  {
    tier: "TIER 01",
    name: "The Estate Essential",
    subtitle: "สำหรับทาวน์โฮมและบ้านเดี่ยวขนาดเริ่มต้น",
    price: "39,900",
    description: "จุดเริ่มต้นที่เสถียรสำหรับฟังก์ชันหลักของบ้าน ทั้งแสงสว่าง ความปลอดภัย และการสั่งงานผ่านแอปเดียว",
    features: [
      "ระบบควบคุมไฟ Smart Lighting 5 จุด",
      "กล้องวงจรปิด AI ความละเอียด 4K 2 ตัว",
      "Smart Digital Door Lock สแกนลายนิ้วมือ 1 ชุด",
      "Smart Switch กระจกนิรภัยมาตรฐาน 3 จุด",
      "ควบคุมสั่งการผ่านแอปเดียวแบบ Local-First",
      "ติดตั้งโดยทีมช่างวิศวกร พร้อมรับประกัน 1 ปี",
    ],
    href: "/packages/basic",
    popular: false,
    cta: "ดูรายละเอียดแพ็คเกจ",
  },
  {
    tier: "TIER 02 · RECOMMENDED",
    name: "The Manor Signature",
    subtitle: "สำหรับบ้านเดี่ยวขนาดกลางและครอบครัวยุคใหม่",
    price: "79,900",
    description: "แพ็คเกจยอดนิยมที่ผสานความสะดวกสบายและความปลอดภัยรอบบ้าน พร้อมระบบอัตโนมัติตามช่วงเวลา",
    features: [
      "ระบบควบคุมไฟ Smart Lighting ทั่วบริเวณหลัก 10 จุด",
      "กล้องวงจรปิด AI CCTV 4K ตรวจจับคนและรถ 4 ตัว",
      "Smart Door Lock สแกนใบหน้า 3D และลายนิ้วมือ 2 ชุด",
      "Smart Switch ดีไซน์สถาปัตยกรรม 6 จุด",
      "Motion & Ambient Sensors 2 จุด",
      "โมดูลควบคุมเครื่องปรับอากาศอัจฉริยะ 2 เครื่อง",
      "รองรับ Apple HomeKit / Google Home",
      "เดินท่อร้อยสายประณีต รับประกัน On-Site 2 ปี",
    ],
    href: "/packages/standard",
    popular: true,
    cta: "เลือกแพ็คเกจยอดนิยม",
  },
  {
    tier: "TIER 03",
    name: "The Sovereign Bespoke",
    subtitle: "สำหรับคฤหาสน์และบ้านขนาดใหญ่ (Luxury Estate)",
    price: "149,900",
    description: "ออกแบบและวางระบบครบวงจรทั้งแสง สี เสียง ม่านไฟฟ้า อุณหภูมิ และความปลอดภัยระดับสูงสุด",
    features: [
      "ระบบควบคุมไฟอัจฉริยะทั้งหลัง (Custom Lighting)",
      "กล้องวงจรปิด AI CCTV 4K Color Night Vision 8 จุด",
      "Smart Digital Door Locks ครบทุกจุดเข้าออกหลัก",
      "Smart Wall Panels & Touch Switches ทั่วทั้งบ้าน",
      "Environmental & Presence Sensors ครอบคลุมทุกโซน",
      "ควบคุมแอร์และระบบเติมอากาศ ERV ทั้งหลัง",
      "ระบบเสียง Multi-Room Audio ฝังฝ้าเพดาน",
      "Priority On-Site Support รับประกันสูงสุด 3–5 ปี",
    ],
    href: "/packages/premium",
    popular: false,
    cta: "ดูรายละเอียดแพ็คเกจ",
  },
];

export function PackagesSection() {
  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-16 md:py-24 border-b border-[#E0DCD1]">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E6C5B] mb-3">
              TRANSPARENT PACKAGES
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#2B2B26] leading-[1.18]">
              แพ็คเกจติดตั้งมาตรฐานสากล
              <span className="block mt-1 font-serif italic font-normal text-[#5E6C5B]">
                ระบุขอบเขตและราคาชัดเจนตั้งแต่ต้น
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A5A52] max-w-md leading-relaxed">
            ราคารวมอุปกรณ์แท้ศูนย์ไทย ค่าแรงติดตั้งโดยทีมวิศวกร การตั้งค่า Local Hub และการรับประกันอย่างเป็นทางการ ไม่มีค่าใช้จ่ายแอบแฝง
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-200 ${
                pkg.popular
                  ? "bg-[#162A2B] text-[#FDFCF7] border border-[#162A2B] shadow-xl lg:-translate-y-1.5"
                  : "bg-[#FAF8F2] text-[#2B2B26] border border-[#E0DCD1] hover:border-[#162A2B]/30"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[10px] font-mono font-semibold tracking-[0.16em] uppercase ${
                      pkg.popular ? "text-[#E5E3BC]" : "text-[#5E6C5B]"
                    }`}
                  >
                    {pkg.tier}
                  </span>
                  {pkg.popular && (
                    <span className="px-3 py-0.5 rounded-full bg-[#E5E3BC] text-[#162A2B] text-[10px] font-semibold uppercase tracking-wider">
                      ยอดนิยม
                    </span>
                  )}
                </div>

                <h3
                  className={`text-xl font-semibold mb-1.5 ${
                    pkg.popular ? "text-[#FDFCF7]" : "text-[#2B2B26]"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p
                  className={`text-xs mb-6 ${
                    pkg.popular ? "text-[#FDFCF7]/70" : "text-[#5A5A52]"
                  }`}
                >
                  {pkg.subtitle}
                </p>

                <div
                  className={`pb-6 mb-6 border-b ${
                    pkg.popular ? "border-white/15" : "border-[#E0DCD1]"
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums">
                      ฿{pkg.price}
                    </span>
                    <span
                      className={`text-xs ${
                        pkg.popular ? "text-[#FDFCF7]/70" : "text-[#5A5A52]"
                      }`}
                    >
                      / ครบชุดพร้อมติดตั้ง
                    </span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed mt-3 ${
                      pkg.popular ? "text-[#FDFCF7]/80" : "text-[#5A5A52]"
                    }`}
                  >
                    {pkg.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.popular ? "text-[#E5E3BC]" : "text-[#5E6C5B]"
                        }`}
                      />
                      <span className={pkg.popular ? "text-[#FDFCF7]/90" : "text-[#2B2B26]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                className={`w-full rounded-full py-5 h-auto text-xs font-semibold tracking-wide transition-colors ${
                  pkg.popular
                    ? "bg-[#E5E3BC] text-[#162A2B] hover:bg-[#d8d6a8]"
                    : "bg-[#162A2B] text-[#FDFCF7] hover:bg-[#1E3738]"
                }`}
              >
                <Link href={pkg.href} className="inline-flex items-center justify-center gap-2">
                  <span>{pkg.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#5A5A52]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#5E6C5B]" />
            สามารถปรับเปลี่ยนรายการอุปกรณ์และออกแบบเฉพาะหลังได้ (Custom Design)
          </span>
          <Link href="/packages/custom-design" className="font-semibold text-[#162A2B] hover:underline">
            ขอใบเสนอราคาเฉพาะแบบบ้าน →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PackagesSection;
