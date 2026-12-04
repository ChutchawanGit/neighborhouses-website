"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import { ScrollProgress } from "@/components/magicui/scroll-progress";

const navLinks = [
  { name: "บริการ", href: "/services" },
  { name: "แพ็คเกจ", href: "/packages" },
  { name: "ผลงาน", href: "/projects" },
  { name: "คำนวณราคา", href: "/calculator" },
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
    <header className="sticky top-0 z-50 w-full bg-[#162A2B]/95 backdrop-blur-md text-[#FDFCF7] border-b border-white/10">
      <ScrollProgress />
      <div className="container h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-8 h-8 rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-bold text-xs tracking-tight transition-transform group-hover:scale-105">
            NH
          </div>
          <span className="font-semibold text-base tracking-tight text-[#FDFCF7]">
            Neighbor Houses
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isActive(link.href)
                  ? "text-[#E5E3BC]"
                  : "text-[#FDFCF7]/75 hover:text-[#FDFCF7]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex rounded-full bg-[#E5E3BC] text-[#162A2B] hover:bg-[#d8d6a8] px-5 py-2.5 h-auto text-xs font-semibold tracking-wide transition-colors"
          >
            <Link href="/contact">นัดปรึกษาฟรี</Link>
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
              className="w-[290px] bg-[#162A2B] text-[#FDFCF7] border-l border-white/10 p-6"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-2.5 pb-6 border-b border-white/10 mb-6">
                    <div className="w-8 h-8 rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-bold text-xs">
                      NH
                    </div>
                    <span className="font-semibold text-base text-[#FDFCF7]">
                      Neighbor Houses
                    </span>
                  </div>

                  <nav className="flex flex-col gap-1.5">
                    <Link
                      href="/"
                      onClick={() => setIsOpen(false)}
                      className={`px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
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
                        className={`px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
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
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-white/20 text-xs font-medium text-[#FDFCF7]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E5E3BC]" />
                    <span>02-123-4567</span>
                  </a>
                  <Button
                    asChild
                    className="w-full rounded-full bg-[#E5E3BC] text-[#162A2B] hover:bg-[#d8d6a8] py-3 h-auto font-semibold text-xs"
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
  );
}
