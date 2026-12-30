import { useRef, useState, type PointerEvent } from 'react';
import { Code2, Mail, PencilRuler, Sparkles, User } from 'lucide-react';
import { PORTFOLIO, STATS, type PageId } from '../data/portfolio';

interface HallwayHomeProps {
  onNavigate: (page: PageId) => void;
  showIntroTear: boolean;
}

interface DoorConfig {
  id: PageId;
  label: string;
  className: string;
  side: 'left' | 'right';
  icon: typeof User;
}

const DOORS: DoorConfig[] = [
  { id: 'about', label: 'About', className: 'door-1', side: 'left', icon: User },
  { id: 'skills', label: 'Skills', className: 'door-2', side: 'left', icon: PencilRuler },
  { id: 'clubs', label: 'Clubs', className: 'door-3', side: 'right', icon: Sparkles },
  { id: 'contact', label: 'Contact', className: 'door-4', side: 'right', icon: Mail },
];

export function HallwayHome({ onNavigate, showIntroTear }: HallwayHomeProps) {
  const hallRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const [painted, setPainted] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [openingDoor, setOpeningDoor] = useState<PageId | null>(null);

  const handlePortraitMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--paint-x', `${x}%`);
    el.style.setProperty('--paint-y', `${y}%`);
  };

  const handleDoorClick = (doorId: PageId, buttonEl: HTMLButtonElement | null) => {
    if (openingDoor) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 820;

    if (prefersReduced || isMobile || !hallRef.current || !buttonEl) {
      onNavigate(doorId);
      return;
    }

    setOpeningDoor(doorId);
    const doorRect = buttonEl.getBoundingClientRect();
    const hallRect = hallRef.current.getBoundingClientRect();
    const originX = doorRect.left - hallRect.left + doorRect.width / 2;
    const originY = doorRect.top - hallRect.top + doorRect.height / 2;
    hallRef.current.style.transformOrigin = `${originX}px ${originY}px`;
    hallRef.current.style.transform = 'scale(2.05)';

    window.setTimeout(() => {
      onNavigate(doorId);
    }, 680);
  };

  return (
    <div className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-6 pb-10">
      {showIntroTear && (
        <div className="tear-curtain" aria-hidden="true">
          <div className="tear-half tear-left" />
          <div className="tear-half tear-right" />
        </div>
      )}

      {/* Interactive Perspective Hallway */}
      <div className="overflow-hidden rounded-xl">
        <div ref={hallRef} className="hallway">
          {/* Hand-drawn perspective room lines */}
          <svg
            className="hallway-lines"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              vectorEffect="non-scaling-stroke"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M28 5H72V77H28ZM0 0L28 5M100 0L72 5M0 100L28 77M100 100L72 77M44 100L47.5 77M56 100L52.5 77"
            />
          </svg>

          {/* Center End Wall: Greeting + Sketch-to-Color Portrait */}
          <div className="hallway-end justify-between gap-2 px-2">
            <div>
              <h1 className="font-display font-bold text-[clamp(38px,4.5vw,58px)] leading-[1.02] text-[#26262a] [text-wrap:balance]">
                Hi, I’m {PORTFOLIO.fullName}
              </h1>
              <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#52525b] leading-snug">
                {PORTFOLIO.role}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-[#26262a]">
                {PORTFOLIO.program} · {PORTFOLIO.year} · {PORTFOLIO.university}
              </p>
            </div>

            <div className="relative mt-2 h-[270px] sm:h-[305px] lg:h-[67%] max-h-[340px] flex items-center justify-center">
              <div className="orbit-ring" aria-hidden="true" />

              {/* Floating sketchbook sticky notes */}
              <div
                aria-hidden="true"
                className="sketch-note hidden sm:flex items-center gap-1.5 absolute -left-24 lg:-left-28 top-[33%] z-10 px-3 py-1 text-[13px] font-semibold whitespace-nowrap"
              >
                <Sparkles size={14} strokeWidth={2.2} />
                <span>AI &amp; ML</span>
              </div>

              <div
                aria-hidden="true"
                style={{ animationDelay: '-2s' }}
                className="sketch-note bg-[#c9d8f5] hidden sm:flex items-center gap-1.5 absolute -right-24 lg:-right-28 top-[54%] z-10 px-3 py-1 text-[13px] font-semibold whitespace-nowrap"
              >
                <Code2 size={14} strokeWidth={2.2} />
                <span>Front-end</span>
              </div>

              {/* Interactive sketch-to-color portrait */}
              <div
                ref={portraitRef}
                role="button"
                tabIndex={0}
                aria-label={
                  painted
                    ? 'Show pencil sketch portrait of Bhaskar Sharma'
                    : 'Reveal painted color portrait of Bhaskar Sharma'
                }
                aria-pressed={painted}
                onPointerMove={handlePortraitMove}
                onClick={() => setPainted((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPainted((prev) => !prev);
                  }
                }}
                className={`portrait-stage h-full w-auto ${painted ? 'is-painted' : ''}`}
              >
                {imgFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center rounded-[10px] bg-[#ecece6] text-[#26262a] p-4 text-center">
                    <span className="font-display text-4xl font-bold">BS</span>
                    <span className="text-xs mt-1 text-[#52525b]">{PORTFOLIO.fullName}</span>
                  </div>
                ) : (
                  <div className="relative w-full h-full overflow-hidden rounded-[10px] bg-[#ecece6]">
                    <img
                      src={PORTFOLIO.portraitColor}
                      alt={`Black and white portrait of ${PORTFOLIO.fullName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="portrait-sketch absolute inset-0 w-full h-full object-cover object-[38%_28%] pointer-events-none"
                    />
                    <img
                      src={PORTFOLIO.portraitColor}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="portrait-color absolute inset-0 w-full h-full object-cover object-[38%_28%] pointer-events-none"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4 Interactive 3D Perspective Doors */}
          {DOORS.map((door) => {
            const Icon = door.icon;
            const isOpening = openingDoor === door.id;
            return (
              <button
                key={door.id}
                type="button"
                aria-label={`Open ${door.label} door`}
                onClick={(e) => handleDoorClick(door.id, e.currentTarget)}
                className={`hall-door ${door.className} ${
                  door.side === 'right' ? 'hall-door-right' : ''
                } ${isOpening ? 'is-opening' : ''}`}
              >
                <span className="hall-door-inner">
                  <Icon
                    size={28}
                    strokeWidth={2}
                    className="text-[#26262a]"
                    aria-hidden="true"
                  />
                  <span className="text-[28px] lg:text-[32px] font-bold text-[#26262a] leading-none">
                    {door.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle interactive hint */}
      <p className="text-center text-[14px] text-[#52525b] mt-3">
        Pick a door to explore. Hover or tap the sketch to paint it in color.
      </p>

      {/* 4-Column Quick Stats Row */}
      <section
        aria-label="Profile highlights"
        className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 mt-6"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="sketch-stat px-4 py-3.5 text-center">
            <div className="font-display font-bold text-[34px] sm:text-[38px] leading-none text-[#26262a] tabular-nums">
              {stat.value}
            </div>
            <div className="text-[13px] font-medium text-[#52525b] mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
