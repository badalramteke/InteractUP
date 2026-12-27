// Zero-dependency shared scroll state so App.jsx never pulls Three/R3F into initial bundle
export const story = {
  progress: 0,
  portrait: false,
  particles: 1.0,
  object: {
    position: { x: 2.15, y: 0.05, z: 0 },
    rotation: { x: 0.1, y: -0.3, z: 0 },
    scale: 1.0
  },
  accentHex: 0xff8a2b
};
