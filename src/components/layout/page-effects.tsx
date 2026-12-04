"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { DotPattern } from "@/components/magicui/dot-pattern";

export function PageEffects({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Track cursor coordinates globally for Magic UI spotlight on .oasel-glass cards across all pages
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        ".oasel-glass, .oasel-glass-card"
      ) as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <div className="relative flex-1 overflow-x-clip">
      <DotPattern
        width={26}
        height={26}
        cr={1}
        className="opacity-35 [mask-image:radial-gradient(900px_circle_at_50%_15%,white,transparent)]"
      />
      <div
        key={pathname}
        className="relative z-10 animate-page-enter"
      >
        {children}
      </div>
    </div>
  );
}
