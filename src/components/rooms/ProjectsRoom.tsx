import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { GALLERY_ROOMS, ProjectItem, projectsData } from '../../data/portfolioData';

interface ProjectsRoomProps {
  onNextRoom: () => void;
  onSelectProjectModal: (project: ProjectItem) => void;
}

export default function ProjectsRoom({
  onNextRoom,
  onSelectProjectModal,
}: ProjectsRoomProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const nextRoom = GALLERY_ROOMS[6];

  const activeProject = hoveredIdx !== null ? projectsData[hoveredIdx] : null;

  return (
    <motion.section
      aria-label="Featured Projects"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-20 flex items-center justify-center lg:justify-start pt-[74px] pb-[74px] px-4 sm:px-8 lg:pl-12 xl:pl-16 pointer-events-none"
    >
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        className="w-full max-w-6xl max-h-[calc(100svh-148px)] overflow-y-auto no-scrollbar flex flex-col lg:flex-row lg:items-center gap-6 pointer-events-none"
      >
        {/* Left: Big Typographic Project Titles (No outer card box) */}
        <div className="w-full lg:max-w-[540px] pointer-events-auto space-y-4">
          <div className="flex items-end justify-between gap-3 pb-3 border-b border-[#231F1B]/15">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#8B735B] tabular-nums">
                <span>Door 05</span>
                <span className="text-[#231F1B]/25">/</span>
                <span className="text-[#756C61]">Selected Works</span>
              </div>
              <h2 className="font-condensed font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#231F1B] leading-none mt-1">
                Projects
              </h2>
            </div>

            {nextRoom && (
              <button
                type="button"
                onClick={onNextRoom}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCFBF8]/90 hover:bg-[#ECE5D8] border border-[#231F1B]/12 text-xs font-medium text-[#231F1B] transition-colors shrink-0 shadow-sm"
              >
                <span>Next: {nextRoom.shortLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
              </button>
            )}
          </div>

          <div className="divide-y divide-[#231F1B]/12">
            {projectsData.map((project, idx) => {
              const isActive = hoveredIdx === idx;
              return (
                <div key={project.number} className="py-3 sm:py-4">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() =>
                      setHoveredIdx((prev) => (prev === idx ? null : idx))
                    }
                    className="group w-full text-left flex items-center justify-between gap-3 focus:outline-none"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors ${
                            isActive ? 'text-[#231F1B] font-semibold' : 'text-[#8B735B]'
                          }`}
                        >
                          {project.number}
                        </span>
                        <span className="font-mono text-[11px] text-[#756C61] truncate">
                          {project.subtitle}
                        </span>
                      </div>

                      <h3
                        className={`font-condensed font-black text-3xl sm:text-5xl uppercase tracking-tight leading-[0.98] mt-1 transition-all duration-200 ${
                          isActive
                            ? 'text-[#231F1B] translate-x-2'
                            : hoveredIdx !== null
                            ? 'text-[#231F1B]/45 group-hover:text-[#231F1B]'
                            : 'text-[#231F1B]/90 group-hover:text-[#231F1B]'
                        }`}
                      >
                        {project.title}
                      </h3>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'text-[#231F1B] translate-x-0.5 -translate-y-0.5 opacity-100'
                          : 'text-[#8B735B] opacity-40 group-hover:opacity-100'
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  {/* Mobile / Tablet Inline Expandable Details on Tap (< lg) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:hidden overflow-hidden mt-3"
                      >
                        <div className="gallery-panel rounded-2xl p-4 space-y-3">
                          <p className="text-xs text-[#524B42] leading-relaxed">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-md bg-[#ECE5D8]/80 font-mono text-[10px] text-[#524B42]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {project.download ? (
                              <a
                                href={project.download}
                                download
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#231F1B] text-[#FAF7F1] text-xs font-medium"
                              >
                                <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                                <span>APK</span>
                              </a>
                            ) : (
                              <>
                                {project.demo && project.demo !== '#' && (
                                  <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#231F1B] text-[#FAF7F1] text-xs font-medium"
                                  >
                                    <span>Live Demo</span>
                                    <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                                  </a>
                                )}
                                {project.github && (
                                  <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FCFBF8] border border-[#231F1B]/12 text-[#231F1B] text-xs font-medium"
                                  >
                                    <Github className="w-3 h-3" strokeWidth={1.5} />
                                    <span>Code</span>
                                  </a>
                                )}
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => onSelectProjectModal(project)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#ECE5D8] text-xs font-medium text-[#231F1B]"
                            >
                              <span>Case Study</span>
                              <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <p className="font-mono text-[11px] text-[#756C61]">
            <span className="hidden lg:inline">Hover any project title to inspect details</span>
            <span className="lg:hidden">Tap any project title to inspect details</span>
          </p>
        </div>

        {/* Right (Desktop): Hover-Revealed Project Details Panel */}
        <div className="hidden lg:block w-full max-w-[440px] pointer-events-none">
          <AnimatePresence mode="wait">
            {activeProject && (
              <motion.div
                key={activeProject.number}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto gallery-panel rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="relative h-44 w-full bg-[#ECE5D8] overflow-hidden">
                  {!imgErrors[activeProject.number] ? (
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [activeProject.number]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-[#6F5A45]">
                      <Layers className="w-6 h-6 mb-1" strokeWidth={1.5} />
                      <span className="font-condensed text-xl uppercase text-[#231F1B]">
                        {activeProject.title}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#231F1B]/75 via-[#231F1B]/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-[#FAF7F1]">
                    <div className="font-mono text-[10px] text-[#DED4C3]">
                      {activeProject.number} · {activeProject.subtitle}
                    </div>
                    <h4 className="font-condensed font-black text-2xl uppercase tracking-tight leading-none mt-0.5">
                      {activeProject.title}
                    </h4>
                  </div>
                </div>

                <div className="p-5 space-y-3.5">
                  <p className="text-xs sm:text-sm text-[#524B42] leading-relaxed">
                    {activeProject.description}
                  </p>

                  <div className="space-y-1.5">
                    {activeProject.features.slice(0, 2).map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs text-[#4A433B]"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#8B735B] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-[#F5F1E8] border border-[#231F1B]/[0.08] font-mono text-[10px] text-[#524B42]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#231F1B]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {activeProject.download ? (
                        <a
                          href={activeProject.download}
                          download
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium"
                        >
                          <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>Download APK</span>
                        </a>
                      ) : (
                        <>
                          {activeProject.demo && activeProject.demo !== '#' && (
                            <a
                              href={activeProject.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </a>
                          )}
                          {activeProject.github && (
                            <a
                              href={activeProject.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FCFBF8] hover:bg-[#ECE5D8] border border-[#231F1B]/12 text-[#231F1B] text-xs font-medium"
                            >
                              <Github className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
                              <span>Source</span>
                            </a>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProjectModal(activeProject)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#6F5A45] hover:text-[#231F1B] hover:bg-[#ECE5D8]/70"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
