"use client";

import React, { useState } from "react";
import {
  Blinds,
  Box,
  Cloud,
  CloudOff,
  Lightbulb,
  Lock,
  Map,
  Minus,
  Plus,
  Power,
  ShieldCheck,
  Sparkles,
  Wifi,
  WifiOff,
  Wind,
} from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";

export function PlaygroundSection() {
  const [mainLight, setMainLight] = useState(true);
  const [coveLight, setCoveLight] = useState(true);
  const [curtainClosed, setCurtainClosed] = useState(false);
  const [securityArmed, setSecurityArmed] = useState(true);
  const [targetTemp, setTargetTemp] = useState(24);
  const [isOffline, setIsOffline] = useState(false);
  const [cameraMode, setCameraMode] = useState<"3d" | "plan">("3d");
  const [lastAction, setLastAction] = useState("Local Core พร้อมจำลองการสั่งงานจริง");

  const triggerAction = (msg: string) => {
    setLastAction(
      `${msg} · ${isOffline ? "ทำงานผ่าน Local Hub (6ms)" : "Local Sync (6ms)"}`
    );
  };

  // Simulated realistic wattage calculation
  const watts =
    (mainLight ? 68 : 0) +
    (coveLight ? 36 : 0) +
    (securityArmed ? 24 : 8) +
    Math.max(310, (28 - targetTemp) * 140);

  const acFlowOpacity = targetTemp <= 25 ? 0.85 : 0.45;
  const acColor =
    targetTemp <= 22 ? "#7dd3fc" : targetTemp <= 25 ? "#bae6fd" : "#E5E3BC";

  return (
    <section className="bg-[#F4F1E9] text-[#2B2B26] py-20 md:py-28 border-b border-[#E0DCD1] overflow-x-clip">
      <div className="container">
        <BlurFade>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
            <div className="max-w-2xl">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E6C5B] mb-3">
                03 // LIVE 3D ARCHITECTURAL SIMULATOR
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2B2B26] leading-[1.28] text-balance">
                ทดลองสั่งงานบ้านจำลอง 3 มิติแบบเรียลไทม์
                <span className="block mt-1.5 font-medium text-[#5E6C5B]">
                  กดสวิตช์ที่แผงควบคุมเพื่อดูผลลัพธ์บนแพลนบ้าน 3D ทันที
                </span>
              </h2>
            </div>

            {/* Camera Viewpoint Switch: 3D Isometric vs Top-Down Blueprint */}
            <div className="inline-flex items-center p-1 rounded-full bg-[#FAF8F2] border border-[#E0DCD1] self-start md:self-auto shrink-0 shadow-xs">
              <button
                type="button"
                onClick={() => setCameraMode("3d")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  cameraMode === "3d"
                    ? "bg-[#162A2B] text-[#E5E3BC] shadow-sm"
                    : "text-[#5A5A52] hover:text-[#162A2B]"
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>มุมมอง 3D</span>
              </button>
              <button
                type="button"
                onClick={() => setCameraMode("plan")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  cameraMode === "plan"
                    ? "bg-[#162A2B] text-[#E5E3BC] shadow-sm"
                    : "text-[#5A5A52] hover:text-[#162A2B]"
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                <span>แปลน 2D</span>
              </button>
            </div>
          </div>
        </BlurFade>

        {/* Main 12-Column Interactive 3D House + Live Wall Control Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 7 COLS: 3D Architectural Villa Floorplan Model */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl bg-[#0D1A1B] text-[#FDFCF7] border border-[#162A2B] p-5 sm:p-7 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              {/* Subtle Blueprint Grid Background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #E5E3BC 1px, transparent 1px), linear-gradient(to bottom, #E5E3BC 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Top Telemetry Bar on 3D Stage */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D6BE8A] animate-pulse" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#E5E3BC]">
                    VILLA MODEL · {cameraMode === "3d" ? "ISOMETRIC 3D" : "FLOORPLAN 2D"}
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 text-[11px] font-mono">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${
                      isOffline
                        ? "bg-red-950/70 border-red-400/40 text-red-200"
                        : "bg-white/5 border-white/15 text-[#E5E3BC]"
                    }`}
                  >
                    {isOffline ? (
                      <>
                        <CloudOff className="w-3 h-3 text-red-400" />
                        <span>OFFLINE · LOCAL ACTIVE</span>
                      </>
                    ) : (
                      <>
                        <Cloud className="w-3 h-3 text-[#D6BE8A]" />
                        <span>CLOUD + LOCAL READY</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* 3D Isometric / Top-Down House Viewport */}
              <div
                className="relative z-10 flex items-center justify-center py-8 sm:py-10 min-h-[320px] sm:min-h-[390px]"
                style={{ perspective: "1200px" }}
              >
                <div
                  className="relative w-full max-w-[460px] transition-transform duration-700 ease-out"
                  style={{
                    transform:
                      cameraMode === "3d"
                        ? "rotateX(52deg) rotateZ(-32deg) scale(0.95)"
                        : "rotateX(0deg) rotateZ(0deg) scale(1)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* 3D Architectural Villa Floorplan SVG with Dynamic Lighting, Curtains, AC & CCTV */}
                  <svg
                    viewBox="0 0 460 320"
                    className="w-full h-auto drop-shadow-[0_28px_36px_rgba(0,0,0,0.65)]"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      {/* Golden Downlight Pool Gradient */}
                      <radialGradient id="mainLampGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.85" />
                        <stop offset="45%" stopColor="#D6BE8A" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#D6BE8A" stopOpacity="0" />
                      </radialGradient>
                      {/* Warm Cove Strip Glow */}
                      <linearGradient id="coveGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFD27D" stopOpacity="0.9" />
                        <stop offset="50%" stopColor="#FFE8A3" stopOpacity="1" />
                        <stop offset="100%" stopColor="#FFD27D" stopOpacity="0.9" />
                      </linearGradient>
                      {/* Security Radar Cone */}
                      <radialGradient id="cctvCone" cx="15%" cy="15%" r="85%">
                        <stop offset="0%" stopColor="#D6BE8A" stopOpacity="0.48" />
                        <stop offset="100%" stopColor="#D6BE8A" stopOpacity="0" />
                      </radialGradient>
                      {/* AC Airflow Mist */}
                      <linearGradient id="acFlow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={acColor} stopOpacity="0.65" />
                        <stop offset="100%" stopColor={acColor} stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Extruded 3D Foundation Slab Shadow */}
                    <rect
                      x="24"
                      y="32"
                      width="412"
                      height="262"
                      rx="14"
                      fill="#071011"
                      stroke="#1E3738"
                      strokeWidth="2"
                    />

                    {/* Main Architectural Floor Slab */}
                    <rect
                      x="18"
                      y="20"
                      width="412"
                      height="262"
                      rx="14"
                      fill={mainLight || coveLight ? "#1B3133" : "#101E1F"}
                      stroke="#D6BE8A"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                      className="transition-colors duration-500"
                    />

                    {/* Exterior Timber Deck (Bottom Left) */}
                    <rect
                      x="18"
                      y="214"
                      width="222"
                      height="68"
                      rx="8"
                      fill="#23302B"
                      stroke="#3a4c47"
                      strokeWidth="1"
                    />
                    <text x="34" y="256" fill="#E5E3BC" fillOpacity="0.45" fontSize="9" fontFamily="monospace">
                      TERRACE DECK
                    </text>

                    {/* Interior Room Partition Walls */}
                    {/* Living Room (Top Left) */}
                    <rect
                      x="24"
                      y="26"
                      width="216"
                      height="184"
                      fill={mainLight ? "#243F41" : "#152627"}
                      className="transition-colors duration-500"
                    />
                    {/* Kitchen / Dining (Top Right) */}
                    <rect
                      x="244"
                      y="26"
                      width="180"
                      height="122"
                      fill={mainLight ? "#20383A" : "#132324"}
                      className="transition-colors duration-500"
                    />
                    {/* Master Suite (Bottom Right) */}
                    <rect
                      x="244"
                      y="152"
                      width="180"
                      height="124"
                      fill={coveLight ? "#1F3638" : "#122122"}
                      className="transition-colors duration-500"
                    />

                    {/* Furniture Details (Architectural Blueprint Style) */}
                    {/* L-Shape Sofa in Living Room */}
                    <path
                      d="M44 106 H134 V142 H80 V182 H44 Z"
                      fill="#162A2B"
                      stroke="#E5E3BC"
                      strokeOpacity="0.35"
                      strokeWidth="1.5"
                    />
                    {/* Coffee Table */}
                    <rect
                      x="98"
                      y="152"
                      width="48"
                      height="26"
                      rx="4"
                      fill="#122324"
                      stroke="#D6BE8A"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    {/* Kitchen Island */}
                    <rect
                      x="278"
                      y="64"
                      width="104"
                      height="36"
                      rx="6"
                      fill="#162A2B"
                      stroke="#E5E3BC"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                    />
                    {/* Master Bed */}
                    <rect
                      x="294"
                      y="174"
                      width="102"
                      height="76"
                      rx="6"
                      fill="#162A2B"
                      stroke="#E5E3BC"
                      strokeOpacity="0.35"
                      strokeWidth="1.5"
                    />
                    <rect x="304" y="182" width="36" height="20" rx="3" fill="#2A4446" />
                    <rect x="350" y="182" width="36" height="20" rx="3" fill="#2A4446" />

                    {/* Room Labels */}
                    <text x="42" y="50" fill="#E5E3BC" fillOpacity="0.7" fontSize="10" fontFamily="monospace" fontWeight="700">
                      LIVING ROOM
                    </text>
                    <text x="260" y="50" fill="#E5E3BC" fillOpacity="0.7" fontSize="10" fontFamily="monospace" fontWeight="700">
                      KITCHEN ISLAND
                    </text>
                    <text x="260" y="168" fill="#E5E3BC" fillOpacity="0.7" fontSize="10" fontFamily="monospace" fontWeight="700">
                      MASTER SUITE
                    </text>

                    {/* 1. DYNAMIC MAIN DOWNLIGHTS (React to mainLight) */}
                    <g style={{ opacity: mainLight ? 1 : 0 }} className="transition-opacity duration-500">
                      <circle cx="115" cy="118" r="78" fill="url(#mainLampGlow)" />
                      <circle cx="330" cy="82" r="64" fill="url(#mainLampGlow)" />
                      {/* Crisp Physical Recessed Lamp Bulbs */}
                      <circle cx="95" cy="96" r="5" fill="#FFF7D6" />
                      <circle cx="155" cy="96" r="5" fill="#FFF7D6" />
                      <circle cx="305" cy="82" r="4.5" fill="#FFF7D6" />
                      <circle cx="330" cy="82" r="4.5" fill="#FFF7D6" />
                      <circle cx="355" cy="82" r="4.5" fill="#FFF7D6" />
                    </g>

                    {/* 2. DYNAMIC PERIMETER COVE LED STRIPS (React to coveLight) */}
                    <g style={{ opacity: coveLight ? 1 : 0 }} className="transition-opacity duration-500">
                      <line
                        x1="28"
                        y1="30"
                        x2="236"
                        y2="30"
                        stroke="url(#coveGlow)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="28"
                        y1="30"
                        x2="28"
                        y2="206"
                        stroke="url(#coveGlow)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="248"
                        y1="272"
                        x2="420"
                        y2="272"
                        stroke="url(#coveGlow)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <circle cx="345" cy="212" r="56" fill="url(#mainLampGlow)" opacity="0.55" />
                    </g>

                    {/* 3. DYNAMIC MOTORIZED CURTAIN ON GLASS WALL (React to curtainClosed) */}
                    <line
                      x1="26"
                      y1="210"
                      x2="236"
                      y2="210"
                      stroke="#7dd3fc"
                      strokeOpacity="0.45"
                      strokeWidth="3"
                    />
                    <rect
                      x="26"
                      y="205"
                      width={curtainClosed ? 210 : 28}
                      height="10"
                      rx="3"
                      fill="#D6BE8A"
                      className="transition-all duration-700 ease-out"
                    />

                    {/* 4. DYNAMIC AC AIRFLOW STREAM (React to targetTemp) */}
                    <g style={{ opacity: acFlowOpacity }} className="transition-opacity duration-500">
                      <rect x="145" y="28" width="66" height="7" rx="3" fill={acColor} fillOpacity="0.85" />
                      <path
                        d="M155 38 Q162 66 150 92 M178 38 Q184 68 174 98 M200 38 Q206 66 196 92"
                        stroke="url(#acFlow)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray="6 6"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="24"
                          to="0"
                          dur={targetTemp <= 22 ? "1.1s" : "2.1s"}
                          repeatCount="indefinite"
                        />
                      </path>
                    </g>

                    {/* 5. DYNAMIC AI CCTV 4K RADAR CONE & FRONT DOOR LOCK (React to securityArmed) */}
                    <g style={{ opacity: securityArmed ? 1 : 0.15 }} className="transition-opacity duration-500">
                      {/* Sweeping CCTV FOV Cone at Terrace */}
                      <path d="M24 218 L115 245 L72 280 Z" fill="url(#cctvCone)" />
                      <circle cx="24" cy="218" r="5" fill="#D6BE8A" />
                      {/* Door Lock Status Badge */}
                      <rect x="218" y="236" width="58" height="22" rx="11" fill="#162A2B" stroke="#D6BE8A" strokeWidth="1.5" />
                      <text x="247" y="250" textAnchor="middle" fill="#D6BE8A" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                        {securityArmed ? "LOCKED" : "OPEN"}
                      </text>
                    </g>

                    {/* 6. LOCAL HUB CORE BADGE (Center Wall) */}
                    <circle cx="242" cy="148" r="14" fill="#D6BE8A" stroke="#0D1A1B" strokeWidth="3" />
                    <text x="242" y="151" textAnchor="middle" fill="#162A2B" fontSize="8" fontFamily="monospace" fontWeight="800">
                      HUB
                    </text>
                  </svg>
                </div>
              </div>

              {/* Live Action Telemetry Footer */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#E5E3BC] font-medium">{lastAction}</span>
                <span className="font-mono text-[11px] text-[#FDFCF7]/65 tabular-nums">
                  {targetTemp}°C · {watts}W
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS: Tactile Wall Switch Panel Synced 1:1 with the 3D House */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-[#122324] text-[#FDFCF7] border border-[#162A2B] p-6 sm:p-7 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D6BE8A]">
                      ARCHITECTURAL WALL CONTROLLER
                    </p>
                    <h3 className="text-lg font-bold mt-0.5">แผงสวิตช์ควบคุมบ้าน 3D</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 font-mono text-[11px] text-[#E5E3BC] tabular-nums">
                    {watts}W
                  </span>
                </div>

                {/* 4 Tactile Hardware Switches */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <button
                    type="button"
                    onClick={() => {
                      setMainLight((v) => {
                        triggerAction(!v ? "เปิดไฟหลักทั้งห้อง" : "ปิดไฟหลัก");
                        return !v;
                      });
                    }}
                    className={`flex flex-col justify-between gap-4 p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                      mainLight
                        ? "bg-[#D6BE8A] text-[#162A2B] border-[#D6BE8A] shadow-md"
                        : "bg-[#162A2B] text-[#FDFCF7]/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Lightbulb className="w-5 h-5" />
                      <Power className="w-4 h-4 opacity-80" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold">ไฟหลัก (Downlight)</span>
                      <span className="block text-[10px] font-mono opacity-75 mt-0.5">
                        {mainLight ? "ON · 2700K" : "OFF"}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCoveLight((v) => {
                        triggerAction(!v ? "เปิดไฟหลืบฝ้า LED" : "ปิดไฟหลืบฝ้า");
                        return !v;
                      });
                    }}
                    className={`flex flex-col justify-between gap-4 p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                      coveLight
                        ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC] shadow-md"
                        : "bg-[#162A2B] text-[#FDFCF7]/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Sparkles className="w-5 h-5" />
                      <Power className="w-4 h-4 opacity-80" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold">ไฟหลืบฝ้า (Cove)</span>
                      <span className="block text-[10px] font-mono opacity-75 mt-0.5">
                        {coveLight ? "ON · WARM" : "OFF"}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCurtainClosed((v) => {
                        triggerAction(!v ? "ปิดม่านไฟฟ้าผนังกระจก" : "เปิดม่านไฟฟ้ารับแสง");
                        return !v;
                      });
                    }}
                    className={`flex flex-col justify-between gap-4 p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                      curtainClosed
                        ? "bg-[#E5E3BC] text-[#162A2B] border-[#E5E3BC] shadow-md"
                        : "bg-[#162A2B] text-[#FDFCF7]/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Blinds className="w-5 h-5" />
                      <span className="text-[10px] font-mono font-bold">
                        {curtainClosed ? "CLOSED" : "OPEN"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold">ม่านไฟฟ้า</span>
                      <span className="block text-[10px] font-mono opacity-75 mt-0.5">
                        {curtainClosed ? "ปิดสนิท 100%" : "เปิดรับแสง"}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSecurityArmed((v) => {
                        triggerAction(!v ? "เปิดระบบ AI CCTV & ล็อคประตู" : "ปลดล็อคระบบความปลอดภัย");
                        return !v;
                      });
                    }}
                    className={`flex flex-col justify-between gap-4 p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] ${
                      securityArmed
                        ? "bg-[#D6BE8A] text-[#162A2B] border-[#D6BE8A] shadow-md"
                        : "bg-[#162A2B] text-[#FDFCF7]/80 border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      {securityArmed ? (
                        <Lock className="w-5 h-5" />
                      ) : (
                        <ShieldCheck className="w-5 h-5" />
                      )}
                      <span className="text-[10px] font-mono font-bold">
                        {securityArmed ? "ARMED" : "IDLE"}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold">AI CCTV &amp; Lock</span>
                      <span className="block text-[10px] font-mono opacity-75 mt-0.5">
                        {securityArmed ? "ล็อค + สแกน 24 ชม." : "โหมดพัก"}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Climate Stepper */}
                <div className="rounded-2xl bg-[#0D1A1B] border border-white/10 p-4 mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Wind className="w-4 h-4 text-[#D6BE8A]" />
                    <div>
                      <p className="text-xs font-semibold">แอร์ &amp; ERV ภายในห้อง</p>
                      <p className="text-[10px] text-[#FDFCF7]/55">ดูลมเย็นเปลี่ยนสีบนแปลน 3D</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const next = Math.max(20, targetTemp - 1);
                        setTargetTemp(next);
                        triggerAction(`ปรับแอร์เป็น ${next}°C`);
                      }}
                      aria-label="ลดอุณหภูมิ"
                      className="w-8 h-8 rounded-full bg-[#162A2B] hover:bg-[#D6BE8A] hover:text-[#162A2B] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-sm font-bold text-[#D6BE8A] w-10 text-center tabular-nums">
                      {targetTemp}°C
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const next = Math.min(28, targetTemp + 1);
                        setTargetTemp(next);
                        triggerAction(`ปรับแอร์เป็น ${next}°C`);
                      }}
                      aria-label="เพิ่มอุณหภูมิ"
                      className="w-8 h-8 rounded-full bg-[#162A2B] hover:bg-[#D6BE8A] hover:text-[#162A2B] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Offline Failover Toggle Test */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <p className="font-semibold text-[#FDFCF7]">ทดสอบตัดเน็ตบ้าน (Offline)</p>
                    <p className="text-[11px] text-[#FDFCF7]/60">
                      ลองตัดเน็ตแล้วกดสวิตช์ด้านบนดูครับ
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOffline((v) => {
                        setLastAction(
                          !v
                            ? "ตัดเน็ตแล้ว — Local Hub ยังสั่งงาน 3D ได้ 100%"
                            : "เชื่อมต่ออินเทอร์เน็ตปกติ"
                        );
                        return !v;
                      });
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                      isOffline
                        ? "bg-amber-400 text-[#162A2B]"
                        : "bg-[#162A2B] text-[#E5E3BC] border border-white/15 hover:border-[#D6BE8A]"
                    }`}
                  >
                    {isOffline ? (
                      <>
                        <WifiOff className="w-3.5 h-3.5" />
                        <span>เน็ตล่มอยู่</span>
                      </>
                    ) : (
                      <>
                        <Wifi className="w-3.5 h-3.5" />
                        <span>จำลองเน็ตล่ม</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlaygroundSection;
