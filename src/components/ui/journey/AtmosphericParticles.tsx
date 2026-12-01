'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { PARTICLE_CONFIG } from './sceneConfig';
import { getTerrainHeight } from './TerrainRoad';

interface AtmosphericParticlesProps {
  speedRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

export default function AtmosphericParticles({
  speedRef,
  isMobile,
}: AtmosphericParticlesProps) {
  const count = isMobile ? PARTICLE_CONFIG.mobileCount : PARTICLE_CONFIG.desktopCount;
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, spriteTex } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const pollen = new THREE.Color('#e6d7be');
    const mistWhite = new THREE.Color('#d2cedb');
    const dustAmber = new THREE.Color('#cbbca0');

    for (let i = 0; i < count; i++) {
      const px = (Math.random() - 0.5) * 44;
      const pz = 8 - Math.random() * 105;
      const groundY = getTerrainHeight(px, pz, 160);
      const minY = groundY + PARTICLE_CONFIG.minHeightAboveGround;

      positions[i * 3] = px;
      positions[i * 3 + 1] = minY + Math.random() * 14;
      positions[i * 3 + 2] = pz;

      const c = i % 3 === 0 ? dustAmber : i % 2 === 0 ? pollen : mistWhite;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const c = document.createElement('canvas');
    c.width = 32;
    c.height = 32;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
      g.addColorStop(0, 'rgba(255,255,255,0.85)');
      g.addColorStop(0.4, 'rgba(255,255,255,0.28)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 32, 32);
    }
    const tex = new THREE.CanvasTexture(c);
    return { geometry: geo, spriteTex: tex };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      spriteTex.dispose();
    };
  }, [geometry, spriteTex]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = clock.getElapsedTime();
    const pts = pointsRef.current;
    if (!pts) return;

    const attr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const dz = speedRef.current * 0.72 * dt;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      arr[idx + 2] += dz;
      arr[idx + 1] += Math.sin(elapsed * 1.1 + i) * 0.005;

      const minY =
        getTerrainHeight(arr[idx], arr[idx + 2], 160) +
        PARTICLE_CONFIG.minHeightAboveGround;
      if (arr[idx + 1] < minY) arr[idx + 1] = minY;

      if (arr[idx + 2] > 10) {
        const nx = (Math.random() - 0.5) * 44;
        const nz = -100;
        arr[idx] = nx;
        arr[idx + 2] = nz;
        arr[idx + 1] =
          getTerrainHeight(nx, nz, 160) +
          PARTICLE_CONFIG.minHeightAboveGround +
          Math.random() * 14;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        map={spriteTex}
        size={isMobile ? PARTICLE_CONFIG.mobileSize : PARTICLE_CONFIG.desktopSize}
        vertexColors
        transparent
        opacity={PARTICLE_CONFIG.opacity}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
        fog
      />
    </points>
  );
}
