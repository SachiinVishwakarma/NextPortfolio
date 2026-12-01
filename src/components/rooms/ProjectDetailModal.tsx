import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Download, ExternalLink, Github, Layers, X } from 'lucide-react';
import { ProjectItem } from '../../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#231F1B]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#FAF7F1] border border-[#231F1B]/12 p-6 sm:p-8 shadow-2xl text-[#231F1B]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-[#ECE5D8] hover:bg-[#DED4C3] text-[#231F1B] flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2.5 pr-12">
              <span className="px-2.5 py-1 rounded-lg bg-[#ECE5D8] font-mono text-xs text-[#6F5A45] tabular-nums">
                {project.number}
              </span>
              <span className="font-mono text-xs text-[#756C61]">
                {project.subtitle}
              </span>
            </div>

            <h3 className="font-condensed font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#231F1B] mt-2">
              {project.title}
            </h3>

            <div className="w-full h-56 sm:h-68 rounded-2xl overflow-hidden my-5 bg-[#ECE5D8] border border-[#231F1B]/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#8B735B]">
                <Layers className="w-4 h-4" strokeWidth={1.5} />
                <span>Architecture & Overview</span>
              </div>
              <p className="text-sm sm:text-base text-[#524B42] leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <h4 className="font-mono text-xs text-[#8B735B]">
                Key Technical Capabilities
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FCFBF8] border border-[#231F1B]/[0.08] text-xs text-[#4A433B]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#8B735B] shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#231F1B]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-[#ECE5D8]/70 font-mono text-xs text-[#524B42]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                {project.download ? (
                  <a
                    href={project.download}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium transition-colors"
                  >
                    <Download className="w-4 h-4" strokeWidth={1.5} />
                    <span>Download APK</span>
                  </a>
                ) : (
                  <>
                    {project.demo && project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium transition-colors"
                      >
                        <span>Open Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FCFBF8] hover:bg-[#ECE5D8] border border-[#231F1B]/12 text-[#231F1B] text-xs font-medium transition-colors"
                      >
                        <Github className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
