import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GALLERY_ROOMS } from '../data/portfolioData';
import { galleryScrollState } from './architecturalMaterials';

interface CameraRigProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

const tempPos = new THREE.Vector3();
const tempTarget = new THREE.Vector3();
const currentLookAt = new THREE.Vector3(0, 1.8, -1.5);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Computes camera position and look-at target across the 3D Home Tour with deliberate,
 * realistic pacing:
 *   0.00 -> 0.36 : Smooth rightward walk along the hallway toward the next doorway
 *   0.36 -> 0.56 : Pause & approach the closed door while the handle turns down and door opens
 *   0.56 -> 0.86 : Step smoothly through the open doorway into the room
 *   0.86 -> 1.00 : Settle calmly inside the room
 */
function evaluateCameraPath(progress: number, isMobile: boolean) {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  const zBackOffset = isMobile ? 1.5 : 0;

  if (p <= 0.0001) {
    tempPos.set(0, 1.74, 8.8 + zBackOffset);
    tempTarget.set(0, 1.8, -1.5);
    return;
  }

  let idx = 1;
  while (idx < GALLERY_ROOMS.length - 1 && p > GALLERY_ROOMS[idx].stopProgress) {
    idx++;
  }

  const prevRoom = GALLERY_ROOMS[idx - 1];
  const nextRoom = GALLERY_ROOMS[idx];
  const segLen = Math.max(0.001, nextRoom.stopProgress - prevRoom.stopProgress);
  const t = THREE.MathUtils.clamp((p - prevRoom.stopProgress) / segLen, 0, 1);

  const [prevX, , prevDoorZ] = prevRoom.doorPosition;
  const [nextX, , nextDoorZ] = nextRoom.doorPosition;

  const prevBias =
    isMobile ? 0 : prevRoom.id === 'skills' ? -0.65 : prevRoom.id === 'home' ? 0 : -1.35;
  const nextBias = isMobile ? (nextRoom.id === 'skills' ? 1.35 : 0) : nextRoom.id === 'skills' ? -0.65 : -1.35;

  const startX = prevX + prevBias;
  const startZ = idx === 1 ? 8.8 + zBackOffset : prevDoorZ - 2.8 + zBackOffset * 0.5;
  const approachZ = nextDoorZ + 5.8 + zBackOffset * 0.6;
  const thresholdWaitZ = nextDoorZ + 3.4 + zBackOffset * 0.4;
  const roomZ =
    nextRoom.id === 'skills'
      ? nextDoorZ - 3.3 + zBackOffset * 0.6
      : nextDoorZ - 2.8 + zBackOffset * 0.5;

  if (t < 0.36) {
    // Phase 1: Slow rightward walk down the sunlit hallway toward Door idx
    const u = easeInOutCubic(t / 0.36);
    const x = THREE.MathUtils.lerp(startX, nextX, u);
    const z = THREE.MathUtils.lerp(startZ, approachZ, u);
    const y = 1.74 + Math.sin(u * Math.PI) * 0.08;
    tempPos.set(x, y, z);

    const lookX = THREE.MathUtils.lerp(startX, nextX, Math.min(1, u * 1.1));
    const lookZ = THREE.MathUtils.lerp(idx === 1 ? -1.5 : prevDoorZ - 4, nextDoorZ, u);
    tempTarget.set(lookX, 1.82, lookZ);
  } else if (t < 0.56) {
    // Phase 2: Deliberate pause/approach in front of Door idx as handle turns down & door swings open
    const u = easeInOutCubic((t - 0.36) / 0.2);
    const z = THREE.MathUtils.lerp(approachZ, thresholdWaitZ, u);
    tempPos.set(nextX, 1.74, z);
    tempTarget.set(nextX, 1.82, nextDoorZ - 1.5);
  } else if (t < 0.86) {
    // Phase 3: Step slowly through the open doorway into Room idx
    const u = easeInOutCubic((t - 0.56) / 0.3);
    const endX = nextX + nextBias * Math.max(0, (u - 0.45) / 0.55);
    const z = THREE.MathUtils.lerp(thresholdWaitZ, roomZ, u);
    tempPos.set(endX, 1.74, z);

    const lookDepth =
      nextRoom.id === 'contact'
        ? nextDoorZ - 12.5
        : nextRoom.id === 'skills'
        ? nextDoorZ - 10.0
        : nextDoorZ - 8.8;
    const targetOffset = nextRoom.id === 'skills' ? (isMobile ? 1.35 : 0.65) : isMobile ? 0.4 : 0.85;
    const lookX = nextX + targetOffset * Math.max(0, (u - 0.45) / 0.55);
    tempTarget.set(lookX, nextRoom.id === 'skills' ? 2.05 : 1.74, lookDepth);
  } else {
    // Phase 4: Calm architectural settle inside Room idx
    const u = (t - 0.86) / 0.14;
    const x = nextX + nextBias;
    const z = THREE.MathUtils.lerp(roomZ, roomZ - 0.16, u);
    tempPos.set(x, 1.74, z);
    const lookDepth =
      nextRoom.id === 'contact'
        ? nextDoorZ - 13.0
        : nextRoom.id === 'skills'
        ? nextDoorZ - 10.0
        : nextDoorZ - 9.0;
    const targetOffset = nextRoom.id === 'skills' ? (isMobile ? 1.35 : 0.65) : isMobile ? 0.4 : 0.85;
    tempTarget.set(nextX + targetOffset, nextRoom.id === 'skills' ? 2.05 : 1.74, lookDepth);
  }
}

export default function CameraRig({ reducedMotion, isMobile }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const initializedRef = useRef(false);
  const activeLightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    evaluateCameraPath(galleryScrollState.progress, isMobile);

    const parallaxX = reducedMotion || isMobile ? 0 : pointer.x * 0.22;
    const parallaxY = reducedMotion || isMobile ? 0 : pointer.y * 0.11;

    const desiredX = tempPos.x + parallaxX;
    const desiredY = tempPos.y + parallaxY;
    const desiredZ = tempPos.z;

    if (activeLightRef.current) {
      activeLightRef.current.position.set(
        tempTarget.x,
        4.2,
        tempTarget.z + 2.6
      );
    }

    if (!initializedRef.current || reducedMotion) {
      camera.position.set(desiredX, desiredY, desiredZ);
      currentLookAt.copy(tempTarget);
      camera.lookAt(currentLookAt);
      initializedRef.current = true;
      return;
    }

    // Gentle damping for natural home-tour walking momentum
    const dampSpeed = 4.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredX, dampSpeed, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredY, dampSpeed, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredZ, dampSpeed, delta);

    currentLookAt.x = THREE.MathUtils.damp(currentLookAt.x, tempTarget.x + parallaxX * 0.25, dampSpeed, delta);
    currentLookAt.y = THREE.MathUtils.damp(currentLookAt.y, tempTarget.y + parallaxY * 0.2, dampSpeed, delta);
    currentLookAt.z = THREE.MathUtils.damp(currentLookAt.z, tempTarget.z, dampSpeed, delta);

    camera.lookAt(currentLookAt);
  });

  return (
    <pointLight
      ref={activeLightRef}
      color="#FFE6B8"
      intensity={3.2}
      distance={16}
      decay={1.6}
    />
  );
}
