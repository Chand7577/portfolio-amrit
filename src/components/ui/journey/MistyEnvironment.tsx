'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import {
  AERIAL_PERSPECTIVE,
  FOG_CONFIG,
  LIGHTING_CONFIG,
  SKY_CONFIG,
} from './sceneConfig';
import { createMountainSilhouetteTexture } from './pbrTextures';

interface MistyEnvironmentProps {
  leanRef: React.MutableRefObject<number>;
}

const skyVertexShader = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const skyFragmentShader = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uSunDir;
  varying vec3 vWorldDir;
  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, 0.0, 1.0);
    // Seamless gradient from horizon (matches FogExp2) -> overcast mid -> zenith
    vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
    col = mix(col, uTopColor, smoothstep(0.24, 0.80, h));
    // Subtle diffused overcast sun glow near horizon
    float sunAmt = max(dot(dir, uSunDir), 0.0);
    col += vec3(0.95, 0.84, 0.72) * pow(sunAmt, 16.0) * 0.22;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function createSoftCloudSpriteTex(opacityPeak: number): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    g.addColorStop(0, `rgba(210, 208, 224, ${opacityPeak})`);
    g.addColorStop(0.5, `rgba(185, 182, 202, ${opacityPeak * 0.35})`);
    g.addColorStop(1, 'rgba(185, 182, 202, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function MistyEnvironment({ leanRef }: MistyEnvironmentProps) {
  const skyDomeRef = useRef<THREE.Mesh>(null);
  const cloudGroupRef = useRef<THREE.Group>(null);
  const backdropGroupRef = useRef<THREE.Group>(null);

  const cloudTextures = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) =>
        createSoftCloudSpriteTex(0.14 + (i % 3) * 0.03)
      ),
    []
  );

  // 4 aerial-perspective mountain & castle silhouette layers (wide enough for fisheye frustum)
  const mountainLayers = useMemo(
    () => [
      {
        tex: createMountainSilhouetteTexture(1.2, false),
        z: -88,
        y: 11,
        scale: [480, 56] as [number, number],
        tint: AERIAL_PERSPECTIVE.layerTints[0],
        opacity: AERIAL_PERSPECTIVE.layerOpacities[0],
      },
      {
        tex: createMountainSilhouetteTexture(3.7, true),
        z: -128,
        y: 16,
        scale: [660, 74] as [number, number],
        tint: AERIAL_PERSPECTIVE.layerTints[1],
        opacity: AERIAL_PERSPECTIVE.layerOpacities[1],
      },
      {
        tex: createMountainSilhouetteTexture(6.1, false),
        z: -172,
        y: 22,
        scale: [820, 90] as [number, number],
        tint: AERIAL_PERSPECTIVE.layerTints[2],
        opacity: AERIAL_PERSPECTIVE.layerOpacities[2],
      },
      {
        tex: createMountainSilhouetteTexture(9.4, false),
        z: -215,
        y: 28,
        scale: [980, 108] as [number, number],
        tint: AERIAL_PERSPECTIVE.layerTints[3],
        opacity: AERIAL_PERSPECTIVE.layerOpacities[3],
      },
    ],
    []
  );

  useEffect(() => {
    return () => {
      cloudTextures.forEach((t) => t.dispose());
      mountainLayers.forEach((l) => l.tex.dispose());
    };
  }, [cloudTextures, mountainLayers]);

  const skyUniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color(SKY_CONFIG.topColor) },
      uMidColor: { value: new THREE.Color(SKY_CONFIG.midColor) },
      uHorizonColor: { value: new THREE.Color(SKY_CONFIG.horizonColor) },
      uSunDir: { value: new THREE.Vector3(...SKY_CONFIG.sunDir).normalize() },
    }),
    []
  );

  useFrame(({ camera, clock }, delta) => {
    const t = clock.getElapsedTime();
    // Sky dome follows camera so horizon & sky wrap infinitely with zero edges
    if (skyDomeRef.current) {
      skyDomeRef.current.position.copy(camera.position);
    }
    if (cloudGroupRef.current) {
      cloudGroupRef.current.children.forEach((child, idx) => {
        child.position.x += delta * (0.35 + (idx % 3) * 0.16) * (idx % 2 === 0 ? 1 : -1);
        if (child.position.x > 140) child.position.x = -140;
        if (child.position.x < -140) child.position.x = 140;
        child.lookAt(camera.position);
      });
    }
    if (backdropGroupRef.current) {
      backdropGroupRef.current.position.x = -leanRef.current * 2.2;
      backdropGroupRef.current.position.y = Math.sin(t * 0.25) * 0.12;
    }
  });

  return (
    <>
      <color attach="background" args={[FOG_CONFIG.color]} />
      <fogExp2 attach="fog" args={[FOG_CONFIG.color, FOG_CONFIG.density]} />

      {/* Overcast IBL environment for subtle wet-asphalt & chrome reflections */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#525464']} />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#d5d7e2"
          scale={[40, 20, 1]}
          position={[0, 18, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={2.6}
          color="#ecd8ca"
          scale={18}
          position={[-22, 6, -30]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.85}
          color="#8f92a6"
          scale={25}
          position={[20, 8, -10]}
        />
      </Environment>

      {/* Hemisphere fill + horizon directional key light + rim light for bike readability */}
      <hemisphereLight
        args={[
          LIGHTING_CONFIG.hemiSkyColor,
          LIGHTING_CONFIG.hemiGroundColor,
          LIGHTING_CONFIG.hemiIntensity,
        ]}
      />
      <directionalLight
        castShadow
        position={LIGHTING_CONFIG.sunPosition}
        intensity={LIGHTING_CONFIG.sunIntensity}
        color={LIGHTING_CONFIG.sunColor}
        shadow-mapSize-width={LIGHTING_CONFIG.shadowMapSize}
        shadow-mapSize-height={LIGHTING_CONFIG.shadowMapSize}
        shadow-bias={LIGHTING_CONFIG.shadowBias}
        shadow-camera-near={10}
        shadow-camera-far={180}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
      />
      <directionalLight
        position={LIGHTING_CONFIG.rimPosition}
        intensity={LIGHTING_CONFIG.rimIntensity}
        color={LIGHTING_CONFIG.rimColor}
      />

      {/* Single Sky Dome (radius 500, follows camera, horizon matches FogExp2) */}
      <mesh ref={skyDomeRef} renderOrder={-1}>
        <sphereGeometry args={[SKY_CONFIG.domeRadius, 36, 20]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          fog={false}
          toneMapped={false}
          uniforms={skyUniforms}
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
        />
      </mesh>

      {/* 4 Aerial-Perspective Mountain / Castle Silhouette Layers */}
      <group ref={backdropGroupRef}>
        {mountainLayers.map((layer, idx) => (
          <mesh key={idx} position={[0, layer.y, layer.z]} renderOrder={-8 + idx}>
            <planeGeometry args={layer.scale} />
            <meshBasicMaterial
              map={layer.tex}
              color={layer.tint}
              transparent
              alphaTest={0.5}
              opacity={layer.opacity}
              depthWrite={false}
              fog
            />
          </mesh>
        ))}
      </group>

      {/* Distant Camera-Facing Soft Cloud Sprites (far from camera, fogged) */}
      <group ref={cloudGroupRef}>
        {cloudTextures.map((tex, i) => (
          <mesh
            key={i}
            position={[
              -110 + i * 32,
              32 + (i % 3) * 8,
              -150 - (i % 4) * 26,
            ]}
          >
            <planeGeometry args={[72 + (i % 3) * 18, 28 + (i % 2) * 8]} />
            <meshBasicMaterial
              map={tex}
              transparent
              depthWrite={false}
              fog
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
