import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../../data/portfolioData';
import RoomStage from './RoomStage';

interface EducationRoomProps {
  onNextRoom: () => void;
}

export default function EducationRoom({ onNextRoom }: EducationRoomProps) {
  return (
    <RoomStage
      roomIndex={2}
      eyebrow="Academic Journey & Milestones"
      title="Education & Growth"
      onNextRoom={onNextRoom}
      maxWidthClass="max-w-[780px]"
    >
      <div className="space-y-3.5">
        {/* Academic Degree Card */}
        <div className="gallery-card rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#231F1B]/10">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#6F5A45] shrink-0">
                <GraduationCap className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-condensed font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-[#231F1B] leading-snug">
                  {educationData.degree}
                </h3>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#524B42]">
                  <span className="font-medium text-[#231F1B]">
                    {educationData.institution}
                  </span>
                  <span className="text-[#231F1B]/25">·</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[#756C61]">
                    <MapPin className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                    {educationData.location}
                  </span>
                </div>
              </div>
            </div>

            <span className="self-start md:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#ECE5D8]/75 font-mono text-xs text-[#524B42] tabular-nums shrink-0">
              <Calendar className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
              {educationData.period}
            </span>
          </div>

          <div className="pt-3">
            <div className="font-mono text-[10px] text-[#8B735B] mb-2">
              Core Computer Science Coursework
            </div>
            <div className="flex flex-wrap gap-1.5">
              {educationData.coursework.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-0.5 rounded-lg bg-[#F5F1E8] border border-[#231F1B]/[0.08] text-[11px] text-[#4A433B]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Architectural Timeline Milestones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {educationData.milestones.map((item) => (
            <div
              key={item.year}
              className="gallery-card rounded-2xl p-4 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-lg bg-[#231F1B] text-[#FAF7F1] font-mono text-[11px] tabular-nums">
                  {item.year}
                </span>
                <span className="font-mono text-[10px] text-[#8B735B]">
                  {item.stage}
                </span>
              </div>
              <h4 className="font-condensed font-bold text-lg uppercase tracking-tight text-[#231F1B] leading-snug">
                {item.title}
              </h4>
              <p className="text-xs text-[#524B42] leading-snug">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </RoomStage>
  );
}
