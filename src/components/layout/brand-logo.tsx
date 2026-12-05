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
      <svg
        viewBox="0 0 76 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "shrink-0 transition-transform duration-200 group-hover:scale-105",
          size === "md" ? "w-11 h-8" : "w-9 h-7"
        )}
        aria-hidden="true"
      >
        {/* Left Roof (over N) */}
        <path
          d="M6 23L22 8L35 19"
          stroke="#D6BE8A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Architectural N */}
        <path
          d="M11 22V48H16V30L31 48H35V22H30V39L15 22H11Z"
          stroke="#D6BE8A"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Right Roof (over H, overlapping slightly) */}
        <path
          d="M32 23L49 8L67 23"
          stroke="#D6BE8A"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Architectural H */}
        <path
          d="M39 22V48H44V37H58V48H63V22H58V32H44V22H39Z"
          stroke="#D6BE8A"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col">
        <span
          className={cn(
            "font-semibold tracking-[0.12em] uppercase text-[#D6BE8A] leading-none",
            size === "md" ? "text-base" : "text-sm"
          )}
        >
          NEIGHBOR HOUSES
        </span>
        {subtitle && (
          <span className="text-[10px] tracking-[0.18em] uppercase text-[#E5E3BC]/75 mt-1">
            {subtitle}
          </span>
        )}
      </div>
    </Link>
  );
}
