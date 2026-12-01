import * as THREE from 'three';

/**
 * ============================================================================
 * CLOUD PASS 3D JOURNEY — CENTRAL TUNING CONFIG
 * Edit fog, sky, particles, lighting, post-processing, and card scroll here.
 * ============================================================================
 */

export const FOG_CONFIG = {
  /** Horizon fog color — MUST match SKY_CONFIG.horizonColor for a seamless horizon */
  color: '#9590a3',
  /** Exponential fog density (0.012 = light mist, 0.018 = moody pass, 0.025 = heavy fog) */
  density: 0.0165,
};

export const SKY_CONFIG = {
  /** Sky dome radius (follows camera so edges are never reachable) */
  domeRadius: 500,
  /** Overcast zenith color */
  topColor: '#282936',
  /** Mid-sky overcast lavender-slate */
  midColor: '#5f6175',
  /** Horizon color — matched to FOG_CONFIG.color */
  horizonColor: '#9590a3',
  /** Subtle warm horizon glow direction */
  sunDir: [-0.45, 0.14, -0.88] as [number, number, number],
};

export const PARTICLE_CONFIG = {
  /** Desktop / mobile airborne dust mote counts (kept ~70% lower for realism) */
  desktopCount: 85,
  mobileCount: 32,
  /** Particle sprite size (world units) */
  desktopSize: 0.11,
  mobileSize: 0.09,
  /** Opacity (0.25 - 0.35 keeps motes subtle) */
  opacity: 0.3,
  /** Minimum height above terrain/road so particles never dot the ground */
  minHeightAboveGround: 2.2,
};

export const LIGHTING_CONFIG = {
  /** Low, soft overcast directional light with a hint of warm horizon glow */
  sunColor: '#e2dcd8',
  sunIntensity: 1.75,
  sunPosition: [-42, 18, -76] as [number, number, number],
  shadowMapSize: 1024,
  shadowBias: -0.00045,
  /** Hemisphere fill light (cool overcast sky -> damp mossy ground bounce) */
  hemiSkyColor: '#b3b8cb',
  hemiGroundColor: '#262f1c',
  hemiIntensity: 1.05,
  /** Rim light behind-left so the rider & crimson bike pop against dark wet asphalt */
  rimColor: '#cfd8eb',
  rimIntensity: 1.35,
  rimPosition: [-5, 4.5, 9] as [number, number, number],
};

export const AERIAL_PERSPECTIVE = {
  /** 4 parallax mountain/castle layers: progressively bluer, lighter, lower contrast */
  layerTints: ['#4d5566', '#616a7d', '#777f94', '#8b91a5'] as const,
  layerOpacities: [0.92, 0.82, 0.7, 0.54] as const,
};

export const SCROLL_CARD_CONFIG = {
  /** Total scroll wrapper height (CSS height class) */
  scrollHeightClass: 'h-[550vh]',
  /** Where Card 01 begins in normalized [0..1] scroll progress */
  firstCardStart: 0.04,
  /** Scroll distance between consecutive card starts */
  cardStep: 0.165,
  /** Total scroll span each card occupies across all 4 phases */
  cardSpan: 0.21,
  /** Easing power for Approach (power2.out) and Pass-by (power2.in) */
  approachEasePower: 2,
  passEasePower: 2,
};

export const POSTPROCESSING_CONFIG = {
  bloom: {
    intensity: 0.38,
    luminanceThreshold: 0.8,
    luminanceSmoothing: 0.35,
  },
  dof: {
    focusDistance: 0.018,
    focalLength: 0.03,
    bokehScale: 2.0,
  },
  vignette: {
    offset: 0.26,
    darkness: 0.5,
  },
  noise: {
    opacity: 0.028,
  },
  chromaticAberration: {
    baseOffset: new THREE.Vector2(0.0004, 0.0004),
    boostOffset: new THREE.Vector2(0.0012, 0.0008),
  },
};
