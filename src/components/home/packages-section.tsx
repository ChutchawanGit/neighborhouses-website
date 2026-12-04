"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";

const packages = [
  {
    name: "Estate Essential",
    subtitle: "ทาวน์โฮมและบ้านขนาดเริ่มต้น",
    price: "39,900",
    features: [
      "ควบคุมไฟ Smart Lighting 5 จุด",
      "กล้องวงจรปิด AI 4K 2 ตัว",
      "Digital Door Lock 1 ชุด",
      "ติดตั้งฟรี + รับประกัน 1 ปี",
    ],
    href: "/packages/basic",
    popular: false,
  },
  {
    name: "Manor Signature",
    subtitle: "บ้านเดี่ยวขนาดกลาง (ยอดนิยม)",
    price: "79,900",
    features: [
      "ควบคุมไฟ Smart Lighting 10 จุด",
      "กล้องวงจรปิด AI 4K 4 ตัว + Door Lock 2 ชุด",
      "ควบคุมแอร์อัจฉริยะ 2 เครื่อง + เซ็นเซอร์",
      "เดินท่อร้อยสาย + รับประกัน On-Site 2 ปี",
    ],
    href: "/packages/standard",
    popular: true,
  },
  {
    name: "Sovereign Bespoke",
    subtitle: "คฤหาสน์และบ้านขนาดใหญ่",
    price: "149,900",
    features: [
      "ระบบไฟ ม่าน และแอร์อัจฉริยะทั้งหลัง",
      "AI CCTV 4K 8 จุด + Door Lock ครบทุกทางเข้า",
      "ระบบเสียง Multi-Room Audio ฝังฝ้า",
      "Priority On-Site รับประกัน 3–5 ปี",
    ],
    href: "/packages/premium",
    popular: false,
  },
];

export function PackagesSection() {
  return (
    <section className="bg-[#162A2B] text-[#FDFCF7] py-20 md:py-28">
      <div className="container">
        <BlurFade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5E3BC] mb-3">
                TRANSPARENT PACKAGES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.3]">
                แพ็คเกจติดตั้งมาตรฐานสากล
                <span className="block mt-1.5 font-medium text-[#E5E3BC]">
                  รวมอุปกรณ์แท้ศูนย์ไทยและค่าแรงติดตั้ง
                </span>
              </h2>
            </div>
            <Link
              href="/packages/compare"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5E3BC] hover:underline shrink-0"
            >
              <span>เปรียบเทียบสเปคทั้งหมด</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, idx) => (
            <BlurFade key={pkg.name} delay={0.1 * (idx + 1)}>
              <div
                className={`relative h-full rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  pkg.popular
                    ? "bg-[#FAF8F2] text-[#2B2B26] shadow-2xl"
                    : "bg-[#1E3738]/80 text-[#FDFCF7] border border-white/10 hover:border-white/25"
                }`}
              >
                {pkg.popular && (
                  <BorderBeam
                    size={220}
                    duration={12}
                    borderWidth={2}
                    colorFrom="#5E6C5B"
                    colorTo="#E5E3BC"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="px-3 py-1 rounded-full bg-[#162A2B] text-[#E5E3BC] text-[10px] font-semibold uppercase tracking-wider">
                        แนะนำ
                      </span>
                    )}
                  </div>

                  <p
                    className={`text-xs mb-6 ${
                      pkg.popular ? "text-[#5A5A52]" : "text-[#FDFCF7]/70"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div
                    className={`pb-6 mb-6 border-b ${
                      pkg.popular ? "border-[#E0DCD1]" : "border-white/10"
                    }`}
                  >
                    <span className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums">
                      ฿{pkg.price}
                    </span>
                    <span
                      className={`text-xs ml-2 ${
                        pkg.popular ? "text-[#5A5A52]" : "text-[#FDFCF7]/70"
                      }`}
                    >
                      / ครบชุด
                    </span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.popular ? "text-[#5E6C5B]" : "text-[#E5E3BC]"
                          }`}
                        />
                        <span className={pkg.popular ? "text-[#2B2B26]" : "text-[#FDFCF7]/90"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  className={`w-full rounded-full py-5 h-auto text-xs font-semibold tracking-wide ${
                    pkg.popular
                      ? "bg-[#162A2B] text-[#FDFCF7] hover:bg-[#1E3738]"
                      : "bg-[#E5E3BC] text-[#162A2B] hover:bg-[#d8d6a8]"
                  }`}
                >
                  <Link href={pkg.href}>ดูรายละเอียด</Link>
                </Button>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PackagesSection;
