'use client';

import React, {
  useRef,
  useMemo,
  useEffect,
  Suspense,
  useCallback,
  useState,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import MistyEnvironment from './journey/MistyEnvironment';
import TerrainRoad from './journey/TerrainRoad';
import MotorcycleRig from './journey/MotorcycleRig';
import AtmosphericParticles from './journey/AtmosphericParticles';
import PostEffects from './journey/PostEffects';

export type CameraMode = 'fisheye' | 'chase' | 'low';

export interface JourneyMotionState {
  progress: number;
  velocity: number;
  leanTarget: number;
  beamFocusX: number;
  beamBoost: number;
}

interface MotorcycleJourneyProps {
  boosted?: boolean;
  cameraMode?: CameraMode;
  motionStateRef?: React.MutableRefObject<JourneyMotionState>;
  className?: string;
}

// ── Shared mutable refs passed down without React re-renders ─────────────────
interface SceneRefs {
  speed: React.MutableRefObject<number>;
  lean: React.MutableRefObject<number>;
  beamFocusX: React.MutableRefObject<number>;
  beamBoost: React.MutableRefObject<number>;
  bikeX: React.MutableRefObject<number>;
  bikeTilt: React.MutableRefObject<number>;
  velocity: React.MutableRefObject<number>;
  cameraMode: React.MutableRefObject<CameraMode>;
}

// ── Cinematic Camera Rig ─────────────────────────────────────────────────────
function CameraRig({
  refs,
  motionStateRef,
  isBoosted,
}: {
  refs: SceneRefs;
  motionStateRef?: React.MutableRefObject<JourneyMotionState>;
  isBoosted: boolean;
}) {
  const { camera } = useThree();
  const smoothLeanRef = useRef(0);
  const smoothMouseXRef = useRef(0);
  const smoothMouseYRef = useRef(0);
  const shakeMagRef = useRef(0);
  const prefersReduced = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Store pointer position without React state
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const rect = document.documentElement.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.width / 2) / (rect.width / 2));
      mouseRef.current.y = -((e.clientY - rect.height / 2) / (rect.height / 2));
      mouseRef.current.active = true;
    };
    const handleLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = 0;
      mouseRef.current.y = 0;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = clock.getElapsedTime();
    const motion = motionStateRef?.current;
    const vel = motion ? Math.min(1.5, motion.velocity) : 0;
    const leanGoal = motion ? motion.leanTarget : 0;

    // Update shared refs
    refs.velocity.current = vel;

    const baseSpeed = isBoosted ? 58 : 20 + vel * 32;
    refs.speed.current += (baseSpeed - refs.speed.current) * 0.08;

    // Smooth steering from external motion + mouse sway
    const ptrX = mouseRef.current.active ? mouseRef.current.x * 0.3 : 0;
    smoothMouseXRef.current += (ptrX - smoothMouseXRef.current) * 0.07;
    smoothMouseYRef.current += (mouseRef.current.y - smoothMouseYRef.current) * 0.07;

    const sway = prefersReduced.current ? 0 : Math.sin(elapsed * 0.6) * 0.1;
    const desired = Math.max(
      -1,
      Math.min(1, leanGoal * 0.65 + smoothMouseXRef.current + sway)
    );
    smoothLeanRef.current += (desired - smoothLeanRef.current) * 0.06;
    refs.lean.current = smoothLeanRef.current;

    if (motion) {
      refs.beamFocusX.current = motion.beamFocusX;
      refs.beamBoost.current = motion.beamBoost;
    }

    // ── Camera shake from scroll velocity ──────────────────────────────────
    const shakeMag = prefersReduced.current ? 0 : Math.min(0.045, vel * 0.025);
    shakeMagRef.current += (shakeMag - shakeMagRef.current) * 0.12;
    const shakeX = (Math.random() - 0.5) * shakeMagRef.current;
    const shakeY = (Math.random() - 0.5) * shakeMagRef.current * 0.5;

    // ── Handheld sway ─────────────────────────────────────────────────────
    const swayX = prefersReduced.current
      ? 0
      : Math.sin(elapsed * 0.5) * 0.18 + Math.cos(elapsed * 1.3) * 0.06;
    const swayY = prefersReduced.current
      ? 0
      : Math.cos(elapsed * 0.4) * 0.08;

    // ── FOV (fisheye stretch + speed surge) ───────────────────────────────
    const velFov = Math.min(16, vel * 12) + (isBoosted ? 12 : 0);
    const mode = refs.cameraMode.current;
    let targetFov = 104 + velFov;
    let camTargetX =
      refs.bikeX.current * 0.55 + swayX + smoothMouseXRef.current * 0.45;
    let camTargetY = 2.45 - smoothMouseYRef.current * 0.35 + swayY;
    let camTargetZ = 5.4;

    if (mode === 'chase') {
      targetFov = 76 + velFov * 0.75;
      camTargetY = 2.65 - smoothMouseYRef.current * 0.25 + swayY;
      camTargetZ = 6.2;
    } else if (mode === 'low') {
      targetFov = 100 + velFov;
      camTargetX = refs.bikeX.current * 0.8 + 0.85;
      camTargetY = 0.88 - smoothMouseYRef.current * 0.2 + swayY * 0.5;
      camTargetZ = 3.2;
    }

    const cam = camera as THREE.PerspectiveCamera;
    cam.fov += (targetFov - cam.fov) * 0.08;
    cam.updateProjectionMatrix();

    cam.position.x += (camTargetX + shakeX - cam.position.x) * 0.1;
    cam.position.y += (camTargetY + shakeY - cam.position.y) * 0.1;
    cam.position.z += (camTargetZ - cam.position.z) * 0.1;

    cam.lookAt(refs.bikeX.current * 0.78, 1.28 - smoothMouseYRef.current * 0.2, -14);

    const baseTilt = mode === 'fisheye' ? -0.055 : 0;
    cam.rotation.z +=
      (baseTilt - refs.bikeTilt.current * 0.22 - cam.rotation.z) * 0.09;
  });

  return null;
}

