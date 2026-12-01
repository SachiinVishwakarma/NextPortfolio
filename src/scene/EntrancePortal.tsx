import { useMemo } from 'react';
import { getArchitecturalMaterials } from './architecturalMaterials';

export default function EntrancePortal() {
  const mats = useMemo(() => getArchitecturalMaterials(), []);

  // Open sunlit architectural home atrium — no closed door on the Home view.
  // Scrolling down glides forward and right toward Door 01 (Experience).
  return (
    <group position={[0, 0, 1.5]}>
      {/* Flanking Architectural Columns framing the sunlit horizon */}
      <mesh position={[-5.2, 2.7, -1.5]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[0.7, 5.4, 0.7]} />
      </mesh>
      <mesh position={[5.2, 2.7, -1.5]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[0.7, 5.4, 0.7]} />
      </mesh>

      {/* Subtle Overhead Timber Coffered Beams */}
      <mesh position={[0, 5.3, -1.5]} receiveShadow material={mats.ceilingPlaster}>
        <boxGeometry args={[14, 0.25, 9.5]} />
      </mesh>
      {[1.5, -1.5, -4.5].map((bz, idx) => (
        <mesh key={idx} position={[0, 5.1, bz]} material={mats.lightOakWood}>
          <boxGeometry args={[13.2, 0.16, 0.22]} />
        </mesh>
      ))}

      {/* Right Sunlit Window Mullions + Warm Sunlight Shafts */}
      <mesh position={[6.5, 0.55, -1.5]} receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[0.38, 1.1, 9.2]} />
      </mesh>
      <mesh position={[6.5, 4.8, -1.5]} receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[0.38, 0.9, 9.2]} />
      </mesh>
      <mesh position={[6.5, 2.7, -1.5]} material={mats.windowGlass}>
        <boxGeometry args={[0.05, 3.2, 8.6]} />
      </mesh>
      <mesh position={[4.5, 2.3, -1.5]} rotation={[0, 0, 0.35]} material={mats.sunbeamMaterial}>
        <planeGeometry args={[4.4, 6.2]} />
      </mesh>
      <mesh position={[0, 5.14, -1.5]} material={mats.warmLightStrip}>
        <boxGeometry args={[6.4, 0.03, 0.16]} />
      </mesh>
      <mesh position={[0, 5.08, -1.5]} rotation={[Math.PI / 2, 0, 0]} material={mats.lightHaloMaterial}>
        <planeGeometry args={[7.4, 2.2]} />
      </mesh>

      {/* Low Architectural Plinths in peripheral corners */}
      <mesh position={[4.5, 0.4, -2.6]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
      </mesh>
      <mesh position={[-4.5, 0.4, -2.6]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
      </mesh>
    </group>
  );
}
