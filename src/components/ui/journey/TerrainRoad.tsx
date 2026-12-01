'use client';

import React, { useMemo, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  createTerrainPBRSet,
  createRoadPBRSet,
  createPineSilhouetteTexture,
} from './pbrTextures';

export function getTerrainHeight(x: number, z: number, tileLen: number): number {
  const absX = Math.abs(x);
  if (absX < 3.6) return 0;
  const t = Math.min(1, (absX - 3.6) / 14);
  const smooth = t * t * (3 - 2 * t);
  const kz1 = (Math.PI * 2) / tileLen;
  const kz2 = (Math.PI * 4) / tileLen;
  const kz3 = (Math.PI * 6) / tileLen;
  const sideBias = x > 0 ? 1.35 : 0.92;
  const hill =
    (Math.sin(z * kz1 + x * 0.08) * 1.4 +
      Math.cos(z * kz2 - x * 0.14) * 0.9 +
      Math.sin(z * kz3 + x * 0.24) * 0.45 +
      2.2) *
    sideBias;
  const rise = Math.pow(Math.max(0, absX - 3.6), 1.08) * 0.24;
  return smooth * (rise + hill * 0.65);
}

function hash2D(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

const TILE_LEN = 160;
const TERRAIN_W = 130;
const GRASS_PER_CHUNK = 220;

interface ChunkProps {
  speedRef: React.MutableRefObject<number>;
}

export default function TerrainRoad({ speedRef }: ChunkProps) {
  const terrainPBR = useMemo(() => createTerrainPBRSet(), []);
  const roadPBR = useMemo(() => createRoadPBRSet(), []);
  const pineTex = useMemo(() => createPineSilhouetteTexture(), []);

  useEffect(() => {
    return () => {
      Object.values(terrainPBR).forEach((t) => (t as THREE.Texture).dispose());
      Object.values(roadPBR).forEach((t) => (t as THREE.Texture).dispose());
      pineTex.dispose();
    };
  }, [terrainPBR, roadPBR, pineTex]);

  // ── Subdivided Displaced Terrain (slope-blended vertex colors + PBR) ─────
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(TERRAIN_W, TILE_LEN, 72, 56);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    const cols = new Float32Array(pos.count * 3);
    const meadow = new THREE.Color('#5c722a');
    const moss = new THREE.Color('#32411b');
    const earth = new THREE.Color('#473f36');
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const vy = getTerrainHeight(vx, vz, TILE_LEN);
      pos.setY(i, vy);
      const n = hash2D(Math.round(vx * 0.5), Math.round(vz * 0.5));
      if (Math.abs(vx) < 4.2) tmp.copy(earth);
      else if (vy > 7.5) tmp.copy(moss).lerp(earth, 0.38);
      else tmp.copy(moss).lerp(meadow, 0.3 + n * 0.52);
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  const roadGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(7.6, TILE_LEN, 1, 1);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, []);

  // ── Instanced Thin Grass Blades with Vertex-Shader Wind Sway ─────────────
  const grassGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.055, 0.48, 1, 3);
    g.translate(0, 0.24, 0);
    return g;
  }, []);

  const windTimeUniform = useMemo(() => ({ value: 0 }), []);
  const grassMat = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({
      color: '#2e3e14',
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = windTimeUniform;
      shader.vertexShader = `uniform float uWindTime;\n` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
        #include <begin_vertex>
        float hFrac = clamp(position.y / 0.48, 0.0, 1.0);
        vec4 instOrigin = vec4(0.0, 0.0, 0.0, 1.0);
        #ifdef USE_INSTANCING
          instOrigin = instanceMatrix * instOrigin;
        #endif
        float sway = sin(uWindTime * 2.6 + instOrigin.x * 0.7 + instOrigin.z * 0.4) * 0.14 * hFrac * hFrac;
        transformed.x += sway;
        transformed.z += sway * 0.4;
        `
      );
    };
    return mat;
  }, [windTimeUniform]);

  // Concentrate grass near road edges (x in [3.8, 10.5]) so hills stay clean
  const grassMatrices = useMemo(() => {
    const dummy = new THREE.Object3D();
    const result: THREE.Matrix4[] = [];
    for (let i = 0; i < GRASS_PER_CHUNK; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const rx = side * (3.85 + Math.pow(hash2D(i, 1.3), 1.6) * 7.2);
      const rz = (hash2D(i, 7.1) - 0.5) * TILE_LEN;
      const ry = getTerrainHeight(rx, rz, TILE_LEN);
      dummy.position.set(rx, ry - 0.03, rz);
      dummy.rotation.set(
        (hash2D(i, 2.2) - 0.5) * 0.18,
        hash2D(i, 4.4) * Math.PI,
        (hash2D(i, 9.1) - 0.5) * 0.18
      );
      const s = 0.6 + hash2D(i, 5.5) * 0.85;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      result.push(dummy.matrix.clone());
    }
    return result;
  }, []);

  const chunkARef = useRef<THREE.Group>(null);
  const chunkBRef = useRef<THREE.Group>(null);
  const grassARefs = useRef<THREE.InstancedMesh>(null);
  const grassBRefs = useRef<THREE.InstancedMesh>(null);

  const applyGrassMatrices = useCallback(
    (mesh: THREE.InstancedMesh | null) => {
      if (!mesh) return;
      grassMatrices.forEach((mat, i) => mesh.setMatrixAt(i, mat));
      mesh.instanceMatrix.needsUpdate = true;
    },
    [grassMatrices]
  );

  useEffect(() => {
    applyGrassMatrices(grassARefs.current);
    applyGrassMatrices(grassBRefs.current);
  }, [applyGrassMatrices]);

  // ── 12 Fogged Pine Silhouette Cards (replaces low-poly cones & cube towers) ──
  const pinePropsRef = useRef<THREE.Group>(null);
  const pineData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const px = side * (8.5 + (i % 4) * 3.8);
      const pz = -12 - i * 12.5;
      const py = getTerrainHeight(px, pz, TILE_LEN);
      const scale = 0.85 + (i % 4) * 0.28;
      const rotY = (hash2D(i, 3.1) - 0.5) * 0.25;
      const tint = i > 7 ? '#5a616d' : i > 3 ? '#434b52' : '#313a34';
      return { px, py: py + 3.2 * scale, pz, scale, rotY, tint };
    });
  }, []);

  const roadStripeGeo = useMemo(() => new THREE.BoxGeometry(0.12, 0.025, 3.2), []);
  const roadStripes = useMemo(() => {
    const stripes = [];
    for (let i = 0; i < 20; i++) stripes.push(8 - i * 9);
    return stripes;
  }, []);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const dz = speedRef.current * dt;
    windTimeUniform.value = clock.getElapsedTime();

    [chunkARef, chunkBRef].forEach((ref) => {
      const g = ref.current;
      if (!g) return;
      g.position.z += dz;
      if (g.position.z >= TILE_LEN) {
        g.position.z -= TILE_LEN * 2;
      }
    });

    if (pinePropsRef.current) {
      pinePropsRef.current.children.forEach((child) => {
        child.position.z += dz;
        if (child.position.z > 14) {
          child.position.z -= 12 * 12.5;
        }
      });
    }
  });

  return (
    <>
      {/* ── Two Seamless Terrain + Wet PBR Asphalt Chunks ─────────────── */}
      {[0, 1].map((ci) => {
        const ChunkRef = ci === 0 ? chunkARef : chunkBRef;
        const GrassRef = ci === 0 ? grassARefs : grassBRefs;
        return (
          <group key={ci} ref={ChunkRef} position={[0, 0, -ci * TILE_LEN]}>
            <mesh geometry={terrainGeo} receiveShadow>
              <meshStandardMaterial
                map={terrainPBR.map}
                normalMap={terrainPBR.normalMap}
                roughnessMap={terrainPBR.roughnessMap}
                aoMap={terrainPBR.aoMap}
                vertexColors
                roughness={0.92}
                metalness={0.02}
              />
            </mesh>

            <mesh geometry={roadGeo} position={[0, 0.03, 0]} receiveShadow>
              <meshStandardMaterial
                map={roadPBR.map}
                normalMap={roadPBR.normalMap}
                roughnessMap={roadPBR.roughnessMap}
                aoMap={roadPBR.aoMap}
                roughness={0.42}
                metalness={0.12}
                envMapIntensity={0.85}
              />
            </mesh>

            <instancedMesh
              ref={GrassRef}
              args={[grassGeo, grassMat, GRASS_PER_CHUNK]}
              castShadow
            />
          </group>
        );
      })}

      {/* ── Dull Worn Cream Center Dashes ─────────────────────────────── */}
      <group>
        {roadStripes.map((z, i) => (
          <mesh key={i} geometry={roadStripeGeo} position={[0, 0.055, z]}>
            <meshStandardMaterial
              color="#aba58c"
              roughness={0.95}
              transparent
              opacity={0.42}
            />
          </mesh>
        ))}
      </group>

      {/* ── Muted Worn Sage Road Edge Lines (zero neon emissive) ──────── */}
      <mesh position={[-3.75, 0.045, -80]}>
        <boxGeometry args={[0.07, 0.025, 260]} />
        <meshStandardMaterial color="#6e7262" roughness={0.92} metalness={0.0} />
      </mesh>
      <mesh position={[3.75, 0.045, -80]}>
        <boxGeometry args={[0.07, 0.025, 260]} />
        <meshStandardMaterial color="#6e7262" roughness={0.92} metalness={0.0} />
      </mesh>

      {/* ── 12 Fogged Pine Silhouette Cards (no cone trees / no cube houses) ── */}
      <group ref={pinePropsRef}>
        {pineData.map((p, i) => (
          <mesh
            key={i}
            position={[p.px, p.py, p.pz]}
            rotation={[0, p.rotY, 0]}
            scale={[5.2 * p.scale, 7.6 * p.scale, 1]}
            castShadow
          >
            <planeGeometry args={[1, 1]} />
            <meshStandardMaterial
              map={pineTex}
              color={p.tint}
              transparent
              alphaTest={0.45}
              side={THREE.DoubleSide}
              roughness={0.95}
              fog
            />
          </mesh>
        ))}
      </group>
    </>
  );
}
