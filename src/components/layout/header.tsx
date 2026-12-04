"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ArrowRight, Menu, Phone, ShieldCheck } from "lucide-react";

const navLinks = [
  { name: "ระบบและบริการ", href: "/services" },
  { name: "แพ็คเกจ", href: "/packages" },
  { name: "ผลงานจริง", href: "/projects" },
  { name: "คำนวณราคา", href: "/calculator" },
  { name: "คำถามพบบ่อย", href: "/faq" },
  { name: "เกี่ยวกับเรา", href: "/about" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Top Announcement Trust Bar (Sensea-inspired #E5E3BC) */}
      <div className="bg-[#E5E3BC] text-[#162A2B] border-b border-[#162A2B]/10">
        <div className="container py-2 flex items-center justify-center text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide hover:underline"
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>
              ฟรีสำรวจหน้างานและวางผังระบบวิศวกรรมในเขตกรุงเทพฯ และปริมณฑล · รับประกันอุปกรณ์และงานติดตั้งสูงสุด 5 ปี
            </span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          </Link>
        </div>
      </div>

      {/* Main Evergreen Sticky Navigation */}
      <header className="bg-[#162A2B] text-[#FDFCF7] border-b border-white/10">
        <div className="container h-16 md:h-[72px] flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-9 h-9 rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-serif font-bold text-sm tracking-tight transition-transform group-hover:scale-105">
              nh
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-tight text-[#FDFCF7] leading-none">
                neighbor houses
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5E3BC]/80 mt-1">
                Architectural Smart Living
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive(link.href)
                    ? "text-[#E5E3BC]"
                    : "text-[#FDFCF7]/80 hover:text-[#FDFCF7]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:021234567"
              className="hidden xl:inline-flex items-center gap-2 text-xs font-medium text-[#FDFCF7]/80 hover:text-[#E5E3BC] transition-colors px-2 py-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5E3BC]" />
              <span>02-123-4567</span>
            </a>

            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex rounded-full bg-[#E5E3BC] text-[#162A2B] hover:bg-[#d8d6a8] px-5 py-2.5 h-auto text-xs font-semibold tracking-wide transition-colors"
            >
              <Link href="/contact">นัดสำรวจหน้างาน</Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-[#FDFCF7] hover:bg-white/10 rounded-full"
                  aria-label="เปิดเมนู"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] bg-[#162A2B] text-[#FDFCF7] border-l border-white/10 p-6"
              >
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 pb-6 border-b border-white/10 mb-6">
                      <div className="w-8 h-8 rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-serif font-bold text-xs">
                        nh
                      </div>
                      <span className="font-serif text-base text-[#FDFCF7]">
                        neighbor houses
                      </span>
                    </div>

                    <nav className="flex flex-col gap-2">
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          isActive("/")
                            ? "bg-white/10 text-[#E5E3BC]"
                            : "text-[#FDFCF7]/85 hover:bg-white/5"
                        }`}
                      >
                        หน้าแรก
                      </Link>
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                            isActive(link.href)
                              ? "bg-white/10 text-[#E5E3BC]"
                              : "text-[#FDFCF7]/85 hover:bg-white/5"
                          }`}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </nav>
                  </div>

                  <div className="pt-6 border-t border-white/10 space-y-3">
                    <a
                      href="tel:021234567"
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-white/20 text-xs font-medium text-[#FDFCF7]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#E5E3BC]" />
                      <span>02-123-4567</span>
                    </a>
                    <Button
                      asChild
                      className="w-full rounded-full bg-[#E5E3BC] text-[#162A2B] hover:bg-[#d8d6a8] font-semibold text-xs"
                    >
                      <Link href="/contact" onClick={() => setIsOpen(false)}>
                        นัดสำรวจหน้างานฟรี
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
