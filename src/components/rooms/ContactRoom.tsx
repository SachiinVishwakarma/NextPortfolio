import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { contactIntents, profileData } from '../../data/portfolioData';
import RoomStage from './RoomStage';

interface ContactRoomProps {
  onBackToEntrance: () => void;
}

export default function ContactRoom({ onBackToEntrance }: ContactRoomProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setIstTime(formatter.format(new Date()));
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = (value: string, target: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value);
    if (target === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2200);
    }
  };

  const getMailtoHref = (subject: string, body: string) =>
    `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

  return (
    <RoomStage
      roomIndex={7}
      eyebrow="Final Destination"
      title="Let's build something enduring"
      maxWidthClass="max-w-[780px]"
    >
      <div className="space-y-3">
        {/* Primary Direct Mail & Live IST Status */}
        <div className="gallery-card rounded-2xl p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#231F1B]/10">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-[#E9F0EA] text-[#2F593D]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A7C59]" />
                {profileData.availability}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-[#ECE5D8]/70 text-[#524B42]">
                {profileData.responseSla}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#756C61] tabular-nums">
              <MapPin className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
              <span>{profileData.timezoneLabel}</span>
              <span className="text-[#231F1B]/25">·</span>
              <Clock className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
              <span className="text-[#231F1B] font-medium">
                {istTime || 'UTC+5:30'}
              </span>
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] text-[#8B735B]">
                Primary Direct Mail
              </div>
              <a
                href={`mailto:${profileData.email}`}
                className="font-mono text-sm sm:text-base font-medium text-[#231F1B] hover:text-[#6F5A45] transition-colors whitespace-nowrap"
              >
                {profileData.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(profileData.email, 'email')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FCFBF8] hover:bg-[#ECE5D8] border border-[#231F1B]/12 text-xs font-medium text-[#231F1B] transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2F593D]" strokeWidth={1.5} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] text-[#FAF7F1] text-xs font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Mail App</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>

              <a
                href={profileData.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ECE5D8] hover:bg-[#DED4C3] text-[#231F1B] text-xs font-medium transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#6F5A45]" strokeWidth={1.5} />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* 1-Click Pre-Filled Mail Drafts */}
        <div>
          <div className="font-mono text-[10px] text-[#8B735B] mb-1.5">
            One-Click Pre-Filled Inquiry Drafts
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {contactIntents.map((intent) => {
              const Icon = intent.icon;
              return (
                <a
                  key={intent.id}
                  href={getMailtoHref(intent.subject, intent.body)}
                  className="gallery-card rounded-xl p-3 flex items-center justify-between gap-2.5 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-[#ECE5D8] border border-[#231F1B]/10 flex items-center justify-center text-[#6F5A45] shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-medium text-[#231F1B] group-hover:text-[#6F5A45] transition-colors truncate">
                        {intent.title}
                      </h3>
                      <p className="text-[11px] text-[#756C61] truncate">
                        {intent.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#8B735B] shrink-0"
                    strokeWidth={1.5}
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Direct Channels Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <a
            href="https://linkedin.com/in/SachiinVishwakarma"
            target="_blank"
            rel="noopener noreferrer"
            className="gallery-card rounded-xl p-3 flex flex-col justify-between gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#8B735B]">LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-[#756C61]" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium text-[#231F1B]">LinkedIn DM</div>
          </a>

          <a
            href="https://github.com/SachiinVishwakarma"
            target="_blank"
            rel="noopener noreferrer"
            className="gallery-card rounded-xl p-3 flex flex-col justify-between gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#8B735B]">GitHub</span>
              <ExternalLink className="w-3 h-3 text-[#756C61]" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium text-[#231F1B]">Repositories</div>
          </a>

          <a
            href={profileData.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gallery-card rounded-xl p-3 flex flex-col justify-between gap-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#8B735B]">WhatsApp</span>
              <MessageSquare className="w-3 h-3 text-[#756C61]" strokeWidth={1.5} />
            </div>
            <div className="text-xs font-medium text-[#231F1B]">Direct Chat</div>
          </a>

          <div className="gallery-card rounded-xl p-3 flex flex-col justify-between gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#8B735B]">Phone</span>
              <button
                type="button"
                onClick={() => handleCopy(profileData.phone, 'phone')}
                aria-label="Copy phone number"
                className="text-[#756C61] hover:text-[#231F1B]"
              >
                {copiedPhone ? (
                  <Check className="w-3 h-3 text-[#2F593D]" strokeWidth={1.5} />
                ) : (
                  <Copy className="w-3 h-3" strokeWidth={1.5} />
                )}
              </button>
            </div>
            <a
              href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
              className="text-xs font-mono font-medium text-[#231F1B] hover:text-[#6F5A45] inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#8B735B] shrink-0" strokeWidth={1.5} />
              <span>{profileData.phone}</span>
            </a>
          </div>
        </div>

        {/* Footer Strip */}
        <div className="pt-2.5 border-t border-[#231F1B]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#756C61]">
          <span className="font-mono text-[11px]">
            © {new Date().getFullYear()} {profileData.fullName}
          </span>
          <button
            type="button"
            onClick={onBackToEntrance}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#ECE5D8]/70 hover:bg-[#ECE5D8] text-[#231F1B] text-xs font-medium transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#8B735B]" strokeWidth={1.5} />
            <span>Return to Home</span>
          </button>
        </div>
      </div>
    </RoomStage>
  );
}
