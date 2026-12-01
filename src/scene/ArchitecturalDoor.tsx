import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { projectsData, RoomDefinition } from '../data/portfolioData';
import {
  galleryScrollState,
  getArchitecturalMaterials,
  getDoorPlaqueTexture,
  getProjectFrameTexture,
} from './architecturalMaterials';
import { ambientAudio } from '../utils/ambientAudio';
import TechWardrobeRack from './TechWardrobeRack';

interface ArchitecturalDoorProps {
  room: RoomDefinition;
  roomIndex: number;
  prevStop: number;
  onSelectRoom?: (index: number) => void;
}

function IndoorPlant({ position }: { position: [number, number, number] }) {
  const mats = useMemo(() => getArchitecturalMaterials(), []);
  return (
    <group position={position}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow material={mats.terracottaPot}>
        <cylinderGeometry args={[0.24, 0.18, 0.56, 18]} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow material={mats.walnutWood}>
        <cylinderGeometry args={[0.03, 0.045, 0.72, 10]} />
      </mesh>
      <mesh position={[0, 1.42, 0]} castShadow material={mats.foliageGreen}>
        <dodecahedronGeometry args={[0.38, 1]} />
      </mesh>
      <mesh position={[0.18, 1.24, 0.1]} castShadow material={mats.foliageGreen}>
        <dodecahedronGeometry args={[0.24, 1]} />
      </mesh>
    </group>
  );
}