// ── Loading Screen ───────────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#282232] z-50">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-[#eafe7c]/20" />
        <div className="absolute inset-0 rounded-full border-t-2 border-[#eafe7c] animate-spin" />
      </div>
      <p className="mt-4 text-[11px] font-mono uppercase tracking-[0.25em] text-[#a1a1aa]">
        Loading 3D World…
      </p>
    </div>
  );
}

// ── Main exported component ──────────────────────────────────────────────────
export default function MotorcycleJourney({
  boosted = true,
  cameraMode = 'fisheye',
  motionStateRef,
  className = '',
}: MotorcycleJourneyProps) {
  // All mutable state lives in refs — no Three.js re-renders needed
  const refs: SceneRefs = {
    speed: useRef(20),
    lean: useRef(0),
    beamFocusX: useRef(0),
    beamBoost: useRef(0),
    bikeX: useRef(0),
    bikeTilt: useRef(0),
    velocity: useRef(0),
    cameraMode: useRef<CameraMode>(cameraMode),
  };

  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Sync camera mode ref without re-render
  useEffect(() => {
    refs.cameraMode.current = cameraMode;
  }, [cameraMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Pause R3F WebGL + PostEffects completely when offscreen so other sections scroll at 60fps
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full h-full select-none ${className}`}
      aria-label="Interactive 3D motorcycle journey — Cloud Pass mountain road"
    >
      <Canvas
        frameloop={isVisible ? 'always' : 'never'}
        dpr={[1, isMobile ? 1.0 : 1.5]}
        shadows={{ type: THREE.PCFSoftShadowMap }}
        gl={{
          antialias: false, // SMAA handles AA in post
          powerPreference: 'high-performance',
          alpha: false,
          stencil: false,
        }}
        camera={{ fov: 104, near: 0.1, far: 360, position: [0, 2.45, 5.4] }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          {/* Environment: atmospheric sky, IBL, lights, parallax mountains */}
          <MistyEnvironment leanRef={refs.lean} />

          {/* Terrain, PBR asphalt road, grass, props, mist planes */}
          <TerrainRoad speedRef={refs.speed} />

          {/* 3D motorcycle, crimson cowling, rider scarf, headlight */}
          <MotorcycleRig
            speedRef={refs.speed}
            leanRef={refs.lean}
            beamFocusXRef={refs.beamFocusX}
            beamBoostRef={refs.beamBoost}
            bikeXRef={refs.bikeX}
            bikeTiltRef={refs.bikeTilt}
            isBoosted={boosted}
          />

          {/* Golden dust motes + atmospheric particles */}
          <AtmosphericParticles speedRef={refs.speed} isMobile={isMobile} />

          {/* Cinematic camera rig with sway, shake & FOV */}
          <CameraRig
            refs={refs}
            motionStateRef={motionStateRef}
            isBoosted={boosted}
          />

          {/* Post-processing: Bloom, DoF, Chromatic Aberration, Vignette, SMAA */}
          <PostEffects
            velocityRef={refs.velocity}
            isBoosted={boosted}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>
      {/* Fallback loading overlay until <Suspense> resolves */}
      <noscript>
        <div className="absolute inset-0 bg-[#282232] flex items-center justify-center text-xs font-mono text-[#a1a1aa]">
          3D requires JavaScript
        </div>
      </noscript>
    </div>
  );
}
