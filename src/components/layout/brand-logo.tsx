import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  subtitle?: string;
  className?: string;
  size?: "sm" | "md";
}

export function BrandLogo({ subtitle, className, size = "sm" }: BrandLogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3 shrink-0 group", className)}>
      <div
        className={cn(
          "rounded-full bg-[#E5E3BC] text-[#162A2B] flex items-center justify-center font-bold tracking-tight transition-transform duration-200 group-hover:scale-105 shadow-xs",
          size === "md" ? "w-9 h-9 text-sm" : "w-8 h-8 text-xs"
        )}
      >
        NH
      </div>
      <div className="flex flex-col">
        <span
          className={cn(
            "font-semibold tracking-tight text-[#FDFCF7] leading-none",
            size === "md" ? "text-lg" : "text-base"
          )}
        >
          Neighbor Houses
        </span>
        {subtitle && (
          <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5E3BC]/80 mt-1">
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
}
