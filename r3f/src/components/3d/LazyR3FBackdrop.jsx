import React from 'react';
import SceneShell from './SceneShell.jsx';
import ScrollStory from './ScrollStory.jsx';
import InteractUpSculpture from './InteractUpSculpture.jsx';
import ParticleField from './ParticleField.jsx';

export default function LazyR3FBackdrop({ preset, accentHex, isPaused, pulseSignal }) {
  return (
    <SceneShell preset={preset} rig={false} poster="/poster.svg" cameraPosition={[0, 0.35, 7.6]}>
      <ScrollStory accentHex={accentHex} />
      <InteractUpSculpture isPaused={isPaused} pulseSignal={pulseSignal} />
      <ParticleField count={4500} size={18} spread={1.8} preset={preset} />
    </SceneShell>
  );
}
