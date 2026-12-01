import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GALLERY_ROOMS } from '../../data/portfolioData';
import { galleryScrollState } from '../../scene/architecturalMaterials';

interface TechStackRoomProps {
  onNextRoom: () => void;
}

const categories = ['All', 'Frontend', 'Backend', 'Tools'] as const;

export default function TechStackRoom({ onNextRoom }: TechStackRoomProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>('All');
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const nextRoom = GALLERY_ROOMS[4];

  useEffect(() => {
    galleryScrollState.selectedTechCategory = activeCategory;
  }, [activeCategory]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (galleryScrollState.hoveredTechName !== hoveredTech) {
        setHoveredTech(galleryScrollState.hoveredTechName);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [hoveredTech]);

  return (
    <motion.section
      aria-label="Tech Stack Wall"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 top-[72px] lg:inset-x-auto lg:left-8 xl:left-12 lg:top-1/2 lg:-translate-y-1/2 z-20 lg:w-[272px] pointer-events-none"
    >
      {/* Left-Docked Compact Control Panel — leaves the zig-zag 3D wall cubes completely clear */}
      <div className="pointer-events-auto gallery-panel rounded-2xl p-3.5 sm:p-4 lg:p-5 flex flex-col gap-3">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#8B735B] tabular-nums">
            <span>Door 03</span>
            <span className="text-[#231F1B]/25">/</span>
            <span className="text-[#756C61]">Tech Stack Wall</span>
          </div>
          <h2 className="font-condensed text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#231F1B] leading-none mt-1">
            Technologies &amp; Tools
          </h2>
          <p className="hidden lg:block mt-2 text-xs text-[#524B42] leading-relaxed">
            Hover any walnut wall cube to inspect, or filter by stack layer.
          </p>
        </div>

        {/* Category Filter Highlighting Matching Cubes on the Wall */}
        <div className="flex flex-wrap lg:grid lg:grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#ECE5D8]/75 border border-[#231F1B]/[0.06]">
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#FCFBF8] text-[#231F1B] shadow-sm border border-[#231F1B]/[0.08]'
                    : 'text-[#756C61] hover:text-[#231F1B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {hoveredTech && (
          <div className="px-3 py-2 rounded-xl bg-[#FCFBF8] border border-[#231F1B]/10 font-mono text-[11px] text-[#231F1B]">
            {hoveredTech}
          </div>
        )}

        {nextRoom && (
          <button
            type="button"
            onClick={onNextRoom}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium transition-colors"
          >
            <span>Next: {nextRoom.shortLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </motion.section>
  );
}
