import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Volume2,
  VolumeX,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { GALLERY_ROOMS, profileData } from '../../data/portfolioData';

interface GalleryNavProps {
  activeRoomIndex: number;
  scrollProgress: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigateRoom: (index: number) => void;
}

export default function GalleryNav({
  activeRoomIndex,
  scrollProgress,
  soundEnabled,
  onToggleSound,
  onNavigateRoom,
}: GalleryNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentRoom = GALLERY_ROOMS[activeRoomIndex] ?? GALLERY_ROOMS[0];

  const handleSelect = (idx: number) => {
    setMobileOpen(false);
    onNavigateRoom(idx);
  };

  return (
    <>
      {/* Top Floating Rounded-Pill Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
        <nav
          aria-label="Portfolio navigation"
          className="mx-auto max-w-5xl pointer-events-auto bg-[#FCFBF8]/88 backdrop-blur-xl border border-[#231F1B]/10 shadow-[0_8px_30px_rgba(35,31,27,0.06)] rounded-full px-4 sm:px-6 py-2 flex items-center justify-between gap-3"
        >
          {/* Left Wordmark */}
          <button
            type="button"
            onClick={() => handleSelect(0)}
            className="flex flex-col text-left shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B735B] rounded-full px-1 py-0.5"
          >
            <span className="inline-flex items-center gap-1.5 font-condensed font-black text-2xl tracking-tight uppercase text-[#231F1B] leading-none">
              <span>{profileData.firstName}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B735B]" />
            </span>
            <span className="font-mono text-[9px] font-bold tracking-[0.28em] uppercase text-[#756C61] leading-none mt-1">
              Vishwakarma
            </span>
          </button>

          {/* Center Pill Nav Links: Home, About, Education, Stack, Experience, Projects, Services, Contact */}
          <div className="hidden lg:flex items-center gap-0.5 bg-[#ECE5D8]/75 p-1 rounded-full border border-[#231F1B]/[0.06]">
            {GALLERY_ROOMS.map((room, index) => {
              const isActive = index === activeRoomIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleSelect(index)}
                  className={`relative px-2.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B735B] ${
                    isActive
                      ? 'text-[#231F1B] font-semibold'
                      : 'text-[#756C61] hover:text-[#231F1B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeGalleryNav"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-[#FCFBF8] border border-[#231F1B]/[0.08] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{room.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Sound Toggle + Let's Talk Pill + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
              title={soundEnabled ? 'Ambient sound on' : 'Ambient sound off'}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B735B] ${
                soundEnabled
                  ? 'bg-[#231F1B] text-[#FAF7F1] border-[#231F1B]'
                  : 'bg-[#FCFBF8] text-[#524B42] border-[#231F1B]/10 hover:border-[#8B735B]/40'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              ) : (
                <VolumeX className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleSelect(GALLERY_ROOMS.length - 1)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-[11px] font-medium uppercase tracking-wider transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B735B]"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle gallery menu"
              className="lg:hidden w-8 h-8 rounded-full bg-[#FCFBF8] border border-[#231F1B]/10 flex items-center justify-center text-[#231F1B]"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-50 gallery-panel rounded-3xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {GALLERY_ROOMS.map((room, index) => {
                const isActive = index === activeRoomIndex;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => handleSelect(index)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-colors ${
                      isActive
                        ? 'bg-[#231F1B] text-[#FAF7F1]'
                        : 'bg-[#FCFBF8] text-[#231F1B] border border-[#231F1B]/[0.08] hover:border-[#8B735B]/40'
                    }`}
                  >
                    <span className="font-medium truncate">{room.shortLabel}</span>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-[#DED4C3]' : 'text-[#8B735B]'
                      }`}
                    >
                      {room.doorNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Left Subtle Doorway Stepper & Scroll Progress */}
      <div className="fixed bottom-5 left-4 sm:left-6 z-30 pointer-events-none">
        <div className="pointer-events-auto gallery-panel rounded-full px-3 py-1.5 flex items-center gap-2">
          <button
            type="button"
            disabled={activeRoomIndex === 0}
            onClick={() => onNavigateRoom(Math.max(0, activeRoomIndex - 1))}
            aria-label="Previous room"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#524B42] hover:bg-[#ECE5D8] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <div className="px-1.5 min-w-[130px] sm:min-w-[155px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-[#8B735B] tabular-nums leading-none">
                {currentRoom.doorNumber === '00'
                  ? 'Home'
                  : `Door ${currentRoom.doorNumber} / 0${GALLERY_ROOMS.length - 1}`}
              </span>
              <span className="font-mono text-[10px] text-[#756C61] tabular-nums leading-none">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
            <div className="text-xs font-medium text-[#231F1B] truncate mt-1 leading-none">
              {currentRoom.label}
            </div>
          </div>

          <button
            type="button"
            disabled={activeRoomIndex === GALLERY_ROOMS.length - 1}
            onClick={() =>
              onNavigateRoom(Math.min(GALLERY_ROOMS.length - 1, activeRoomIndex + 1))
            }
            aria-label="Next room"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#524B42] hover:bg-[#ECE5D8] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </>
  );
}
