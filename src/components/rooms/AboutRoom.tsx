import { BookOpen, Coffee, Compass, Headphones, MapPin, Target, Zap } from 'lucide-react';
import { aboutData, profileData } from '../../data/portfolioData';
import RoomStage from './RoomStage';

interface AboutRoomProps {
  onNextRoom: () => void;
}

export default function AboutRoom({ onNextRoom }: AboutRoomProps) {
  return (
    <RoomStage
      roomIndex={1}
      eyebrow="Personal Profile"
      title="About Me"
      onNextRoom={onNextRoom}
      maxWidthClass="max-w-[780px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* Primary Story Card */}
        <div className="lg:col-span-7 gallery-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-xs text-[#8B735B]">My Story</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#756C61]">
                <MapPin className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                {profileData.location}
              </span>
            </div>

            <h3 className="font-condensed font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-[#231F1B] leading-snug">
              {aboutData.headline}
            </h3>

            <div className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#524B42] leading-relaxed">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#231F1B]/10 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#756C61]">
            <span>Focus:</span>
            {aboutData.passions.map((passion) => (
              <span
                key={passion}
                className="px-2 py-0.5 rounded-md bg-[#F5F1E8] border border-[#231F1B]/[0.08] text-[#231F1B]"
              >
                {passion}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side: Engineering Focus & Beyond The Code */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="gallery-card rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#6F5A45]">
                  <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <h4 className="font-condensed font-bold text-lg uppercase tracking-wide text-[#231F1B]">
                  {aboutData.engineeringFocus.title}
                </h4>
              </div>
              <p className="text-xs text-[#524B42] leading-relaxed">
                {aboutData.engineeringFocus.detail}
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-[#F5F1E8] border border-[#231F1B]/[0.08] flex items-center gap-2.5">
              <Zap className="w-4 h-4 text-[#8B735B] shrink-0" strokeWidth={1.5} />
              <div>
                <div className="font-mono text-[10px] text-[#756C61]">Current Focus</div>
                <div className="text-xs font-medium text-[#231F1B]">
                  {aboutData.engineeringFocus.currentFocus}
                </div>
              </div>
            </div>
          </div>

          <div className="gallery-card rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#6F5A45]">
                  <Compass className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <h4 className="font-condensed font-bold text-lg uppercase tracking-wide text-[#231F1B]">
                  {aboutData.beyondCode.title}
                </h4>
              </div>
              <p className="text-xs text-[#524B42] leading-relaxed">
                {aboutData.beyondCode.detail}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5F1E8] border border-[#231F1B]/[0.08] font-mono text-[10px] text-[#524B42]">
                <Target className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                Strategy
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5F1E8] border border-[#231F1B]/[0.08] font-mono text-[10px] text-[#524B42]">
                <Coffee className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                Coffee
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5F1E8] border border-[#231F1B]/[0.08] font-mono text-[10px] text-[#524B42]">
                <Headphones className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                Lo-Fi
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Stats Strip */}
        <div className="lg:col-span-12 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {aboutData.stats.map((stat) => (
            <div key={stat.label} className="gallery-card rounded-xl p-3">
              <div className="font-condensed font-black text-2xl sm:text-3xl text-[#231F1B] tabular-nums leading-none">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-[#231F1B] mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-[#756C61]">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </RoomStage>
  );
}
