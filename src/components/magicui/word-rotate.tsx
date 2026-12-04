"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface WordRotateProps {
  words: string[];
  duration?: number;
  className?: string;
}

export function WordRotate({
  words,
  duration = 2800,
  className,
}: WordRotateProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase("out");
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setPhase("in");
      }, 260);
    }, duration);

    return () => clearInterval(interval);
  }, [words.length, duration]);

  return (
    <span className="inline-block py-0.5 align-bottom">
      <span
        className={cn(
          "inline-block leading-[1.35] transition-all duration-300 ease-out",
          phase === "in"
            ? "translate-y-0 opacity-100 blur-0"
            : "-translate-y-2 opacity-0 blur-[3px]",
          className
        )}
      >
        {words[index]}
      </span>
    </span>
  );
}
