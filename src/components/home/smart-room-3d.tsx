"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export interface SmartRoom3DProps {
  brightness: number; // 10 - 100
  kelvin: number; // 2200 - 5000
  pendantOn: boolean;
  coveOn: boolean;
  floorLampOn: boolean;
  curtainClosed: boolean;
  isNightGuard: boolean;
}

function kelvinToHex(kelvin: number): number {
  if (kelvin <= 2400) return 0xffad5a;
  if (kelvin <= 3000) return 0xffd28a;
  if (kelvin <= 4200) return 0xfff0d4;
  return 0xfffbf2;
}

export function SmartRoom3D({
  brightness,
  kelvin,
  pendantOn,
  coveOn,
  floorLampOn,
  curtainClosed,
  isNightGuard,
}: SmartRoom3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  // Store latest control props in a ref so the 60fps animation loop reads them smoothly without rebuilding the scene
  const stateRef = useRef({
    brightness,
    kelvin,
    pendantOn,
    coveOn,
    floorLampOn,
    curtainClosed,
    isNightGuard,
  });

  stateRef.current = {
    brightness,
    kelvin,
    pendantOn,
    coveOn,
    floorLampOn,
    curtainClosed,
    isNightGuard,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    // Scene & Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c191a);

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(8.2, 6.8, 8.6);
    camera.lookAt(0, 1.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Master rotating room group (for drag orbit + subtle idle parallax)
    const roomGroup = new THREE.Group();
    scene.add(roomGroup);

    // Materials (Warm Architectural Palette matching Neighbor Houses)
    const matFloor = new THREE.MeshStandardMaterial({ color: 0xb68d65, roughness: 0.72, metalness: 0.05 });
    const matBaseSlab = new THREE.MeshStandardMaterial({ color: 0x162a2b, roughness: 0.85, metalness: 0.1 });
    const matWallBack = new THREE.MeshStandardMaterial({ color: 0xebe4d6, roughness: 0.9 });
    const matWallWood = new THREE.MeshStandardMaterial({ color: 0x8f623d, roughness: 0.65 });
    const matWalnut = new THREE.MeshStandardMaterial({ color: 0x4b321e, roughness: 0.6 });
    const matSofa = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.92 });
    const matCushion = new THREE.MeshStandardMaterial({ color: 0xd6be8a, roughness: 0.88 });
    const matCushionDark = new THREE.MeshStandardMaterial({ color: 0x264142, roughness: 0.88 });
    const matRug = new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: 0.96 });
    const matStone = new THREE.MeshStandardMaterial({ color: 0xe3ddd0, roughness: 0.55 });
    const matMetalDark = new THREE.MeshStandardMaterial({ color: 0x1b2324, roughness: 0.35, metalness: 0.7 });
    const matBrass = new THREE.MeshStandardMaterial({ color: 0xd6be8a, roughness: 0.3, metalness: 0.75 });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x7cb0b8,
      transparent: true,
      opacity: 0.25,
      roughness: 0.1,
      metalness: 0.2,
    });
    const matCurtain = new THREE.MeshStandardMaterial({ color: 0xdcd5c5, roughness: 0.9 });
    const matPlantPot = new THREE.MeshStandardMaterial({ color: 0x243b3c, roughness: 0.75 });
    const matLeaf = new THREE.MeshStandardMaterial({ color: 0x4f6d52, roughness: 0.75 });
    const matScreen = new THREE.MeshStandardMaterial({
      color: 0x10181a,
      emissive: 0x1a3032,
      emissiveIntensity: 0.5,
      roughness: 0.2,
    });

    // Emissive lamp materials (dynamically updated every frame)
    const matPendantBulb = new THREE.MeshStandardMaterial({
      color: 0xfff5dc,
      emissive: 0xffd28a,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });
    const matCoveStrip = new THREE.MeshStandardMaterial({
      color: 0xfff5dc,
      emissive: 0xffd28a,
      emissiveIntensity: 2.0,
      roughness: 0.2,
    });
    const matFloorLampShade = new THREE.MeshStandardMaterial({
      color: 0xf7eedc,
      emissive: 0xffc875,
      emissiveIntensity: 1.5,
      roughness: 0.6,
    });
    const matSecurityLed = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.2,
    });

    const addShadowMesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      roomGroup.add(mesh);
      return mesh;
    };

    // 1. Foundation & Oak Floor (5.4 x 5.4 units)
    addShadowMesh(new THREE.BoxGeometry(5.8, 0.34, 5.8), matBaseSlab, 0, -0.22, 0);
    addShadowMesh(new THREE.BoxGeometry(5.4, 0.12, 5.4), matFloor, 0, 0, 0);

    // 2. Back Architectural Wall (Z = -2.65) + Right Wood Feature Wall Panel
    addShadowMesh(new THREE.BoxGeometry(5.6, 3.2, 0.18), matWallBack, 0, 1.6, -2.65);
    // Warm Walnut Slat Feature Panel on Back Wall
    for (let i = 0; i < 8; i++) {
      addShadowMesh(new THREE.BoxGeometry(0.14, 2.75, 0.06), matWallWood, 0.45 + i * 0.26, 1.55, -2.53);
    }

    // 3. Left Wall with Large Architectural Floor-to-Ceiling Window (X = -2.65)
    addShadowMesh(new THREE.BoxGeometry(0.18, 3.2, 1.15), matWallBack, -2.65, 1.6, -2.12);
    addShadowMesh(new THREE.BoxGeometry(0.18, 3.2, 1.15), matWallBack, -2.65, 1.6, 2.12);
    addShadowMesh(new THREE.BoxGeometry(0.18, 0.55, 3.2), matWallBack, -2.65, 2.92, 0);
    addShadowMesh(new THREE.BoxGeometry(0.18, 0.28, 3.2), matWallBack, -2.65, 0.18, 0);
    // Window Frame Mullions
    addShadowMesh(new THREE.BoxGeometry(0.08, 2.4, 0.06), matMetalDark, -2.62, 1.48, 0);
    const windowGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.38, 3.05), matGlass);
    windowGlass.position.set(-2.65, 1.48, 0);
    roomGroup.add(windowGlass);

    // 4. Motorized 3D Sliding Curtains (2 pleated panels on left window)
    const curtainTopBar = addShadowMesh(new THREE.BoxGeometry(0.06, 0.05, 3.3), matMetalDark, -2.45, 2.66, 0);
    curtainTopBar.castShadow = false;
    const curtainLeft = addShadowMesh(new THREE.BoxGeometry(0.09, 2.48, 1.5), matCurtain, -2.44, 1.4, -0.78);
    const curtainRight = addShadowMesh(new THREE.BoxGeometry(0.09, 2.48, 1.5), matCurtain, -2.44, 1.4, 0.78);

    // 5. Ceiling Beam / Cove Soffit with Real Glowing LED Strip
    addShadowMesh(new THREE.BoxGeometry(5.5, 0.14, 0.55), matWallBack, 0, 3.12, -2.38);
    const coveLedMesh = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.05, 0.06), matCoveStrip);
    coveLedMesh.position.set(0, 3.03, -2.12);
    roomGroup.add(coveLedMesh);

    // 6. Woven Rug
    addShadowMesh(new THREE.BoxGeometry(3.2, 0.03, 2.5), matRug, 0.15, 0.075, 0.55);

    // 7. Modern L-Shape Architectural Sofa
    addShadowMesh(new THREE.BoxGeometry(2.45, 0.36, 0.92), matSofa, 0.55, 0.26, 1.45);
    addShadowMesh(new THREE.BoxGeometry(2.45, 0.55, 0.22), matSofa, 0.55, 0.62, 1.82);
    addShadowMesh(new THREE.BoxGeometry(0.22, 0.48, 0.92), matSofa, 1.72, 0.42, 1.45);
    // Chaise Extension
    addShadowMesh(new THREE.BoxGeometry(0.9, 0.36, 1.65), matSofa, -0.68, 0.26, 1.08);
    addShadowMesh(new THREE.BoxGeometry(0.22, 0.48, 1.65), matSofa, -1.06, 0.42, 1.08);
    // Cushions
    addShadowMesh(new THREE.BoxGeometry(0.38, 0.34, 0.14), matCushion, 1.25, 0.62, 1.62);
    addShadowMesh(new THREE.BoxGeometry(0.38, 0.34, 0.14), matCushionDark, 0.75, 0.62, 1.62);
    addShadowMesh(new THREE.BoxGeometry(0.38, 0.34, 0.14), matCushion, -0.58, 0.62, 1.62);

    // 8. Travertine Coffee Table + Accent Vase
    addShadowMesh(new THREE.BoxGeometry(1.3, 0.08, 0.78), matStone, 0.55, 0.46, 0.25);
    addShadowMesh(new THREE.BoxGeometry(0.18, 0.38, 0.55), matWalnut, 0.1, 0.23, 0.25);
    addShadowMesh(new THREE.BoxGeometry(0.18, 0.38, 0.55), matWalnut, 1.0, 0.23, 0.25);
    addShadowMesh(new THREE.CylinderGeometry(0.08, 0.1, 0.24, 16), matBrass, 0.72, 0.62, 0.22);

    // 9. Floating Walnut Media Console & Smart TV on Back Wall
    addShadowMesh(new THREE.BoxGeometry(2.6, 0.34, 0.46), matWalnut, -0.55, 0.42, -2.3);
    addShadowMesh(new THREE.BoxGeometry(1.95, 1.1, 0.06), matMetalDark, -0.55, 1.52, -2.51);
    const tvScreen = new THREE.Mesh(new THREE.BoxGeometry(1.86, 1.01, 0.02), matScreen);
    tvScreen.position.set(-0.55, 1.52, -2.47);
    roomGroup.add(tvScreen);

    // 10. Smart Wall Keypad & Security Status Indicator on Back Wall
    addShadowMesh(new THREE.BoxGeometry(0.24, 0.34, 0.04), matMetalDark, -2.05, 1.42, -2.54);
    const secDot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), matSecurityLed);
    secDot.position.set(-2.05, 1.48, -2.51);
    roomGroup.add(secDot);

    // 11. Potted Architectural Olive Tree (Back Right Corner)
    addShadowMesh(new THREE.CylinderGeometry(0.24, 0.19, 0.45, 18), matPlantPot, 2.08, 0.28, -1.95);
    addShadowMesh(new THREE.CylinderGeometry(0.04, 0.055, 0.9, 10), matWalnut, 2.08, 0.85, -1.95);
    addShadowMesh(new THREE.DodecahedronGeometry(0.38, 1), matLeaf, 2.08, 1.45, -1.95);
    addShadowMesh(new THREE.DodecahedronGeometry(0.28, 1), matLeaf, 1.88, 1.25, -1.78);

    // 12. 3 REAL Hanging Pendant Lamps over Coffee Table / Living Zone
    const pendantPositions = [0.05, 0.55, 1.05];
    pendantPositions.forEach((px) => {
      // Cord
      addShadowMesh(new THREE.CylinderGeometry(0.012, 0.012, 1.15, 8), matMetalDark, px, 2.85, 0.25);
      // Brass Shade Cone
      addShadowMesh(new THREE.ConeGeometry(0.16, 0.18, 20, 1, true), matBrass, px, 2.25, 0.25);
      // Emissive Glowing Bulb
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), matPendantBulb);
      bulb.position.set(px, 2.16, 0.25);
      roomGroup.add(bulb);
    });

    // 13. REAL Standing Architectural Floor Lamp next to Sofa
    addShadowMesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 20), matMetalDark, 2.15, 0.09, 1.45);
    addShadowMesh(new THREE.CylinderGeometry(0.025, 0.025, 1.78, 10), matBrass, 2.15, 0.98, 1.45);
    const floorLampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.36, 20), matFloorLampShade);
    floorLampShade.position.set(2.15, 1.88, 1.45);
    floorLampShade.castShadow = true;
    roomGroup.add(floorLampShade);

    // --- REAL-TIME THREE.JS LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xd9e6e8, 0.42);
    scene.add(ambientLight);

    // Daylight streaming through left glass window
    const windowSunLight = new THREE.DirectionalLight(0xfff6e5, 1.1);
    windowSunLight.position.set(-7, 6.5, 1.5);
    windowSunLight.castShadow = true;
    windowSunLight.shadow.mapSize.width = 1024;
    windowSunLight.shadow.mapSize.height = 1024;
    windowSunLight.shadow.camera.near = 1;
    windowSunLight.shadow.camera.far = 20;
    windowSunLight.shadow.camera.left = -4.5;
    windowSunLight.shadow.camera.right = 4.5;
    windowSunLight.shadow.camera.top = 4.5;
    windowSunLight.shadow.camera.bottom = -4.5;
    windowSunLight.shadow.bias = -0.001;
    roomGroup.add(windowSunLight);

    // Pendant PointLight (casts real warm pool onto coffee table & sofa)
    const pendantLight = new THREE.PointLight(0xffd28a, 4.5, 9.5, 1.6);
    pendantLight.position.set(0.55, 2.02, 0.25);
    pendantLight.castShadow = true;
    pendantLight.shadow.bias = -0.002;
    roomGroup.add(pendantLight);

    // Wall Cove PointLight (washes the walnut & plaster back wall)
    const coveLightObj = new THREE.PointLight(0xffd28a, 2.8, 7.5, 1.6);
    coveLightObj.position.set(0.3, 2.75, -1.85);
    roomGroup.add(coveLightObj);

    // Standing Floor Lamp PointLight
    const floorLampLight = new THREE.PointLight(0xffc97a, 3.2, 7, 1.7);
    floorLampLight.position.set(2.15, 1.72, 1.45);
    roomGroup.add(floorLampLight);

    // Interactive Drag-to-Orbit state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.08;
    let targetRotX = 0.04;
    let currentRotY = targetRotY;
    let currentRotX = targetRotX;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY = Math.max(-0.65, Math.min(0.65, targetRotY + dx * 0.006));
      targetRotX = Math.max(-0.22, Math.min(0.28, targetRotX + dy * 0.004));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = "grab";
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Smooth 60fps Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const targetColor = new THREE.Color();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = stateRef.current;

      // Gentle idle sway when not dragging
      const idleOffset = isDragging ? 0 : Math.sin(t * 0.55) * 0.045;
      currentRotY += (targetRotY + idleOffset - currentRotY) * 0.07;
      currentRotX += (targetRotX - currentRotX) * 0.07;
      roomGroup.rotation.y = currentRotY;
      roomGroup.rotation.x = currentRotX;

      // Color & intensity interpolation
      const dimFactor = s.brightness / 100;
      targetColor.setHex(kelvinToHex(s.kelvin));

      // 1. Pendant Lights
      const wantPendant = s.pendantOn ? 5.6 * dimFactor : 0;
      pendantLight.intensity += (wantPendant - pendantLight.intensity) * 0.1;
      pendantLight.color.lerp(targetColor, 0.1);
      matPendantBulb.emissive.lerp(targetColor, 0.1);
      matPendantBulb.emissiveIntensity += ((s.pendantOn ? 2.6 * dimFactor : 0.05) - matPendantBulb.emissiveIntensity) * 0.12;

      // 2. Ceiling Cove LED
      const wantCove = s.coveOn ? 3.4 * dimFactor : 0;
      coveLightObj.intensity += (wantCove - coveLightObj.intensity) * 0.1;
      coveLightObj.color.lerp(targetColor, 0.1);
      matCoveStrip.emissive.lerp(targetColor, 0.1);
      matCoveStrip.emissiveIntensity += ((s.coveOn ? 2.5 * dimFactor : 0.04) - matCoveStrip.emissiveIntensity) * 0.12;

      // 3. Standing Floor Lamp
      const wantFloor = s.floorLampOn ? 3.8 * dimFactor : 0;
      floorLampLight.intensity += (wantFloor - floorLampLight.intensity) * 0.1;
      floorLampLight.color.lerp(targetColor, 0.1);
      matFloorLampShade.emissive.lerp(targetColor, 0.1);
      matFloorLampShade.emissiveIntensity += ((s.floorLampOn ? 1.8 * dimFactor : 0.04) - matFloorLampShade.emissiveIntensity) * 0.12;

      // 4. Motorized 3D Curtains + Window Daylight
      const wantCurtainScale = s.curtainClosed ? 1.0 : 0.22;
      curtainLeft.scale.z += (wantCurtainScale - curtainLeft.scale.z) * 0.08;
      curtainRight.scale.z += (wantCurtainScale - curtainRight.scale.z) * 0.08;
      curtainLeft.position.z = -1.52 + (curtainLeft.scale.z * 1.5) / 2;
      curtainRight.position.z = 1.52 - (curtainRight.scale.z * 1.5) / 2;

      const wantSun = s.isNightGuard ? 0.12 : s.curtainClosed ? 0.24 : 1.35;
      windowSunLight.intensity += (wantSun - windowSunLight.intensity) * 0.07;

      const wantAmbient = s.isNightGuard ? 0.22 : s.curtainClosed ? 0.34 : 0.52;
      ambientLight.intensity += (wantAmbient - ambientLight.intensity) * 0.07;

      // 5. Security LED Pulse
      if (s.isNightGuard) {
        matSecurityLed.emissive.setHex(0xf59e0b);
        matSecurityLed.emissiveIntensity = 1.2 + Math.sin(t * 5) * 0.8;
      } else {
        matSecurityLed.emissive.setHex(0x22c55e);
        matSecurityLed.emissiveIntensity = 1.1;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full touch-pan-y select-none"
      aria-label="โมเดลห้องบ้านอัจฉริยะ 3 มิติแบบโต้ตอบได้ ลากเพื่อหมุนมุมมอง"
    />
  );
}

export default SmartRoom3D;
