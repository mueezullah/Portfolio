/**
 * MOTION DESIGN TOKENS
 * Central configuration for easings, durations, and strengths across all animation layers.
 * Designed to feel like Linear, Vercel, and Apple products: subtle, restrained, 60fps.
 */

export const MOTION = {
  // Easings
  ease: {
    out: "expo.out",
    inOut: "power3.inOut",
    smooth: "power2.out",
    spring: "back.out(1.4)",
    linear: "none",
  },

  // Durations (in seconds)
  duration: {
    instant: 0.15,
    hover: 0.28,
    fast: 0.45,
    normal: 0.8,
    slow: 1.1,
    counter: 1.4,
  },

  // Staggers
  stagger: {
    fast: 0.03,
    normal: 0.06,
    cards: 0.08,
  },

  // Velocity-reactive marquee parameters
  marquee: {
    maxSkew: 6, // degrees
    velocityMultiplier: 0.003,
    dampening: 0.88,
  },

  // Cursor Proximity parameters
  proximity: {
    maxDistance: 220, // px threshold
    maxScale: 1.25, // letter scale at 0 distance
    maxTranslateY: -10, // px lift
  },

  // Rolling counter config
  counter: {
    staggerDelay: 0.08,
    duration: 1.2,
  },
} as const;

export type MotionConfig = typeof MOTION;
