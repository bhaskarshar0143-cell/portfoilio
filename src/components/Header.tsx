import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO, type PageId } from '../data/portfolio';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'clubs', label: 'Clubs' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="relative z-20 w-full max-w-[1160px] mx-auto px-5 sm:px-6 pt-5 pb-3">
      <div className="flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-[30px] sm:text-[34px] font-bold leading-none tracking-tight text-[#26262a] hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          {PORTFOLIO.fullName}
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
                className={`relative text-[15px] font-medium whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#26262a] font-semibold'
                    : 'text-[#52525b] hover:text-[#26262a]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-[#26262a] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('contact')}
            className="sketch-btn bg-[#fbe08a] hover:bg-[#f8d463] text-[#26262a] text-[14px] font-semibold px-4 py-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Say Hello
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden sketch-btn bg-[#fdfdfb] text-[#26262a] w-11 h-11 flex items-center justify-center shrink-0 cursor-pointer"
        >
          {menuOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
        </button>
      </div>

      {/* Mobile navigation dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-3 sketch-card p-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
                className={`text-left px-3.5 py-2.5 rounded-lg text-[15px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#fbe08a] text-[#26262a] font-semibold'
                    : 'text-[#52525b] hover:bg-[#f1f0eb] hover:text-[#26262a]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
