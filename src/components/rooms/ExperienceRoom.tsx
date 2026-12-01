import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { experiencesData, GALLERY_ROOMS } from '../../data/portfolioData';
import RoomStage from './RoomStage';

interface ExperienceRoomProps {
  scrollProgress: number;
  onNextRoom: () => void;
}

export default function ExperienceRoom({
  scrollProgress,
  onNextRoom,
}: ExperienceRoomProps) {
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  useEffect(() => {
    if (manualLock) return;
    const stop = GALLERY_ROOMS[4].stopProgress;
    const nextIdx = scrollProgress >= stop + 0.014 ? 1 : 0;
    setActiveExpIdx(nextIdx);
  }, [scrollProgress, manualLock]);

  const handleSelectRole = (idx: number) => {
    setManualLock(true);
    setActiveExpIdx(idx);
  };

  const exp = experiencesData[activeExpIdx] ?? experiencesData[0];
  const Icon = exp.icon;

  return (
    <RoomStage
      roomIndex={4}
      eyebrow="Career Progression"
      title="Experience"
      onNextRoom={onNextRoom}
      maxWidthClass="max-w-[660px]"
    >
      {/* Compact Role Selector Strip (01 then 02) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#ECE5D8]/75 border border-[#231F1B]/[0.06] max-w-full overflow-x-auto no-scrollbar">
          {experiencesData.map((item, idx) => {
            const active = idx === activeExpIdx;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => handleSelectRole(idx)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs transition-colors ${
                  active
                    ? 'bg-[#FCFBF8] text-[#231F1B] font-medium shadow-sm border border-[#231F1B]/[0.08]'
                    : 'text-[#756C61] hover:text-[#231F1B]'
                }`}
              >
                <span className="font-mono text-[10px] text-[#8B735B] tabular-nums">
                  {item.number}
                </span>
                <span>{item.role}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={activeExpIdx === 0}
            onClick={() => handleSelectRole(0)}
            aria-label="Previous experience role"
            className="w-7 h-7 rounded-lg bg-[#FCFBF8] border border-[#231F1B]/10 flex items-center justify-center text-[#524B42] hover:bg-[#ECE5D8] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <span className="font-mono text-[11px] text-[#756C61] tabular-nums px-1">
            0{activeExpIdx + 1}/0{experiencesData.length}
          </span>
          <button
            type="button"
            disabled={activeExpIdx === experiencesData.length - 1}
            onClick={() => handleSelectRole(1)}
            aria-label="Next experience role"
            className="w-7 h-7 rounded-lg bg-[#FCFBF8] border border-[#231F1B]/10 flex items-center justify-center text-[#524B42] hover:bg-[#ECE5D8] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Single Compact, Unclipped Experience Card */}
      <AnimatePresence mode="wait">
        <motion.article
          key={exp.number}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="gallery-card rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
        >
          {/* Top Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#231F1B]/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#6F5A45] shrink-0">
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="font-condensed font-extrabold text-base uppercase tracking-tight text-[#231F1B]">
                    {exp.company}
                  </span>
                  <span className="text-[#231F1B]/25">·</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#756C61]">
                    <MapPin className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                    {exp.location}
                  </span>
                </div>
                <h3 className="font-condensed font-black text-xl sm:text-2xl uppercase tracking-tight text-[#231F1B] leading-none mt-0.5">
                  {exp.role}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECE5D8]/75 text-[11px] font-mono text-[#524B42] tabular-nums">
                <Calendar className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                {exp.period}
              </span>
              {exp.isCurrent && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#E9F0EA] text-[#2F593D] text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4A7C59]" />
                  Active
                </span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#524B42] leading-snug">
            {exp.description}
          </p>

          {/* Key Highlights — Tight Grid so all 4 fit cleanly with zero clipping */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {exp.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 p-2.5 rounded-xl bg-[#F5F1E8] border border-[#231F1B]/[0.06] text-[11px] sm:text-xs text-[#4A433B] leading-snug"
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#8B735B] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack & Next Role Toggle */}
          <div className="pt-2.5 border-t border-[#231F1B]/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {exp.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-[#F5F1E8] border border-[#231F1B]/[0.08] font-mono text-[10px] text-[#524B42]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {activeExpIdx === 0 ? (
              <button
                type="button"
                onClick={() => handleSelectRole(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECE5D8] hover:bg-[#DED4C3] text-[11px] font-medium text-[#231F1B] transition-colors"
              >
                <span>Role 02: Node.js Intern</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSelectRole(0)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECE5D8] hover:bg-[#DED4C3] text-[11px] font-medium text-[#231F1B] transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
                <span>Back to Role 01</span>
              </button>
            )}
          </div>
        </motion.article>
      </AnimatePresence>
    </RoomStage>
  );
}
