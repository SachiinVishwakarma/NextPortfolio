import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { GALLERY_ROOMS, ProjectItem } from './data/portfolioData';
import { galleryScrollState } from './scene/architecturalMaterials';
import GalleryNav from './components/Navigation/GalleryNav';
import SplashScreen from './components/SplashScreen/SplashScreen';
import EntranceOverlay from './components/rooms/EntranceOverlay';
import ExperienceRoom from './components/rooms/ExperienceRoom';
import ProjectsRoom from './components/rooms/ProjectsRoom';
import TechStackRoom from './components/rooms/TechStackRoom';
import AboutRoom from './components/rooms/AboutRoom';
import EducationRoom from './components/rooms/EducationRoom';
import ServicesRoom from './components/rooms/ServicesRoom';
import ContactRoom from './components/rooms/ContactRoom';
import { ambientAudio } from './utils/ambientAudio';

const ArchitecturalCanvas = lazy(() => import('./scene/ArchitecturalCanvas'));
const ProjectDetailModal = lazy(() => import('./components/rooms/ProjectDetailModal'));

gsap.registerPlugin(ScrollTrigger);

function getNearestRoomIndex(progress: number): number {
  let nearestIdx = 0;
  let minDiff = Infinity;
  for (let i = 0; i < GALLERY_ROOMS.length; i++) {
    const diff = Math.abs(progress - GALLERY_ROOMS[i].stopProgress);
    if (diff < minDiff) {
      minDiff = diff;
      nearestIdx = i;
    }
  }
  return nearestIdx;
}

