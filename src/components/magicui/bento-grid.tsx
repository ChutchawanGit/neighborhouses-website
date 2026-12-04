import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MagicCard } from "@/components/magicui/magic-card";

export function BentoGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  name: string;
  className?: string;
  background?: React.ReactNode;
  Icon: React.ElementType;
  description: string;
  href: string;
  cta?: string;
  badge?: string;
}

export function BentoCard({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta = "ดูรายละเอียด",
  badge,
}: BentoCardProps) {
  return (
    <Link href={href} className={cn("group block", className)}>
      <MagicCard
        gradientColor="rgba(94, 108, 91, 0.14)"
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#FAF8F2] p-7 border border-[#E0DCD1] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#162A2B]/35 hover:shadow-lg"
      >
        {background && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75 transition-opacity duration-300 group-hover:opacity-100">
            {background}
          </div>
        )}

        <div className="relative z-10 flex flex-col gap-3 transition-transform duration-300">
          <div className="flex items-center justify-between gap-2">
            <div className="w-11 h-11 rounded-2xl bg-[#162A2B] text-[#E5E3BC] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Icon className="w-5 h-5" />
            </div>
            {badge && (
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#F4F1E9] text-[#5E6C5B] border border-[#E0DCD1]">
                {badge}
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-[#2B2B26] mt-2">{name}</h3>
          <p className="text-sm text-[#5A5A52] leading-relaxed max-w-sm">
            {description}
          </p>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-[#E0DCD1] flex items-center justify-between text-xs font-semibold text-[#162A2B]">
          <span>{cta}</span>
          <ArrowRight className="w-4 h-4 text-[#5E6C5B] transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </MagicCard>
    </Link>
  );
}
