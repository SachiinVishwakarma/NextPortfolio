import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../../data/portfolioData';
import RoomStage from './RoomStage';

interface ServicesRoomProps {
  onNextRoom: () => void;
  onJumpContact: () => void;
}

export default function ServicesRoom({
  onNextRoom,
  onJumpContact,
}: ServicesRoomProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = servicesData[activeIdx] ?? servicesData[0];
  const ActiveIcon = activeService.icon;

  return (
    <RoomStage
      roomIndex={6}
      eyebrow="Capabilities & Offerings"
      title="Engineering Services"
      onNextRoom={onNextRoom}
      maxWidthClass="max-w-[680px]"
    >
      {/* Mobile / Tablet Selector */}
      <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 mb-2.5 border-b border-[#231F1B]/10">
        {servicesData.map((srv, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={srv.number}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] transition-colors ${
                active
                  ? 'bg-[#231F1B] text-[#FAF7F1]'
                  : 'bg-[#FCFBF8] text-[#524B42] border border-[#231F1B]/10'
              }`}
            >
              <span className="font-mono text-[10px] opacity-75 tabular-nums">
                {srv.number}
              </span>
              <span>{srv.tag}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left List */}
        <div className="hidden lg:flex lg:col-span-5 flex-col divide-y divide-[#231F1B]/10 border-y border-[#231F1B]/10">
          {servicesData.map((service, idx) => {
            const active = idx === activeIdx;
            const Icon = service.icon;
            return (
              <button
                key={service.number}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`flex items-center justify-between py-2.5 px-2.5 text-left transition-colors ${
                  active ? 'bg-[#ECE5D8]/80' : 'hover:bg-[#ECE5D8]/35'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] text-[#8B735B] tabular-nums shrink-0">
                    {service.number}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-[#6F5A45] shrink-0" strokeWidth={1.5} />
                  <span className="text-xs font-medium text-[#231F1B] truncate">
                    {service.tag}
                  </span>
                </div>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                    active ? 'opacity-100 text-[#231F1B]' : 'opacity-0'
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel — Compact & Unclipped */}
        <div className="lg:col-span-7 gallery-card rounded-2xl p-4 space-y-3">
          <div className="flex items-start gap-3 pb-2.5 border-b border-[#231F1B]/10">
            <div className="w-9 h-9 rounded-xl bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#6F5A45] shrink-0">
              <ActiveIcon className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[10px] text-[#8B735B]">
                {activeService.number} · {activeService.subtitle}
              </div>
              <h3 className="font-condensed font-black text-xl sm:text-2xl uppercase tracking-tight text-[#231F1B] leading-none mt-1">
                {activeService.title}
              </h3>
            </div>
          </div>

          <p className="text-xs text-[#524B42] leading-relaxed">
            {activeService.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {activeService.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-1.5 p-2 rounded-lg bg-[#F5F1E8] border border-[#231F1B]/[0.06] text-[11px] text-[#4A433B] leading-snug"
              >
                <CheckCircle2
                  className="w-3.5 h-3.5 text-[#8B735B] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-2.5 border-t border-[#231F1B]/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {activeService.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-md bg-[#F5F1E8] border border-[#231F1B]/[0.08] font-mono text-[10px] text-[#524B42]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={onJumpContact}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium transition-colors shrink-0"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </RoomStage>
  );
}
