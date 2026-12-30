import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Mic,
  Palette,
  Rocket,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  INTERESTS,
  JOURNEY,
  PORTFOLIO,
  SKILLS,
  type PageId,
} from '../data/portfolio';

interface BackLinkProps {
  onBack: () => void;
}

function BackToHallway({ onBack }: BackLinkProps) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#52525b] hover:text-[#26262a] transition-colors mb-5 cursor-pointer"
    >
      <ArrowLeft size={16} strokeWidth={2} />
      <span>Back to hallway</span>
    </button>
  );
}

const ACCENT_BG = {
  sky: 'bg-[#c9d8f5]/45',
  butter: 'bg-[#fbe08a]/55',
  blush: 'bg-[#f59ab5]/35',
} as const;

export function AboutPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [photoColor, setPhotoColor] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  return (
    <section className="view-enter relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-6 pt-4 pb-16">
      <BackToHallway onBack={() => onNavigate('home')} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h1 className="font-display font-bold text-[clamp(44px,6vw,66px)] leading-[1.02] text-[#26262a] [text-wrap:balance]">
            About me
          </h1>

          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.7] text-[#3f3f46] max-w-[62ch]">
            I’m <span className="font-semibold text-[#26262a]">{PORTFOLIO.fullName}</span>, a
            first-year {PORTFOLIO.program} student at {PORTFOLIO.university}, a curious builder
            and lifelong learner. I love turning ideas into reality by writing clean code,
            building new things, and stepping up to lead a team.
          </p>

          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.7] text-[#52525b] max-w-[62ch]">
            Beyond the screen, I enjoy reading books, playing games, and writing and
            reciting poetry. Coding helps me solve problems while my creative interests keep
            my imagination alive.
          </p>

          <div className="mt-8 pt-6 border-t border-[#26262a]/15">
            <h2 className="font-display font-bold text-[26px] text-[#26262a] mb-2">
              Things I love
            </h2>
            <p className="text-[15px] text-[#3f3f46] font-medium flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {INTERESTS.map((interest, idx) => (
                <span key={interest} className="inline-flex items-center gap-2.5">
                  <span>{interest}</span>
                  {idx < INTERESTS.length - 1 && (
                    <span aria-hidden="true" className="text-[#26262a]/35">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('skills')}
              className="sketch-btn bg-[#fbe08a] hover:bg-[#f8d463] text-[#26262a] text-[14px] font-semibold px-5 py-2.5 whitespace-nowrap cursor-pointer"
            >
              Explore skills
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="sketch-btn bg-[#fdfdfb] hover:bg-[#f1f0eb] text-[#26262a] text-[14px] font-semibold px-5 py-2.5 whitespace-nowrap cursor-pointer"
            >
              Get in touch
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <button
            type="button"
            onClick={() => setPhotoColor((prev) => !prev)}
            aria-label={
              photoColor
                ? 'Switch portrait to black and white'
                : 'Switch portrait to full color'
            }
            className={`sketch-photo-frame bg-[#fdfdfb] p-2.5 w-full max-w-[380px] mx-auto cursor-pointer ${
              photoColor ? 'is-color' : ''
            }`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[10px] bg-[#ecece6]">
              {photoError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-display text-5xl font-bold text-[#26262a]">BS</span>
                  <span className="text-sm text-[#52525b] mt-2">{PORTFOLIO.fullName}</span>
                </div>
              ) : (
                <img
                  src={PORTFOLIO.aboutPhoto}
                  alt={`Portrait of ${PORTFOLIO.fullName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="w-full h-full object-cover object-[38%_28%]"
                />
              )}
            </div>
            <div className="pt-2.5 pb-1 text-center text-[13px] font-medium text-[#52525b]">
              {PORTFOLIO.fullName} · Hover or tap for color
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

const SKILL_ICONS = {
  frontend: Code2,
  design: Palette,
  aiml: Sparkles,
} as const;

export function SkillsPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [expandedId, setExpandedId] = useState<string | null>('frontend');
  const [bannerError, setBannerError] = useState(false);

  return (
    <section className="view-enter relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-6 pt-4 pb-16">
      <BackToHallway onBack={() => onNavigate('home')} />

      <div className="max-w-2xl">
        <h1 className="font-display font-bold text-[clamp(44px,6vw,66px)] leading-[1.02] text-[#26262a] [text-wrap:balance]">
          What I’m exploring
        </h1>
        <p className="mt-3 text-[16px] text-[#52525b]">
          Areas I’m actively learning, practicing, and sketching out every week. Select any
          card to see my current focus.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {SKILLS.map((skill) => {
          const Icon = SKILL_ICONS[skill.id as keyof typeof SKILL_ICONS] ?? Code2;
          const isOpen = expandedId === skill.id;
          return (
            <article
              key={skill.id}
              className={`sketch-card sketch-card-hover p-6 flex flex-col justify-between ${
                isOpen ? ACCENT_BG[skill.accent] : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="w-11 h-11 rounded-xl border-2 border-[#26262a] bg-[#fdfdfb] flex items-center justify-center shrink-0">
                    <Icon size={22} strokeWidth={2} className="text-[#26262a]" />
                  </div>
                  <span className="text-[12px] font-semibold tracking-wide text-[#52525b]">
                    {skill.category}
                  </span>
                </div>

                <h2 className="font-display font-bold text-[32px] leading-tight text-[#26262a] mt-5">
                  {skill.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#3f3f46] mt-2">
                  {skill.summary}
                </p>

                {isOpen && (
                  <ul className="mt-4 pt-4 border-t border-[#26262a]/15 space-y-2 text-[14px] text-[#26262a]">
                    {skill.details.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#26262a] shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : skill.id)}
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#26262a] hover:opacity-75 transition-opacity cursor-pointer self-start"
              >
                <span>{isOpen ? 'Hide focus areas' : 'View focus areas'}</span>
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </article>
          );
        })}
      </div>

      {/* Desk sketchbook visual rest band */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center sketch-card p-4 sm:p-6">
        <div className="lg:col-span-7 overflow-hidden rounded-xl border-2 border-[#26262a] bg-[#ecece6] aspect-[16/9]">
          {bannerError ? (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-[#52525b] text-sm">
              Sketchbook &amp; front-end workspace
            </div>
          ) : (
            <img
              src={PORTFOLIO.deskPhoto}
              alt="Open sketchbook with wireframe doodles beside a laptop and pen"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="lg:col-span-5 px-2">
          <p className="text-[13px] font-semibold text-[#52525b]">
            How I work · Paper first
          </p>
          <h2 className="font-display font-bold text-[34px] leading-tight text-[#26262a] mt-1">
            Sketch it, then ship it
          </h2>
          <p className="text-[15px] leading-relaxed text-[#52525b] mt-2.5">
            Most of my interfaces begin as rough notebook wireframes before becoming clean,
            interactive code. Keeping things simple helps me learn faster and design with
            clarity.
          </p>
        </div>
      </div>
    </section>
  );
}

const JOURNEY_ICONS = {
  techspace: Rocket,
  navrasa: Mic,
  hackathon: Award,
} as const;

export function ClubsPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <section className="view-enter relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-6 pt-4 pb-16">
      <BackToHallway onBack={() => onNavigate('home')} />

      <div className="max-w-2xl">
        <h1 className="font-display font-bold text-[clamp(44px,6vw,66px)] leading-[1.02] text-[#26262a] [text-wrap:balance]">
          My journey
        </h1>
        <p className="mt-3 text-[16px] text-[#52525b]">
          Clubs, stage hosting, and collaborative builds from my first year at{' '}
          {PORTFOLIO.university}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {JOURNEY.map((item) => {
          const Icon = JOURNEY_ICONS[item.id as keyof typeof JOURNEY_ICONS] ?? Rocket;
          return (
            <article
              key={item.id}
              className="sketch-card sketch-card-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl border-2 border-[#26262a] flex items-center justify-center shrink-0 ${ACCENT_BG[item.accent]}`}
                  >
                    <Icon size={22} strokeWidth={2} className="text-[#26262a]" />
                  </div>
                  <span className="text-[12px] font-semibold text-[#52525b]">
                    {item.role}
                  </span>
                </div>

                <h2 className="font-display font-bold text-[34px] leading-tight text-[#26262a] mt-5">
                  {item.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#3f3f46] mt-2">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#26262a]/12 text-[13px] font-medium text-[#52525b]">
                {item.highlight}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ContactPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent(
      `Hello ${PORTFOLIO.shortName}${senderName ? ` — from ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      `${message.trim()}${
        senderName || senderEmail ? `\n\n— ${senderName || 'Visitor'}${senderEmail ? ` (${senderEmail})` : ''}` : ''
      }`
    );
    window.location.href = `mailto:${PORTFOLIO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const socialItems = [
    {
      label: 'Instagram',
      value: PORTFOLIO.instagramHandle,
      icon: Instagram,
      href: `https://www.instagram.com/`,
    },
    {
      label: 'LinkedIn',
      value: PORTFOLIO.linkedinLabel,
      icon: Linkedin,
      href: `https://www.linkedin.com/`,
    },
    {
      label: 'GitHub',
      value: PORTFOLIO.githubHandle,
      icon: Github,
      href: `https://github.com/`,
    },
  ];

  return (
    <section className="view-enter relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-6 pt-4 pb-16">
      <BackToHallway onBack={() => onNavigate('home')} />

      <div className="max-w-2xl">
        <h1 className="font-display font-bold text-[clamp(44px,6vw,66px)] leading-[1.02] text-[#26262a] [text-wrap:balance]">
          Let’s connect
        </h1>
        <p className="mt-3 text-[16px] text-[#52525b]">
          Send an email, drop a quick note, or reach out on social media. Always happy to
          chat about web projects, clubs, or hackathons.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
        {/* Direct links */}
        <div className="lg:col-span-5 space-y-4">
          <div className="sketch-card p-5 bg-[#fbe08a]/40">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl border-2 border-[#26262a] bg-[#fdfdfb] flex items-center justify-center shrink-0">
                  <Mail size={20} strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-[#52525b]">Email</div>
                  <a
                    href={`mailto:${PORTFOLIO.email}`}
                    className="text-[15px] font-semibold text-[#26262a] hover:underline truncate block"
                  >
                    {PORTFOLIO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="sketch-btn bg-[#fdfdfb] text-[#26262a] text-[12px] font-semibold px-3 py-1.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-card sketch-card-hover px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl border-2 border-[#26262a] bg-[#f7f7f4] flex items-center justify-center shrink-0">
                      <Icon size={19} strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[12px] font-semibold text-[#52525b]">
                        {item.label}
                      </div>
                      <div className="text-[15px] font-semibold text-[#26262a] truncate">
                        {item.value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-[#52525b] shrink-0" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick note composer */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 sketch-card p-6 sm:p-7">
          <h2 className="font-display font-bold text-[34px] leading-none text-[#26262a]">
            Write a quick note
          </h2>
          <p className="text-[14px] text-[#52525b] mt-1.5">
            Opens your email app pre-filled to {PORTFOLIO.email}.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <label className="block">
              <span className="text-[13px] font-semibold text-[#26262a]">Your name</span>
              <input
                type="text"
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="e.g. Rohan"
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border-2 border-[#26262a] bg-[#f7f7f4] text-[15px] text-[#26262a] placeholder:text-[#71717a]"
              />
            </label>

            <label className="block">
              <span className="text-[13px] font-semibold text-[#26262a]">Your email</span>
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => {
                  setSenderEmail(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="you@example.com"
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border-2 border-[#26262a] bg-[#f7f7f4] text-[15px] text-[#26262a] placeholder:text-[#71717a]"
              />
            </label>
          </div>

          <label className="block mt-4">
            <span className="text-[13px] font-semibold text-[#26262a]">Message</span>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSubmitted(false);
              }}
              placeholder="Hi Bhaskar, I saw your portfolio and wanted to connect..."
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border-2 border-[#26262a] bg-[#f7f7f4] text-[15px] text-[#26262a] placeholder:text-[#71717a] resize-y"
            />
          </label>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="sketch-btn bg-[#fbe08a] hover:bg-[#f8d463] text-[#26262a] text-[14px] font-semibold px-5 py-2.5 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Send size={15} strokeWidth={2.2} />
              <span>Send message</span>
            </button>
            {submitted && (
              <span className="text-[13px] font-medium text-[#26262a]">
                Email draft opened for {PORTFOLIO.email}.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
