"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface FeedItem {
  title: string;
  detail: string;
  time: string;
}

export function AnimatedList({
  items,
  delay = 2400,
  className,
}: {
  items: FeedItem[];
  delay?: number;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, delay);
    return () => clearInterval(timer);
  }, [items.length, delay]);

  const ordered = [
    items[activeIndex % items.length],
    items[(activeIndex + 1) % items.length],
    items[(activeIndex + 2) % items.length],
  ];

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {ordered.map((item, idx) => (
        <div
          key={`${item.title}-${idx}`}
          className={cn(
            "flex items-center justify-between gap-3 rounded-2xl px-4 py-3 border transition-all duration-500",
            idx === 0
              ? "bg-[#162A2B] text-[#FDFCF7] border-[#162A2B] shadow-md scale-100"
              : "bg-[#F4F1E9]/90 text-[#2B2B26] border-[#E0DCD1] opacity-80 scale-[0.98]"
          )}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={cn(
                "w-2 h-2 rounded-full shrink-0",
                idx === 0 ? "bg-[#E5E3BC] animate-pulse" : "bg-[#5E6C5B]/60"
              )}
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold truncate">{item.title}</p>
              <p
                className={cn(
                  "text-[11px] truncate",
                  idx === 0 ? "text-[#FDFCF7]/75" : "text-[#5A5A52]"
                )}
              >
                {item.detail}
              </p>
            </div>
          </div>
          <span
            className={cn(
              "text-[10px] font-mono shrink-0",
              idx === 0 ? "text-[#E5E3BC]" : "text-[#5A5A52]"
            )}
          >
            {item.time}
          </span>
        </div>
      ))}
    </div>
  );
}
