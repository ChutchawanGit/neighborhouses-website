"use client";

import React, { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";

interface AnimatedBeamProps {
  className?: string;
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  pathColor?: string;
  pathWidth?: number;
  pathOpacity?: number;
  beamColor?: string;
  active?: boolean;
  dashed?: boolean;
  disabled?: boolean;
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 2.6,
  delay = 0,
  pathColor = "#E5E3BC",
  pathWidth = 2,
  pathOpacity = 0.22,
  beamColor = "#E5E3BC",
  active = false,
  dashed = false,
  disabled = false,
}: AnimatedBeamProps) {
  const pathId = useId().replace(/:/g, "");
  const [pathD, setPathD] = useState("");
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const svgWidth = containerRect.width;
      const svgHeight = containerRect.height;
      setSvgDimensions({ width: svgWidth, height: svgHeight });

      const startX = rectA.left - containerRect.left + rectA.width / 2;
      const startY = rectA.top - containerRect.top + rectA.height / 2;
      const endX = rectB.left - containerRect.left + rectB.width / 2;
      const endY = rectB.top - containerRect.top + rectB.height / 2;

      const controlX = (startX + endX) / 2;
      const controlY = (startY + endY) / 2 - curvature;
      const d = reverse
        ? `M ${endX},${endY} Q ${controlX},${controlY} ${startX},${startY}`
        : `M ${startX},${startY} Q ${controlX},${controlY} ${endX},${endY}`;
      setPathD(d);
    };

    updatePath();
    const resizeObserver = new ResizeObserver(updatePath);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    window.addEventListener("resize", updatePath);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature, reverse]);

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute left-0 top-0 transform-gpu",
        className
      )}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      {/* Base connection path */}
      <path
        id={pathId}
        d={pathD}
        stroke={disabled ? "#ef4444" : pathColor}
        strokeWidth={active ? pathWidth + 0.75 : pathWidth}
        strokeOpacity={disabled ? 0.35 : active ? 0.65 : pathOpacity}
        strokeDasharray={dashed || disabled ? "5 5" : undefined}
        strokeLinecap="round"
        className="transition-all duration-300"
      />

      {/* Glowing data packet traveling along the path */}
      {pathD && !disabled && (
        <g>
          <circle
            r={active ? 7 : 5}
            fill={beamColor}
            fillOpacity={active ? 0.35 : 0.2}
          >
            <animateMotion
              dur={`${active ? Math.max(1.4, duration - 0.8) : duration}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            >
              <mpath href={`#${pathId}`} />
            </animateMotion>
          </circle>
          <circle
            r={active ? 3.5 : 2.5}
            fill={beamColor}
            fillOpacity={active ? 1 : 0.85}
          >
            <animateMotion
              dur={`${active ? Math.max(1.4, duration - 0.8) : duration}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            >
              <mpath href={`#${pathId}`} />
            </animateMotion>
          </circle>
        </g>
      )}
    </svg>
  );
}
