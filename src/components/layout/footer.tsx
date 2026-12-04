import Link from "next/link";
import { ShieldCheck, Phone, Mail, MapPin } from "lucide-react";

const companyLinks = [
  { name: "หน้าแรก", href: "/" },
  { name: "แพ็คเกจติดตั้ง", href: "/packages" },
  { name: "บริการทั้งหมด", href: "/services" },
  { name: "ผลงานติดตั้งจริง", href: "/projects" },
  { name: "คำนวณราคาหน้างาน", href: "/calculator" },
  { name: "เกี่ยวกับเรา", href: "/about" },
];

const serviceLinks = [
  { name: "ระบบแสงสว่าง (Smart Lighting)", href: "/services/lighting" },
  { name: "กล้องวงจรปิด AI CCTV 4K", href: "/services/cctv" },
  { name: "ระบบความปลอดภัย (Security)", href: "/services/security" },
  { name: "ระบบบ้านอัตโนมัติ (Automation)", href: "/services/automation" },
  { name: "ระบบเสียง Multi-Room Audio", href: "/services/audio" },
  { name: "ควบคุมแอร์และพลังงาน", href: "/services/appliances" },
];

const resourceLinks = [
  { name: "คำถามพบบ่อย (FAQ)", href: "/faq" },
  { name: "คลังความรู้ทางเทคนิค", href: "/knowledge-base" },
  { name: "บทความและแนวทางการออกแบบ", href: "/blog" },
  { name: "นโยบายความเป็นส่วนตัว", href: "/privacy" },
  { name: "ข้อกำหนดและการรับประกัน", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="bg-[#162A2B] text-[#FDFCF7] border-t border-white/10">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10 pb-12 border-b border-white/10">
          {/* Brand & Credentials Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-serif font-bold text-sm">
                nh
              </div>
              <div>
                <span className="font-serif text-xl tracking-tight text-[#FDFCF7] block leading-none">
                  neighbor houses
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5E3BC]/80 mt-1 block">
                  Architectural Smart Living
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#FDFCF7]/75 font-normal leading-relaxed max-w-sm mb-6">
              ผู้เชี่ยวชาญด้านการออกแบบและติดตั้งระบบบ้านอัจฉริยะมาตรฐานวิศวกรรมสถาปัตยกรรม (KNX · Matter · Apple HomeKit) เน้นความเสถียรระดับ Local-First และการดูแลระยะยาว
            </p>

            <div className="space-y-2.5 text-xs text-[#FDFCF7]/80">
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#E5E3BC] shrink-0" />
                <span>02-123-4567 · สายด่วนวิศวกร 089-123-4567</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#E5E3BC] shrink-0" />
                <span>contact@neighborhouses.com</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#E5E3BC] shrink-0 mt-0.5" />
                <span>123 ถนนสุขุมวิท แขวงคลองตัน เขตคลองเตย กรุงเทพฯ 10110</span>
              </div>
            </div>
          </div>

          {/* Site Navigation */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5E3BC] mb-4">
              สำรวจเว็บไซต์
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FDFCF7]/75 hover:text-[#E5E3BC] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Services */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5E3BC] mb-4">
              ระบบวิศวกรรม
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FDFCF7]/75 hover:text-[#E5E3BC] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Legal */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E5E3BC] mb-4">
              ข้อมูลและกฎหมาย
            </h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-[#FDFCF7]/75 hover:text-[#E5E3BC] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Standards & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#FDFCF7]/60">
          <div className="flex items-center gap-2 text-[#FDFCF7]/75">
            <ShieldCheck className="w-4 h-4 text-[#E5E3BC] shrink-0" />
            <span>
              KNX Partner · Matter Certified · มาตรฐานการเดินสายไฟ วสท. · รับประกันศูนย์ไทย 100%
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
