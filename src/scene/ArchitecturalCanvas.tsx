import { Component, ReactNode, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { GALLERY_ROOMS } from '../data/portfolioData';
import ArchitecturalDoor from './ArchitecturalDoor';
import EntrancePortal from './EntrancePortal';
import GalleryCorridor from './GalleryCorridor';
import CameraRig from './CameraRig';

interface ArchitecturalCanvasProps {
  reducedMotion: boolean;
  onSelectRoom: (index: number) => void;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function WebGLFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 bg-[#F2E8CF] pointer-events-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at 65% 22%, rgba(255,250,235,0.95) 0%, rgba(242,232,207,0.98) 55%, rgba(226,212,180,1) 100%)',
      }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[#231F1B]/10" />
      <div className="mx-auto max-w-5xl h-full border-x border-[#231F1B]/[0.05]" />
    </div>
  );
}

function checkWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function ArchitecturalCanvas({
  reducedMotion,
  onSelectRoom,
}: ArchitecturalCanvasProps) {
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglSupported(checkWebGLAvailable());
    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  if (!webglSupported) {
    return <WebGLFallbackBackdrop />;
  }

  return (
    <CanvasErrorBoundary fallback={<WebGLFallbackBackdrop />}>
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 1.74, 8.8], fov: isMobile ? 54 : 44, near: 0.1, far: 90 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMappingExposure: 1.02,
          }}
        >
          <color attach="background" args={['#F2E8CF']} />
          <fog attach="fog" args={['#F2E8CF', 20, 56]} />

          <ambientLight intensity={0.72} color="#FFFBF0" />
          <hemisphereLight args={['#FFFDF6', '#D9CAA7', 0.9]} />

          <directionalLight
            position={[22, 34, 18]}
            intensity={1.65}
            color="#FFF4DC"
            castShadow={!isMobile}
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0004}
          />

          <directionalLight position={[-18, 14, -12]} intensity={0.5} color="#EFE4C9" />

          <Environment resolution={128}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#FFF9EE"
              position={[0, 8, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[16, 10, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              color="#F5EDE0"
              position={[10, 4, 0]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[10, 6, 1]}
            />
          </Environment>

          <CameraRig reducedMotion={reducedMotion} isMobile={isMobile} />

          <GalleryCorridor reducedMotion={reducedMotion} isMobile={isMobile} />
          <EntrancePortal />

          {GALLERY_ROOMS.slice(1).map((room, idx) => {
            const roomIndex = idx + 1;
            return (
              <ArchitecturalDoor
                key={room.id}
                room={room}
                roomIndex={roomIndex}
                prevStop={GALLERY_ROOMS[roomIndex - 1].stopProgress}
                onSelectRoom={onSelectRoom}
              />
            );
          })}
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
