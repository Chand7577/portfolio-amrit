'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { createBeamFalloffTexture } from './pbrTextures';

interface MotorcycleRigProps {
  speedRef: React.MutableRefObject<number>;
  leanRef: React.MutableRefObject<number>;
  beamFocusXRef: React.MutableRefObject<number>;
  beamBoostRef: React.MutableRefObject<number>;
  bikeXRef: React.MutableRefObject<number>;
  bikeTiltRef: React.MutableRefObject<number>;
  isBoosted: boolean;
}

export default function MotorcycleRig({
  speedRef,
  leanRef,
  beamFocusXRef,
  beamBoostRef,
  bikeXRef,
  bikeTiltRef,
  isBoosted,
}: MotorcycleRigProps) {
  const bikeGroupRef = useRef<THREE.Group>(null);
  const frontWheelRef = useRef<THREE.Group>(null);
  const rearWheelRef = useRef<THREE.Group>(null);
  const scarfRef = useRef<THREE.Mesh>(null);
  const beamMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const beamMeshRef = useRef<THREE.Mesh>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);

  const spotTarget = useMemo(() => new THREE.Object3D(), []);
  const beamFalloffTex = useMemo(() => createBeamFalloffTexture(), []);

  useEffect(() => {
    return () => beamFalloffTex.dispose();
  }, [beamFalloffTex]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = clock.getElapsedTime();
    const bike = bikeGroupRef.current;
    if (!bike) return;

    const targetX = leanRef.current * 1.65;
    bike.position.x += (targetX - bike.position.x) * 0.1;
    bike.position.y = Math.sin(elapsed * (isBoosted ? 18 : 10)) * 0.025;
    bike.rotation.z =
      -(targetX - bike.position.x) * 0.42 - leanRef.current * 0.24;
    bike.rotation.y = -leanRef.current * 0.09;

    bikeXRef.current = bike.position.x;
    bikeTiltRef.current = bike.rotation.z;

    const wheelSpin = speedRef.current * dt * 1.45;
    if (frontWheelRef.current) frontWheelRef.current.rotation.x -= wheelSpin;
    if (rearWheelRef.current) rearWheelRef.current.rotation.x -= wheelSpin;

    if (scarfRef.current) {
      scarfRef.current.rotation.x =
        1.2 + Math.sin(elapsed * (isBoosted ? 22 : 12)) * 0.14;
      scarfRef.current.rotation.z =
        Math.cos(elapsed * 9) * 0.12 - leanRef.current * 0.2;
    }

    const boost = beamBoostRef.current;
    const focusX = beamFocusXRef.current;
    if (beamMatRef.current) {
      const targetOp = 0.07 + boost * 0.075 + (isBoosted ? 0.045 : 0);
      beamMatRef.current.opacity += (targetOp - beamMatRef.current.opacity) * 0.1;
    }
    if (beamMeshRef.current) {
      beamMeshRef.current.rotation.z = -focusX * 0.08;
    }
    if (spotLightRef.current) {
      const targetInt = 4.2 + boost * 3.0 + (isBoosted ? 2.2 : 0);
      spotLightRef.current.intensity +=
        (targetInt - spotLightRef.current.intensity) * 0.1;
      spotTarget.position.x += (focusX * 2.2 - spotTarget.position.x) * 0.1;
      spotTarget.position.set(spotTarget.position.x, 0.3, -16);
    }
  });

  return (
    <group ref={bikeGroupRef}>
      {/* Front & Rear Wheels */}
      <group ref={frontWheelRef} position={[0, 0.6, -1.12]}>
        <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.46, 0.14, 12, 28]} />
          <meshStandardMaterial color="#111113" roughness={0.85} metalness={0.15} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.34, 0.035, 8, 24]} />
          <meshStandardMaterial color="#c93b44" metalness={0.5} roughness={0.28} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.11, 0.24, 12]} />
          <meshStandardMaterial color="#1e1e22" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      <group ref={rearWheelRef} position={[0, 0.6, 1.02]}>
        <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.46, 0.14, 12, 28]} />
          <meshStandardMaterial color="#111113" roughness={0.85} metalness={0.15} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.34, 0.035, 8, 24]} />
          <meshStandardMaterial color="#c93b44" metalness={0.5} roughness={0.28} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.11, 0.24, 12]} />
          <meshStandardMaterial color="#1e1e22" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* Chassis & Crimson Cowling */}
      <mesh position={[0, 0.94, 0.05]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.44, 0.4, 1.8]} />
        <meshStandardMaterial color="#1e1e22" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.16, -0.56]} rotation={[-Math.PI / 2 - 0.15, 0, 0]} castShadow>
        <coneGeometry args={[0.38, 1.15, 6]} />
        <meshStandardMaterial color="#c93b44" metalness={0.55} roughness={0.24} />
      </mesh>
      <mesh position={[0, 1.34, -0.6]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.86, 8]} />
        <meshStandardMaterial color="#1e1e22" metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Emissive Tail Light & Headlight (triggers subtle Bloom) */}
      <mesh position={[0, 1.04, 1.0]}>
        <boxGeometry args={[0.28, 0.07, 0.06]} />
        <meshBasicMaterial color={[2.2, 0.35, 0.4]} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.1, -1.14]}>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshBasicMaterial color={[2.4, 2.1, 1.65]} toneMapped={false} />
      </mesh>

      {/* Volumetric Headlight — soft gradient-alpha cones + SpotLight */}
      <mesh ref={beamMeshRef} position={[0, 0.95, -5.8]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[1.05, 8.5, 20, 1, true]} />
        <meshBasicMaterial
          ref={beamMatRef}
          alphaMap={beamFalloffTex}
          color="#fff4de"
          transparent
          opacity={0.14}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0, 0.95, -9.4]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[2.1, 14, 20, 1, true]} />
        <meshBasicMaterial
          alphaMap={beamFalloffTex}
          color="#ffe6bc"
          transparent
          opacity={0.055}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <primitive object={spotTarget} position={[0, 0.3, -16]} />
      <spotLight
        ref={spotLightRef}
        target={spotTarget}
        position={[0, 1.2, -1.1]}
        color="#ffe4bf"
        intensity={4.5}
        distance={48}
        angle={Math.PI / 5.5}
        penumbra={0.9}
        decay={1.4}
      />

      {/* Subtle red tail-light reflection on wet asphalt */}
      <pointLight
        position={[0, 0.16, 1.25]}
        color="#ff2424"
        intensity={0.65}
        distance={2.2}
        decay={2.4}
      />

      {/* Rider + Flowing Scarf */}
      <mesh position={[0, 1.46, 0.12]} rotation={[0.55, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.56, 0.28]} />
        <meshStandardMaterial color="#1c1b20" roughness={0.65} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1.76, -0.14]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#1c1b20" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.75, -0.26]}>
        <boxGeometry args={[0.24, 0.07, 0.14]} />
        <meshBasicMaterial color="#ffd9b3" />
      </mesh>
      <mesh ref={scarfRef} position={[0, 1.56, 0.62]} rotation={[1.25, 0, 0]}>
        <planeGeometry args={[0.45, 0.95, 2, 4]} />
        <meshStandardMaterial
          color="#3b2429"
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
