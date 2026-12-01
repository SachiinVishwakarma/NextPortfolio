import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GALLERY_ROOMS } from '../../data/portfolioData';

interface RoomStageProps {
  roomIndex: number;
  title: string;
  eyebrow: string;
  subtitle?: string;
  children: ReactNode;
  onNextRoom?: () => void;
  maxWidthClass?: string;
}

export default function RoomStage({
  roomIndex,
  title,
  eyebrow,
  subtitle,
  children,
  onNextRoom,
  maxWidthClass = 'max-w-[760px]',
}: RoomStageProps) {
  const nextRoom = GALLERY_ROOMS[roomIndex + 1];

  return (
    <motion.section
      aria-label={title}
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-20 flex items-center justify-center lg:justify-start pt-[72px] pb-[72px] px-3 sm:px-6 lg:pl-12 xl:pl-16 pointer-events-none"
    >
      <div
        className={`w-full ${maxWidthClass} pointer-events-auto gallery-panel rounded-2xl sm:rounded-3xl p-4 sm:p-5 max-h-[calc(100svh-148px)] overflow-y-auto no-scrollbar`}
      >
        {/* Architectural Room Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 mb-3.5 border-b border-[#231F1B]/10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#8B735B] tabular-nums mb-0.5">
              <span>Door {GALLERY_ROOMS[roomIndex]?.doorNumber}</span>
              <span className="text-[#231F1B]/25">/</span>
              <span className="text-[#756C61] truncate">{eyebrow}</span>
            </div>
            <h2 className="font-condensed text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#231F1B] leading-none">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-[#524B42] max-w-xl leading-snug">
                {subtitle}
              </p>
            )}
          </div>

          {nextRoom && onNextRoom && (
            <button
              type="button"
              onClick={onNextRoom}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#ECE5D8]/85 hover:bg-[#ECE5D8] border border-[#231F1B]/10 text-xs font-medium text-[#231F1B] transition-colors shrink-0"
            >
              <span>Next: {nextRoom.shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
            </button>
          )}
        </div>

        {children}
      </div>
    </motion.section>
  );
}
