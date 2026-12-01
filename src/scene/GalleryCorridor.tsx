import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GALLERY_ROOMS } from '../data/portfolioData';
import { getArchitecturalMaterials } from './architecturalMaterials';

interface GalleryCorridorProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export default function GalleryCorridor({ reducedMotion, isMobile }: GalleryCorridorProps) {
  const mats = useMemo(() => getArchitecturalMaterials(), []);
  const pillarMeshRef = useRef<THREE.InstancedMesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const pillarPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = 0; i < GALLERY_ROOMS.length; i++) {
      const [x, , z] = GALLERY_ROOMS[i].doorPosition;
      positions.push([x + 6.5, 2.6, z + 3.2]);
      positions.push([x + 10.2, 2.6, z - 2.6]);
    }
    return positions;
  }, []);

  useEffect(() => {
    if (!pillarMeshRef.current) return;
    const dummy = new THREE.Object3D();
    pillarPositions.forEach(([x, y, z], idx) => {
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      pillarMeshRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    pillarMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [pillarPositions]);

  const dustCount = isMobile ? 40 : 80;
  const dustPositions = useMemo(() => {
    const arr = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const t = Math.random();
      const cx = t * 102 + (Math.random() - 0.5) * 14;
      const cz = 6 - t * 108 + (Math.random() - 0.5) * 14;
      const cy = 0.6 + Math.random() * 4.0;
      arr[i * 3] = cx;
      arr[i * 3 + 1] = cy;
      arr[i * 3 + 2] = cz;
    }
    return arr;
  }, [dustCount]);

  useFrame((state) => {
    if (reducedMotion || !dustRef.current) return;
    dustRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.1;
  });

  return (
    <group>
      {/* Continuous Travertine / Limestone Home Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[48, 0, -48]}
        receiveShadow
        material={mats.stoneFloor}
      >
        <planeGeometry args={[220, 220]} />
      </mesh>

      {/* Corridor Ceiling Canopy Connecting Rooms */}
      {GALLERY_ROOMS.slice(0, -1).map((room, i) => {
        const next = GALLERY_ROOMS[i + 1];
        const midX = (room.doorPosition[0] + next.doorPosition[0]) / 2 + 2.5;
        const midZ = (room.doorPosition[2] + next.doorPosition[2]) / 2;
        return (
          <group key={room.id} position={[midX, 0, midZ]}>
            <mesh position={[0, 5.2, 0]} receiveShadow material={mats.ceilingPlaster}>
              <boxGeometry args={[18, 0.24, 14]} />
            </mesh>
            {/* Sunlit Corridor Window Wall along the Outer Right Promenade */}
            <mesh position={[7.8, 0.55, 0]} material={mats.travertineWall}>
              <boxGeometry args={[0.35, 1.1, 14]} />
            </mesh>
            <mesh position={[7.8, 4.75, 0]} material={mats.travertineWall}>
              <boxGeometry args={[0.35, 0.9, 14]} />
            </mesh>
            <mesh position={[7.8, 2.7, 0]} material={mats.windowGlass}>
              <boxGeometry args={[0.05, 3.2, 13.4]} />
            </mesh>
          </group>
        );
      })}

      {/* Instanced Architectural Colonnade Pillars */}
      <instancedMesh
        ref={pillarMeshRef}
        args={[undefined, undefined, pillarPositions.length]}
        castShadow
        receiveShadow
        material={mats.travertineTrim}
      >
        <boxGeometry args={[0.58, 5.2, 0.58]} />
      </instancedMesh>

      {/* Subtle Warm Sunlit Dust Motes */}
      {!reducedMotion && (
        <points ref={dustRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={dustPositions}
              count={dustCount}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.042}
            color="#B59B7C"
            transparent
            opacity={0.32}
            sizeAttenuation
          />
        </points>
      )}
    </group>
  );
}
