import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { skillsData, SkillItem } from '../data/portfolioData';
import {
  galleryScrollState,
  getArchitecturalMaterials,
  getTechLogoCutoutTextures,
} from './architecturalMaterials';

function WallCubeTechItem({
  skill,
  position,
}: {
  skill: SkillItem;
  position: [number, number, number];
}) {
  const mats = useMemo(() => getArchitecturalMaterials(), []);
  const { frontMap, depthMap, labelMap } = useMemo(
    () => getTechLogoCutoutTextures(skill.name, skill.icon, skill.color),
    [skill.name, skill.icon, skill.color]
  );
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const selectedCat = galleryScrollState.selectedTechCategory;
    const matchesCategory = selectedCat === 'All' || skill.category === selectedCat;

    const targetZ = hovered
      ? 0.16
      : selectedCat !== 'All' && matchesCategory
      ? 0.11
      : selectedCat !== 'All' && !matchesCategory
      ? -0.06
      : 0;

    const targetScale = hovered ? 1.12 : matchesCategory ? 1.0 : 0.86;

    groupRef.current.position.z = THREE.MathUtils.damp(
      groupRef.current.position.z,
      position[2] + targetZ,
      10,
      delta
    );
    const s = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 10, delta);
    groupRef.current.scale.set(s, s, s);
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        galleryScrollState.hoveredTechName = `${skill.name} · ${skill.category} (${skill.level})`;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        if (galleryScrollState.hoveredTechName?.startsWith(skill.name)) {
          galleryScrollState.hoveredTechName = null;
        }
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Solid Walnut Wall-Mounted Cube */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow material={mats.walnutWood}>
        <boxGeometry args={[0.38, 0.34, 0.3]} />
      </mesh>

      {/* Subtle Soft Shadow Backing Behind Anti-Aliased Logo (no brass stem) */}
      <mesh position={[0, 0.36, -0.004]}>
        <planeGeometry args={[0.34, 0.34]} />
        <meshBasicMaterial map={depthMap} transparent depthWrite={false} />
      </mesh>

      {/* Crisp Anti-Aliased High-DPI Brand-Colored Logo Directly Above the Walnut Cube */}
      <mesh position={[0, 0.36, 0.012]}>
        <planeGeometry args={[0.34, 0.34]} />
        <meshBasicMaterial map={frontMap} transparent depthWrite={false} />
      </mesh>

      {/* High-DPI Nameplate Mounted Cleanly on the Front Face of the Walnut Cube */}
      <mesh position={[0, 0, 0.153]}>
        <planeGeometry args={[0.32, 0.088]} />
        <meshBasicMaterial map={labelMap} />
      </mesh>
    </group>
  );
}

/**
 * Wall-mounted solid walnut cubic blocks arranged in a zig-zag constellation
 * directly on the #F2E8CF exhibition wall, with each 3D brand-colored tech logo
 * rising cleanly above its walnut cube.
 */
export default function TechWardrobeRack() {
  const mats = useMemo(() => getArchitecturalMaterials(), []);

  const cubePositions = useMemo(() => {
    const cols = 5;
    return skillsData.map((skill, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols); // 0..3

      // Staggered zig-zag horizontal and vertical offsets (never a rigid grid)
      const zigX = row % 2 === 0 ? -0.18 : 0.22;
      const zigY = col % 2 === 0 ? 0.18 : -0.18;
      const zigZ = ((col + row) % 2) * 0.04;

      const x = -2.3 + col * 1.18 + zigX;
      const y = 3.18 - row * 0.84 + zigY;
      const z = 0.06 + zigZ;

      return { skill, position: [x, y, z] as [number, number, number] };
    });
  }, []);

  return (
    <group position={[1.35, 0, -10.16]}>
      {/* Soft V-Shape Warm Architectural Wall-Wash Beams Across the #F2E8CF Wall */}
      {[-1.8, 0.2, 2.2].map((wx, idx) => (
        <group key={idx} position={[wx, 4.45, -0.1]}>
          <mesh material={mats.brushedBronze}>
            <boxGeometry args={[0.32, 0.04, 0.1]} />
          </mesh>
          <mesh position={[0, -0.022, 0.02]} material={mats.warmLightStrip}>
            <boxGeometry args={[0.26, 0.02, 0.04]} />
          </mesh>
          <mesh position={[0, -1.7, -0.01]} material={mats.wallWashMaterial}>
            <planeGeometry args={[2.4, 3.4]} />
          </mesh>
        </group>
      ))}

      {/* 20 Wall-Mounted Walnut Cubes in Zig-Zag Rhythm */}
      {cubePositions.map(({ skill, position }) => (
        <WallCubeTechItem key={skill.name} skill={skill} position={position} />
      ))}
    </group>
  );
}