function getVisibleRoomIndex(progress: number): number | null {
  if (progress <= 0.032) return 0;
  if (progress >= 0.94) return GALLERY_ROOMS.length - 1;

  for (let i = 1; i < GALLERY_ROOMS.length - 1; i++) {
    if (Math.abs(progress - GALLERY_ROOMS[i].stopProgress) <= 0.056) {
      return i;
    }
  }
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [visibleRoomIndex, setVisibleRoomIndex] = useState<number | null>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const prevRoomRef = useRef(0);
  const programmaticTargetRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (loading || !scrollTrackRef.current) return;

    const lenis = new Lenis({
      duration: reducedMotion ? 0.01 : 1.65,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion,
      wheelMultiplier: 0.72,
      touchMultiplier: 1.1,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // Cancel programmatic jump lock if user manually wheels or touches
    const cancelProgrammaticTarget = () => {
      programmaticTargetRef.current = null;
    };
    window.addEventListener('wheel', cancelProgrammaticTarget, { passive: true });
    window.addEventListener('touchstart', cancelProgrammaticTarget, { passive: true });

    const trigger = ScrollTrigger.create({
      trigger: scrollTrackRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reducedMotion ? 0 : 0.12,
      onUpdate: (self) => {
        const p = self.progress;
        galleryScrollState.progress = p;
        galleryScrollState.velocity = self.getVelocity();

        const targetIdx = programmaticTargetRef.current;
        let nearest = getNearestRoomIndex(p);
        let visible = getVisibleRoomIndex(p);

        if (targetIdx !== null) {
          const targetStop = GALLERY_ROOMS[targetIdx].stopProgress;
          if (Math.abs(p - targetStop) <= 0.025) {
            programmaticTargetRef.current = null;
            nearest = targetIdx;
            visible = targetIdx;
          } else {
            // Suppress intermediate room cards while flying past hallways
            nearest = targetIdx;
            visible = null;
          }
        }

        galleryScrollState.activeRoomIndex = nearest;
        if (nearest !== prevRoomRef.current) {
          prevRoomRef.current = nearest;
          ambientAudio.playThresholdChime();
        }

        setScrollProgress(p);
        setActiveRoomIndex(nearest);
        setVisibleRoomIndex(visible);
      },
    });

    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener('wheel', cancelProgrammaticTarget);
      window.removeEventListener('touchstart', cancelProgrammaticTarget);
      trigger.kill();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loading, reducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  const navigateToRoom = useCallback(
    (roomIndex: number) => {
      const clamped = Math.max(0, Math.min(GALLERY_ROOMS.length - 1, roomIndex));
      const room = GALLERY_ROOMS[clamped];
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = room.stopProgress * maxScroll;

      programmaticTargetRef.current = clamped;
      setActiveRoomIndex(clamped);
      if (Math.abs(galleryScrollState.progress - room.stopProgress) > 0.025) {
        setVisibleRoomIndex(null);
      }

      const executeScroll = () => {
        if (lenisRef.current) {
          lenisRef.current.start();
          lenisRef.current.scrollTo(targetY, {
            duration: reducedMotion ? 0 : 2.35,
            onComplete: () => {
              programmaticTargetRef.current = null;
              setVisibleRoomIndex(clamped);
            },
          });
        } else {
          window.scrollTo({ top: targetY, behavior: reducedMotion ? 'auto' : 'smooth' });
          programmaticTargetRef.current = null;
          setVisibleRoomIndex(clamped);
        }
      };

      // When triggered from a direct 3D door/handle click, let the handle turn down & unlatch briefly first
      if (
        !reducedMotion &&
        performance.now() - galleryScrollState.clickedDoorTimestamp < 120
      ) {
        setTimeout(executeScroll, 320);
      } else {
        executeScroll();
      }
    },
    [reducedMotion]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        navigateToRoom(activeRoomIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        navigateToRoom(activeRoomIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRoomIndex, navigateToRoom, selectedProject]);

  const handleToggleSound = () => {
    const next = ambientAudio.toggle();
    setSoundEnabled(next);
  };

  const visibleRoomId =
    visibleRoomIndex !== null ? GALLERY_ROOMS[visibleRoomIndex]?.id ?? null : null;

  return (
    <>
      {loading && <SplashScreen onFinish={() => setLoading(false)} />}

      <div
        className={`relative transition-opacity duration-700 ${
          loading ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {/* Persistent 3D Architectural Gallery Canvas */}
        <Suspense fallback={<div className="fixed inset-0 bg-[#F2E8CF]" />}>
          <ArchitecturalCanvas
            reducedMotion={reducedMotion}
            onSelectRoom={navigateToRoom}
          />
        </Suspense>

        {/* Floating Minimal Navigation & Room Stepper */}
        <GalleryNav
          activeRoomIndex={activeRoomIndex}
          scrollProgress={scrollProgress}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onNavigateRoom={navigateToRoom}
        />

        {/* Subtle Corridor Transition Indicator when walking between doors */}
        {visibleRoomIndex === null && (
          <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <div className="gallery-panel rounded-xl px-3.5 py-1.5 font-mono text-[11px] text-[#6F5A45]">
              Approaching Door {GALLERY_ROOMS[activeRoomIndex]?.doorNumber} ·{' '}
              {GALLERY_ROOMS[activeRoomIndex]?.label}
            </div>
          </div>
        )}

        {/* Active Room Editorial Content Stages */}
        <AnimatePresence>
          {visibleRoomId === 'home' && (
            <EntranceOverlay
              key="room-home"
              reducedMotion={reducedMotion}
              onEnterGallery={() => {
                galleryScrollState.clickedDoorIndex = 0;
                galleryScrollState.clickedDoorTimestamp = performance.now();
                navigateToRoom(1);
              }}
              onJumpContact={() => navigateToRoom(GALLERY_ROOMS.length - 1)}
            />
          )}

          {visibleRoomId === 'about' && (
            <AboutRoom
              key="room-about"
              onNextRoom={() => navigateToRoom(2)}
            />
          )}

          {visibleRoomId === 'education' && (
            <EducationRoom
              key="room-education"
              onNextRoom={() => navigateToRoom(3)}
            />
          )}

          {visibleRoomId === 'skills' && (
            <TechStackRoom
              key="room-skills"
              onNextRoom={() => navigateToRoom(4)}
            />
          )}

          {visibleRoomId === 'experience' && (
            <ExperienceRoom
              key="room-experience"
              scrollProgress={scrollProgress}
              onNextRoom={() => navigateToRoom(5)}
            />
          )}

          {visibleRoomId === 'projects' && (
            <ProjectsRoom
              key="room-projects"
              onNextRoom={() => navigateToRoom(6)}
              onSelectProjectModal={(proj) => setSelectedProject(proj)}
            />
          )}

          {visibleRoomId === 'services' && (
            <ServicesRoom
              key="room-services"
              onNextRoom={() => navigateToRoom(7)}
              onJumpContact={() => navigateToRoom(7)}
            />
          )}

          {visibleRoomId === 'contact' && (
            <ContactRoom
              key="room-contact"
              onBackToEntrance={() => navigateToRoom(0)}
            />
          )}
        </AnimatePresence>

        {/* Project Case Study Modal */}
        <Suspense fallback={null}>
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>

        {/* Scroll Track Driving the 3D Camera & Doorway Animations */}
        <div
          ref={scrollTrackRef}
          aria-hidden="true"
          className="relative z-0 w-full pointer-events-none"
          style={{ height: '1400vh' }}
        >
          {GALLERY_ROOMS.map((room) => (
            <div
              key={room.id}
              id={room.id}
              className="w-full"
              style={{ height: '175vh' }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
