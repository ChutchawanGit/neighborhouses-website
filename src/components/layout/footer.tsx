import Link from "next/link";
import { ShieldCheck, Phone, Mail, MapPin } from "lucide-react";

const companyLinks = [
  { name: "หน้าแรก", href: "/" },
  { name: "แพ็คเกจติดตั้ง", href: "/packages" },
  { name: "บริการทั้งหมด", href: "/services" },
  { name: "ผลงานติดตั้งจริง", href: "/projects" },
  { name: "คำนวณราคา", href: "/calculator" },
  { name: "เกี่ยวกับเรา", href: "/about" },
];

const serviceLinks = [
  { name: "ระบบแสงสว่าง", href: "/services/lighting" },
  { name: "กล้องวงจรปิด 4K", href: "/services/cctv" },
  { name: "ระบบความปลอดภัย", href: "/services/security" },
  { name: "บ้านอัตโนมัติ", href: "/services/automation" },
  { name: "ระบบเสียง Multi-Room", href: "/services/audio" },
  { name: "แอร์และพลังงาน", href: "/services/appliances" },
];

const resourceLinks = [
  { name: "คำถามพบบ่อย (FAQ)", href: "/faq" },
  { name: "คลังความรู้", href: "/knowledge-base" },
  { name: "บทความ", href: "/blog" },
  { name: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
  { name: "ข้อกำหนดและการรับประกัน", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="bg-[#162A2B] text-[#FDFCF7] border-t border-white/10">
      <div className="container py-12 md:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10 pb-10 md:pb-14 border-b border-white/10">
          {/* Brand & Credentials Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-bold text-sm">
                NH
              </div>
              <div>
                <span className="text-lg font-semibold tracking-tight text-[#FDFCF7] block leading-none">
                  Neighbor Houses
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5E3BC]/80 mt-1 block">
                  Architectural Smart Living
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#FDFCF7]/75 leading-relaxed max-w-sm mb-5">
              ผู้เชี่ยวชาญด้านการออกแบบและติดตั้งระบบบ้านอัจฉริยะมาตรฐานวิศวกรรม (KNX · Matter · HomeKit) เสถียรระดับ Local-First
            </p>

            <div className="flex flex-col gap-2 text-xs text-[#FDFCF7]/80">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <a href="tel:021234567" className="inline-flex items-center gap-2 hover:text-[#E5E3BC]">
                  <Phone className="w-3.5 h-3.5 text-[#E5E3BC] shrink-0" />
                  <span>02-123-4567</span>
                </a>
                <a href="mailto:contact@neighborhouses.com" className="inline-flex items-center gap-2 hover:text-[#E5E3BC]">
                  <Mail className="w-3.5 h-3.5 text-[#E5E3BC] shrink-0" />
                  <span>contact@neighborhouses.com</span>
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E5E3BC] shrink-0 mt-0.5" />
                <span>123 ถนนสุขุมวิท แขวงคลองตัน เขตคลองเตย กรุงเทพฯ 10110</span>
              </div>
            </div>
          </div>

          {/* Site Navigation (Left col on mobile) */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5E3BC] mb-3.5">
              สำรวจเว็บไซต์
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FDFCF7]/75 hover:text-[#E5E3BC] transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Services (Right col on mobile, equal height) */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5E3BC] mb-3.5">
              ระบบวิศวกรรม
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FDFCF7]/75 hover:text-[#E5E3BC] transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal (Spans 2 cols on mobile in a balanced 2-col subgrid!) */}
          <div className="col-span-2 lg:col-span-1 pt-2 lg:pt-0 border-t border-white/10 lg:border-t-0">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5E3BC] mb-3.5">
              ข้อมูลและกฎหมาย
            </h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FDFCF7]/75 hover:text-[#E5E3BC] transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Standards & Copyright Bar */}
        <div className="pt-6 md:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-[#FDFCF7]/60">
          <div className="flex items-start sm:items-center gap-2 text-[#FDFCF7]/75">
            <ShieldCheck className="w-4 h-4 text-[#E5E3BC] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              KNX Partner · Matter Certified · มาตรฐานการเดินสายไฟ วสท.
            </span>
          </div>
          <p>
            © {new Date().getFullYear()} Neighbor Houses Engineering. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
