import { useCallback } from 'react';
import { ParticlesProvider, Particles } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const PARTICLE_OPTIONS = {
  background: { color: { value: 'transparent' } },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: 'repulse' },
      resize: true,
    },
    modes: {
      repulse: { distance: 80, duration: 0.4 },
    },
  },
  particles: {
    color: { value: ['#00d4ff', '#0080ff', '#004d80'] },
    links: {
      color: '#00d4ff',
      distance: 130,
      enable: true,
      opacity: 0.12,
      width: 0.7,
    },
    move: {
      direction: 'none',
      enable: true,
      outModes: { default: 'bounce' },
      random: true,
      speed: 0.35,
      straight: false,
    },
    number: { density: { enable: true, area: 900 }, value: 100 },
    opacity: { value: { min: 0.1, max: 0.45 } },
    shape: { type: 'circle' },
    size: { value: { min: 1, max: 2.5 } },
  },
  detectRetina: true,
};

const CANVAS_STYLE = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  zIndex: 0,
  pointerEvents: 'none',
};

export default function ParticleField() {
  const init = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <ParticlesProvider init={init}>
      <Particles
        id="jarvis-particles"
        options={PARTICLE_OPTIONS}
        style={CANVAS_STYLE}
      />
    </ParticlesProvider>
  );
}
