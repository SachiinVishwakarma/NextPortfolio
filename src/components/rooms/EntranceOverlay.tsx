import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import GlitchText from '../../Effects/GlitchText';

interface EntranceOverlayProps {
  onEnterGallery: () => void;
  onJumpContact: () => void;
  reducedMotion: boolean;
}

export default function EntranceOverlay({
  onEnterGallery,
  onJumpContact,
  reducedMotion,
}: EntranceOverlayProps) {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profileData.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  return (
    <motion.section
      aria-label="Home"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-20 flex flex-col justify-between pt-20 pb-5 px-4 sm:px-6 pointer-events-none"
    >
      {/* Centered Editorial Hero Composition */}
      <div className="mx-auto w-full max-w-4xl my-auto flex flex-col items-center text-center pointer-events-auto">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#FCFBF8]/92 backdrop-blur-md border border-[#231F1B]/10 shadow-sm mb-4 sm:mb-6">
          <span className="w-2 h-2 rounded-full bg-[#4A7C59]" />
          <span className="font-mono text-[11px] text-[#4A433B] tracking-widest uppercase font-semibold">
            Open to Opportunities
          </span>
          <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#231F1B]/20" />
          <span className="hidden sm:inline font-handwriting text-lg text-[#8B735B] font-bold leading-none">
            Ready to ship
          </span>
        </div>

        {/* Name & Dynamic Role Display with Hero-Only Glitch Hover Effect */}
        <div className="flex flex-col items-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3.5">
            <span className="font-handwriting text-3xl sm:text-4xl text-[#8B735B] -rotate-3 select-none font-bold">
              Hey, I'm
            </span>
            <h1 className="font-condensed font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl uppercase tracking-tight text-[#231F1B] leading-none cursor-pointer">
              <GlitchText text="Sachin" triggerOnHover={!reducedMotion} />
            </h1>
          </div>

          <div className="mt-2 px-4 py-1 rounded-2xl bg-[#ECE5D8]/80 border border-[#231F1B]/[0.08] cursor-pointer">
            <span className="font-condensed font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#231F1B] leading-none block">
              <GlitchText
                text={profileData.roles[roleIdx]}
                triggerOnHover={!reducedMotion}
              />
            </span>
          </div>
        </div>

        {/* Concise Intro Paragraph */}
        <p className="mt-5 max-w-2xl text-sm sm:text-base md:text-lg text-[#524B42] font-sans leading-relaxed text-balance">
          Full Stack Developer specializing in building high-performance web &amp; mobile applications with{' '}
          <span className="font-semibold text-[#231F1B]">
            React, Node.js, Express, MySQL, and .NET Core
          </span>
          . Focused on clean architecture, intuitive interfaces, and scalable engineering.
        </p>

        {/* Action Buttons Row with Hero-Only Glitch Hover Effect */}
        <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onEnterGallery}
            className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors duration-150"
          >
            <GlitchText text="Explore Work" triggerOnHover={!reducedMotion} />
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <a
            href={profileData.resumeUrl}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-[#FCFBF8]/95 hover:bg-[#ECE5D8] border border-[#231F1B]/12 text-[#231F1B] text-xs font-semibold uppercase tracking-wider shadow-sm transition-colors duration-150"
          >
            <Download className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
            <GlitchText text="Download CV" triggerOnHover={!reducedMotion} />
          </a>

          <button
            type="button"
            onClick={onJumpContact}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-[#FCFBF8]/65 hover:bg-[#FCFBF8] border border-[#231F1B]/10 text-[#524B42] hover:text-[#231F1B] font-mono text-xs uppercase tracking-widest transition-colors duration-150"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
            <GlitchText text="Get In Touch" triggerOnHover={!reducedMotion} />
          </button>
        </div>

        {/* Social Links Bar */}
        <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#231F1B]/10 flex items-center justify-center gap-2.5">
          {profileData.socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.label === 'Email' ? undefined : '_blank'}
                rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                title={social.label}
                className="w-10 h-10 rounded-full bg-[#FCFBF8]/95 hover:bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#524B42] hover:text-[#231F1B] shadow-sm transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="flex justify-center pointer-events-auto">
        <button
          type="button"
          onClick={onEnterGallery}
          aria-label="Scroll to explore"
          className="flex flex-col items-center gap-1 text-[#756C61] hover:text-[#231F1B] transition-colors group"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase font-semibold">
            Scroll
          </span>
          <ArrowDown
            className={`w-4 h-4 text-[#8B735B] ${
              reducedMotion ? '' : 'transition-transform duration-300 group-hover:translate-y-0.5'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </div>
    </motion.section>
  );
}
