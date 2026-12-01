'use client';

import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  Bloom,
  ChromaticAberration,
  DepthOfField,
  EffectComposer,
  Noise,
  SMAA,
  ToneMapping,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import { POSTPROCESSING_CONFIG } from './sceneConfig';

interface PostEffectsProps {
  velocityRef: React.MutableRefObject<number>;
  isBoosted: boolean;
  isMobile: boolean;
}

export default function PostEffects({
  velocityRef,
  isBoosted,
  isMobile,
}: PostEffectsProps) {
  const chromaRef = useRef<THREE.Vector2>(
    POSTPROCESSING_CONFIG.chromaticAberration.baseOffset.clone()
  );

  useFrame(() => {
    const vel = Math.min(1.5, velocityRef.current);
    const boostAmt = isBoosted ? 0.55 : 0;
    const factor = Math.min(1, vel * 0.6 + boostAmt);
    chromaRef.current.lerpVectors(
      POSTPROCESSING_CONFIG.chromaticAberration.baseOffset,
      POSTPROCESSING_CONFIG.chromaticAberration.boostOffset,
      factor
    );
  });

  // Low-quality mobile fallback: skip DepthOfField & SMAA to keep 60fps
  if (isMobile) {
    return (
      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          intensity={POSTPROCESSING_CONFIG.bloom.intensity * 0.8}
          luminanceThreshold={POSTPROCESSING_CONFIG.bloom.luminanceThreshold}
          luminanceSmoothing={POSTPROCESSING_CONFIG.bloom.luminanceSmoothing}
        />
        <Vignette
          eskil={false}
          offset={POSTPROCESSING_CONFIG.vignette.offset}
          darkness={POSTPROCESSING_CONFIG.vignette.darkness}
        />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer multisampling={0}>
      <SMAA />
      <Bloom
        mipmapBlur
        intensity={POSTPROCESSING_CONFIG.bloom.intensity}
        luminanceThreshold={POSTPROCESSING_CONFIG.bloom.luminanceThreshold}
        luminanceSmoothing={POSTPROCESSING_CONFIG.bloom.luminanceSmoothing}
      />
      <DepthOfField
        focusDistance={POSTPROCESSING_CONFIG.dof.focusDistance}
        focalLength={POSTPROCESSING_CONFIG.dof.focalLength}
        bokehScale={POSTPROCESSING_CONFIG.dof.bokehScale}
      />
      <ChromaticAberration
        offset={chromaRef.current}
        radialModulation
        modulationOffset={0.45}
      />
      <Noise
        premultiply
        blendFunction={BlendFunction.SOFT_LIGHT}
        opacity={POSTPROCESSING_CONFIG.noise.opacity}
      />
      <Vignette
        eskil={false}
        offset={POSTPROCESSING_CONFIG.vignette.offset}
        darkness={POSTPROCESSING_CONFIG.vignette.darkness}
      />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}