function ProjectEasels() {
  const mats = useMemo(() => getArchitecturalMaterials(), []);
  const frameTextures = useMemo(
    () =>
      projectsData.map((p) =>
        getProjectFrameTexture(p.number, p.title, p.subtitle)
      ),
    []
  );

  return (
    <group position={[2.35, 0, -7.8]}>
      {frameTextures.map((tex, idx) => (
        <group
          key={idx}
          position={[(idx - 1.5) * 0.96, 0, idx % 2 === 0 ? 0.12 : -0.28]}
          rotation={[0, -0.24 + idx * 0.06, 0]}
        >
          {/* Walnut Display Pedestal */}
          <mesh position={[0, 0.55, 0]} castShadow receiveShadow material={mats.travertineTrim}>
            <boxGeometry args={[0.76, 1.1, 0.3]} />
          </mesh>
          {/* Slim Dark Gallery Frame */}
          <mesh position={[0, 1.66, 0]} castShadow material={mats.darkCharcoalMetal}>
            <boxGeometry args={[0.84, 1.06, 0.05]} />
          </mesh>
          {/* Project Artwork Print */}
          <mesh position={[0, 1.66, 0.032]}>
            <planeGeometry args={[0.75, 0.96]} />
            <meshStandardMaterial map={tex} roughness={0.45} metalness={0.05} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function RoomInteriorFurnishings({ roomId }: { roomId: RoomDefinition['id'] }) {
  const mats = useMemo(() => getArchitecturalMaterials(), []);

  switch (roomId) {
    case 'experience':
      return (
        <group>
          {/* Home Study Area Rug */}
          <mesh position={[2.35, 0.008, -7.7]} receiveShadow material={mats.wovenRug}>
            <boxGeometry args={[3.4, 0.016, 2.8]} />
          </mesh>
          {/* Executive Walnut Desk & Brass Desk Lamp */}
          <group position={[2.35, 0, -7.8]} rotation={[0, -0.22, 0]}>
            <mesh position={[0, 0.74, 0]} castShadow receiveShadow material={mats.walnutWood}>
              <boxGeometry args={[2.1, 0.08, 0.88]} />
            </mesh>
            <mesh position={[-0.85, 0.36, 0]} castShadow material={mats.darkCharcoalMetal}>
              <boxGeometry args={[0.08, 0.72, 0.72]} />
            </mesh>
            <mesh position={[0.85, 0.36, 0]} castShadow material={mats.darkCharcoalMetal}>
              <boxGeometry args={[0.08, 0.72, 0.72]} />
            </mesh>
            {/* Minimalist Laptop / Monitor */}
            <mesh position={[0, 1.02, -0.15]} castShadow material={mats.darkCharcoalMetal}>
              <boxGeometry args={[0.66, 0.42, 0.03]} />
            </mesh>
            <mesh position={[0, 0.81, -0.15]} material={mats.brushedBronze}>
              <boxGeometry args={[0.16, 0.06, 0.14]} />
            </mesh>
            {/* Brass Desk Lamp */}
            <mesh position={[0.72, 0.88, 0.1]} material={mats.brushedBronze}>
              <cylinderGeometry args={[0.04, 0.09, 0.2, 16]} />
            </mesh>
            <mesh position={[0.72, 1.06, 0.1]} material={mats.linenFabric}>
              <cylinderGeometry args={[0.13, 0.18, 0.18, 18]} />
            </mesh>
          </group>
          <IndoorPlant position={[4.25, 0, -8.5]} />
        </group>
      );

    case 'projects':
      return (
        <group>
          <mesh position={[2.35, 0.008, -7.8]} receiveShadow material={mats.wovenRug}>
            <boxGeometry args={[3.6, 0.016, 2.8]} />
          </mesh>
          <ProjectEasels />
          <IndoorPlant position={[4.45, 0, -8.5]} />
        </group>
      );

    case 'skills':
      return (
        <group>
          {/* Wall-Mounted 3D Floating Tech Stack Shelves */}
          <TechWardrobeRack />
          <IndoorPlant position={[3.8, 0, -9.2]} />
        </group>
      );

    case 'about':
      return (
        <group>
          <mesh position={[2.35, 0.008, -7.7]} receiveShadow material={mats.wovenRug}>
            <boxGeometry args={[3.5, 0.016, 2.8]} />
          </mesh>
          {/* Living Lounge Linen Sofa & Walnut Coffee Table */}
          <group position={[2.35, 0, -7.8]} rotation={[0, -0.24, 0]}>
            {/* Sofa Base & Cushion */}
            <mesh position={[0, 0.22, -0.45]} castShadow receiveShadow material={mats.walnutWood}>
              <boxGeometry args={[2.25, 0.18, 0.85]} />
            </mesh>
            <mesh position={[0, 0.42, -0.45]} castShadow receiveShadow material={mats.linenFabric}>
              <boxGeometry args={[2.18, 0.24, 0.8]} />
            </mesh>
            <mesh position={[0, 0.68, -0.78]} castShadow receiveShadow material={mats.linenFabric}>
              <boxGeometry args={[2.18, 0.48, 0.18]} />
            </mesh>
            {/* Coffee Table */}
            <mesh position={[0, 0.36, 0.65]} castShadow receiveShadow material={mats.travertineTrim}>
              <cylinderGeometry args={[0.62, 0.56, 0.08, 28]} />
            </mesh>
            <mesh position={[0, 0.18, 0.65]} castShadow material={mats.walnutWood}>
              <cylinderGeometry args={[0.24, 0.28, 0.36, 20]} />
            </mesh>
          </group>
          <IndoorPlant position={[4.25, 0, -8.5]} />
        </group>
      );

    case 'education':
      return (
        <group>
          <mesh position={[2.35, 0.008, -7.7]} receiveShadow material={mats.wovenRug}>
            <boxGeometry args={[3.4, 0.016, 2.7]} />
          </mesh>
          {/* Home Library Walnut Bookcase + Ascending Milestone Plinths */}
          <group position={[2.45, 0, -8.0]} rotation={[0, -0.22, 0]}>
            <mesh position={[0, 1.5, 0]} castShadow receiveShadow material={mats.walnutWood}>
              <boxGeometry args={[2.4, 3.0, 0.46]} />
            </mesh>
            {[0.65, 1.35, 2.05, 2.7].map((sy, idx) => (
              <group key={idx} position={[0, sy, 0.06]}>
                <mesh material={mats.lightOakWood}>
                  <boxGeometry args={[2.24, 0.05, 0.38]} />
                </mesh>
                {/* Hardcover Volumes */}
                {[-0.75, -0.5, -0.25, 0.2, 0.45, 0.72].map((bx, bIdx) => (
                  <mesh
                    key={bIdx}
                    position={[bx, 0.18, 0]}
                    material={bIdx % 2 === 0 ? mats.travertineTrim : mats.brushedBronze}
                  >
                    <boxGeometry args={[0.14, 0.28 + (bIdx % 3) * 0.04, 0.24]} />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
          <IndoorPlant position={[4.3, 0, -7.5]} />
        </group>
      );

    case 'services':
      return (
        <group>
          <mesh position={[2.35, 0.008, -7.7]} receiveShadow material={mats.wovenRug}>
            <boxGeometry args={[3.4, 0.016, 2.6]} />
          </mesh>
          {/* Atelier Studio Drafting Table & Precision Architectural Maquette */}
          <group position={[2.35, 0, -7.8]} rotation={[0, -0.2, 0]}>
            <mesh position={[0, 0.82, 0]} castShadow receiveShadow material={mats.travertineTrim}>
              <boxGeometry args={[1.9, 0.1, 1.05]} />
            </mesh>
            <mesh position={[-0.7, 0.4, 0]} castShadow material={mats.walnutWood}>
              <boxGeometry args={[0.18, 0.8, 0.82]} />
            </mesh>
            <mesh position={[0.7, 0.4, 0]} castShadow material={mats.walnutWood}>
              <boxGeometry args={[0.18, 0.8, 0.82]} />
            </mesh>
            {/* Geometric Bronze Sculpture Maquette on Table */}
            <mesh position={[0, 1.25, 0]} rotation={[0.3, Math.PI / 4, 0.2]} castShadow material={mats.brushedBronze}>
              <octahedronGeometry args={[0.36, 0]} />
            </mesh>
          </group>
          <IndoorPlant position={[4.2, 0, -8.5]} />
        </group>
      );

    case 'contact':
      return (
        <group>
          {/* Sunlit Patio Glass Portal Opening Outward */}
          <group position={[2.2, 0, -8.4]}>
            <mesh position={[-1.9, 2.2, 0]} castShadow receiveShadow material={mats.travertineTrim}>
              <boxGeometry args={[0.55, 4.4, 0.55]} />
            </mesh>
            <mesh position={[1.9, 2.2, 0]} castShadow receiveShadow material={mats.travertineTrim}>
              <boxGeometry args={[0.55, 4.4, 0.55]} />
            </mesh>
            <mesh position={[0, 4.45, 0]} castShadow receiveShadow material={mats.travertineTrim}>
              <boxGeometry args={[4.4, 0.5, 0.55]} />
            </mesh>
            <mesh position={[0, 2.2, 0.1]} material={mats.sunbeamMaterial}>
              <planeGeometry args={[3.2, 4.1]} />
            </mesh>
          </group>
          <IndoorPlant position={[4.4, 0, -7.5]} />
        </group>
      );

    default:
      return null;
  }
}

export default function ArchitecturalDoor({
  room,
  roomIndex,
  prevStop,
  onSelectRoom,
}: ArchitecturalDoorProps) {
  const mats = useMemo(() => getArchitecturalMaterials(), []);
  const plaqueTexture = useMemo(
    () => getDoorPlaqueTexture(room.doorNumber, room.label),
    [room.doorNumber, room.label]
  );

  const doorPivotRef = useRef<THREE.Group>(null);
  const handleRef = useRef<THREE.Group>(null);
  const openProgressRef = useRef(0);
  const handleDownRef = useRef(0);
  const isDoorOpenSoundStateRef = useRef(false);

  const doorWidth = 2.3;
  const doorHeight = 3.55;
  const wallHeight = 5.2;

  const triggerDoorClick = () => {
    galleryScrollState.clickedDoorIndex = roomIndex;
    galleryScrollState.clickedDoorTimestamp = performance.now();
    onSelectRoom?.(roomIndex);
  };

  useFrame((_, delta) => {
    const p = galleryScrollState.progress;
    const segLen = Math.max(0.01, room.stopProgress - prevStop);
    const localT = (p - prevStop) / segLen;
    const isHovered = galleryScrollState.hoveredDoorIndex === roomIndex;
    const isRecentlyClicked =
      galleryScrollState.clickedDoorIndex === roomIndex &&
      performance.now() - galleryScrollState.clickedDoorTimestamp < 1600;

    let targetOpen = 0;
    if (localT >= 0.3 && localT <= 1.25) {
      const ramp = THREE.MathUtils.clamp((localT - 0.3) / 0.38, 0, 1);
      targetOpen = 1 - Math.pow(1 - ramp, 3);
    } else if (isRecentlyClicked) {
      targetOpen = 1;
    } else if (isHovered) {
      targetOpen = 0.08;
    }

    let targetHandleDown = 0;
    if (isRecentlyClicked || (localT >= 0.24 && localT <= 0.56)) {
      targetHandleDown = 0.52;
    } else if (isHovered) {
      targetHandleDown = 0.24;
    }

    openProgressRef.current = THREE.MathUtils.damp(
      openProgressRef.current,
      targetOpen,
      5.5,
      delta
    );

    handleDownRef.current = THREE.MathUtils.damp(
      handleDownRef.current,
      targetHandleDown,
      12,
      delta
    );

    if (doorPivotRef.current) {
      doorPivotRef.current.rotation.y = -openProgressRef.current * 1.66;
    }

    // Trigger realistic door open / close audio when crossing threshold
    if (!isDoorOpenSoundStateRef.current && targetOpen > 0.25) {
      isDoorOpenSoundStateRef.current = true;
      ambientAudio.playDoorOpen();
    } else if (isDoorOpenSoundStateRef.current && targetOpen < 0.05) {
      isDoorOpenSoundStateRef.current = false;
      ambientAudio.playDoorClose();
    }

    if (handleRef.current) {
      handleRef.current.rotation.z = handleDownRef.current;
    }
  });

  return (
    <group position={room.doorPosition}>
      {/* Facade Walls Flanking the Doorway */}
      <mesh position={[-3.75, wallHeight / 2, 0]} castShadow receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[5.0, wallHeight, 0.45]} />
      </mesh>
      <mesh position={[3.75, wallHeight / 2, 0]} castShadow receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[5.0, wallHeight, 0.45]} />
      </mesh>
      <mesh position={[0, 4.45, 0]} castShadow receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[2.5, 1.5, 0.45]} />
      </mesh>

      {/* Baseboard Skirting Trim */}
      <mesh position={[-3.75, 0.09, 0.24]} receiveShadow material={mats.travertineDark}>
        <boxGeometry args={[5.0, 0.18, 0.04]} />
      </mesh>
      <mesh position={[3.75, 0.09, 0.24]} receiveShadow material={mats.travertineDark}>
        <boxGeometry args={[5.0, 0.18, 0.04]} />
      </mesh>

      {/* Stepped Limestone Portal Surround */}
      <mesh position={[-1.25, doorHeight / 2, 0.08]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[0.24, doorHeight, 0.58]} />
      </mesh>
      <mesh position={[1.25, doorHeight / 2, 0.08]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[0.24, doorHeight, 0.58]} />
      </mesh>
      <mesh position={[0, doorHeight + 0.15, 0.08]} castShadow receiveShadow material={mats.travertineTrim}>
        <boxGeometry args={[2.8, 0.3, 0.62]} />
      </mesh>
      <mesh position={[0, doorHeight - 0.01, 0.2]} material={mats.warmLightStrip}>
        <boxGeometry args={[2.1, 0.03, 0.06]} />
      </mesh>
      <mesh position={[0, doorHeight - 0.18, 0.27]} material={mats.lightHaloMaterial}>
        <planeGeometry args={[2.7, 0.9]} />
      </mesh>
      <mesh position={[0, 0.012, 0]} receiveShadow material={mats.brushedBronze}>
        <boxGeometry args={[2.4, 0.024, 0.54]} />
      </mesh>

      {/* Plaque Above Lintel */}
      <mesh
        position={[0, doorHeight + 0.68, 0.24]}
        onClick={(e) => {
          e.stopPropagation();
          triggerDoorClick();
        }}
        onPointerOver={() => {
          galleryScrollState.hoveredDoorIndex = roomIndex;
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          if (galleryScrollState.hoveredDoorIndex === roomIndex) {
            galleryScrollState.hoveredDoorIndex = -1;
          }
          document.body.style.cursor = 'auto';
        }}
      >
        <planeGeometry args={[1.6, 0.48]} />
        <meshStandardMaterial map={plaqueTexture} roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Hinged Solid Walnut Door Leaf */}
      <group ref={doorPivotRef} position={[-doorWidth / 2, 0, 0]}>
        <group
          position={[doorWidth / 2, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            triggerDoorClick();
          }}
          onPointerOver={() => {
            galleryScrollState.hoveredDoorIndex = roomIndex;
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            if (galleryScrollState.hoveredDoorIndex === roomIndex) {
              galleryScrollState.hoveredDoorIndex = -1;
            }
            document.body.style.cursor = 'auto';
          }}
        >
          {/* Sculpted Carved Wood & Stone S-Curve Door Leaf */}
          <mesh
            position={[0, doorHeight / 2, 0]}
            castShadow
            receiveShadow
            material={mats.sculptedDoorMaterial}
          >
            <boxGeometry args={[doorWidth - 0.04, doorHeight - 0.04, 0.12]} />
          </mesh>

          {/* Slim Matte Dark Perimeter Trim Matching Reference Door */}
          <mesh position={[-doorWidth / 2 + 0.04, doorHeight / 2, 0]} material={mats.darkCharcoalMetal}>
            <boxGeometry args={[0.04, doorHeight - 0.02, 0.13]} />
          </mesh>
          <mesh position={[doorWidth / 2 - 0.04, doorHeight / 2, 0]} material={mats.darkCharcoalMetal}>
            <boxGeometry args={[0.04, doorHeight - 0.02, 0.13]} />
          </mesh>

          {[0.55, 1.75, 3.0].map((hy, idx) => (
            <mesh key={idx} position={[-doorWidth / 2 + 0.02, hy, 0.06]} material={mats.darkCharcoalMetal}>
              <cylinderGeometry args={[0.022, 0.022, 0.15, 12]} />
            </mesh>
          ))}

          {/* Sleek Matte-Dark & Bronze Lever Handle + Keyhole Rosette */}
          <group position={[doorWidth / 2 - 0.2, 1.48, 0.075]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.darkCharcoalMetal}>
              <cylinderGeometry args={[0.04, 0.04, 0.018, 16]} />
            </mesh>
            <mesh position={[0, -0.14, 0.005]} rotation={[Math.PI / 2, 0, 0]} material={mats.darkCharcoalMetal}>
              <cylinderGeometry args={[0.036, 0.036, 0.02, 16]} />
            </mesh>
            <group ref={handleRef} position={[0, 0, 0.035]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.darkCharcoalMetal}>
                <cylinderGeometry args={[0.02, 0.02, 0.065, 14]} />
              </mesh>
              <mesh position={[-0.11, 0, 0.03]} rotation={[0, 0, Math.PI / 2]} material={mats.darkCharcoalMetal}>
                <cylinderGeometry args={[0.018, 0.016, 0.22, 14]} />
              </mesh>
              <mesh position={[-0.22, 0, 0.03]} material={mats.brushedBronze}>
                <sphereGeometry args={[0.02, 12, 12]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* --- ENCLOSED HOME ROOM ARCHITECTURE (WALLS, CEILING, BEAMS, WINDOWS) --- */}
      {/* Left Interior Wall + Baseboard */}
      <mesh position={[-6.0, wallHeight / 2, -5.4]} receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[0.4, wallHeight, 10.6]} />
      </mesh>
      <mesh position={[-5.78, 0.09, -5.4]} material={mats.travertineDark}>
        <boxGeometry args={[0.04, 0.18, 10.4]} />
      </mesh>

      {/* Right Window Wall (with Floor-to-Ceiling Sunlight Window Opening) */}
      <mesh position={[6.0, 0.55, -5.4]} receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[0.4, 1.1, 10.6]} />
      </mesh>
      <mesh position={[6.0, 4.75, -5.4]} receiveShadow material={mats.travertineWall}>
        <boxGeometry args={[0.4, 0.9, 10.6]} />
      </mesh>
      <mesh position={[6.0, 2.7, -5.4]} material={mats.windowGlass}>
        <boxGeometry args={[0.05, 3.2, 8.6]} />
      </mesh>
      {[-8.2, -5.4, -2.6].map((wz, idx) => (
        <mesh key={idx} position={[5.98, 2.7, wz]} material={mats.darkCharcoalMetal}>
          <boxGeometry args={[0.09, 3.25, 0.08]} />
        </mesh>
      ))}

      {/* --- LUXURY ARCHITECTURAL WALL-WASH SCONCES & LIGHTING --- */}
      {/* Flanking Doorway Bi-Directional V-Shape Wall Sconces */}
      {[-2.35, 2.35].map((sx, idx) => (
        <group key={idx} position={[sx, 2.65, 0.25]}>
          <mesh material={mats.brushedBronze}>
            <boxGeometry args={[0.1, 0.24, 0.06]} />
          </mesh>
          <mesh position={[0, 0.12, 0.02]} material={mats.warmLightStrip}>
            <boxGeometry args={[0.09, 0.025, 0.045]} />
          </mesh>
          <mesh position={[0, -0.12, 0.02]} material={mats.warmLightStrip}>
            <boxGeometry args={[0.09, 0.025, 0.045]} />
          </mesh>
          {/* Upward V-Beam */}
          <mesh position={[0, 1.05, 0.01]} rotation={[0, 0, Math.PI]} material={mats.wallWashMaterial}>
            <planeGeometry args={[1.9, 1.9]} />
          </mesh>
          {/* Downward V-Beam */}
          <mesh position={[0, -1.05, 0.01]} material={mats.wallWashMaterial}>
            <planeGeometry args={[1.9, 1.9]} />
          </mesh>
        </group>
      ))}

      {/* Back Exhibition Wall + Baseboard (except final Contact terrace opens to daylight) */}
      {room.id !== 'contact' && (
        <>
          <mesh position={[0, wallHeight / 2, -10.5]} receiveShadow material={mats.travertineWall}>
            <boxGeometry args={[12.4, wallHeight, 0.4]} />
          </mesh>
          <mesh position={[0, 0.09, -10.28]} material={mats.travertineDark}>
            <boxGeometry args={[12.0, 0.18, 0.04]} />
          </mesh>
          {/* Warm Wood-Slat Accent Panel on Back Wall (omitted in Tech Stack room so walnut cubes mount directly onto #F2E8CF wall) */}
          {room.id !== 'skills' && (
            <mesh position={[2.6, 2.5, -10.26]} material={mats.lightOakWood}>
              <boxGeometry args={[3.8, 4.2, 0.05]} />
            </mesh>
          )}
          {/* Gallery V-Shape Wall-Wash Picture Lights along Back Wall (Tech Stack room renders its own centered over the walnut cubes) */}
          {room.id !== 'skills' &&
            [-2.4, 0.4, 2.6, 4.2].map((lx, idx) => (
              <group key={idx} position={[lx, 4.5, -10.2]}>
                <mesh material={mats.brushedBronze}>
                  <boxGeometry args={[0.36, 0.045, 0.12]} />
                </mesh>
                <mesh position={[0, -0.025, 0.03]} material={mats.warmLightStrip}>
                  <boxGeometry args={[0.3, 0.025, 0.055]} />
                </mesh>
                <mesh position={[0, -1.45, -0.01]} material={mats.wallWashMaterial}>
                  <planeGeometry args={[2.4, 3.0]} />
                </mesh>
              </group>
            ))}
        </>
      )}

      {/* Room Ceiling + Oak Timber Beams + Warm Cove Lighting */}
      <mesh position={[0, wallHeight, -5.3]} receiveShadow material={mats.ceilingPlaster}>
        <boxGeometry args={[12.4, 0.24, 10.8]} />
      </mesh>
      {[-2.8, -5.3, -7.8].map((bz, idx) => (
        <mesh key={idx} position={[0, wallHeight - 0.18, bz]} material={mats.lightOakWood}>
          <boxGeometry args={[11.8, 0.16, 0.2]} />
        </mesh>
      ))}
      <mesh position={[2.2, wallHeight - 0.22, -5.2]} material={mats.warmLightStrip}>
        <boxGeometry args={[3.8, 0.035, 0.16]} />
      </mesh>
      <mesh position={[2.2, wallHeight - 0.26, -5.2]} rotation={[Math.PI / 2, 0, 0]} material={mats.lightHaloMaterial}>
        <planeGeometry args={[4.8, 2.2]} />
      </mesh>

      {/* Room Home-Tour Interior Furnishings / Wardrobe Rack */}
      <RoomInteriorFurnishings roomId={room.id} />
    </group>
  );
}
