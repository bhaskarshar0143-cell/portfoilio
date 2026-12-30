import { useEffect, useState } from 'react';
import { CanvasBackdrop } from './components/CanvasBackdrop';
import { Header } from './components/Header';
import { HallwayHome } from './components/HallwayHome';
import { AboutPage, ClubsPage, ContactPage, SkillsPage } from './components/SubPages';
import { PORTFOLIO, type PageId } from './data/portfolio';

const VALID_PAGES: PageId[] = ['home', 'about', 'skills', 'clubs', 'contact'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

const PAGE_TITLES: Record<PageId, string> = {
  home: `${PORTFOLIO.fullName} — Developer Portfolio`,
  about: `About · ${PORTFOLIO.fullName}`,
  skills: `Skills · ${PORTFOLIO.fullName}`,
  clubs: `Clubs · ${PORTFOLIO.fullName}`,
  contact: `Contact · ${PORTFOLIO.fullName}`,
};

export default function App() {
  const [page, setPage] = useState<PageId>(() => getPageFromHash());
  const [showIntroTear, setShowIntroTear] = useState(() => getPageFromHash() === 'home');

  useEffect(() => {
    document.title = PAGE_TITLES[page];
  }, [page]);

  useEffect(() => {
    if (!showIntroTear) return;
    const timer = window.setTimeout(() => setShowIntroTear(false), 1600);
    return () => window.clearTimeout(timer);
  }, [showIntroTear]);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && page !== 'home') {
        navigate('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [page]);

  const navigate = (nextPage: PageId) => {
    setShowIntroTear(false);
    setPage(nextPage);
    const nextHash = nextPage === 'home' ? '' : `#${nextPage}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <CanvasBackdrop />

      <Header currentPage={page} onNavigate={navigate} />

      <main className="flex-1 flex flex-col justify-center">
        {page === 'home' && (
          <HallwayHome onNavigate={navigate} showIntroTear={showIntroTear} />
        )}
        {page === 'about' && <AboutPage onNavigate={navigate} />}
        {page === 'skills' && <SkillsPage onNavigate={navigate} />}
        {page === 'clubs' && <ClubsPage onNavigate={navigate} />}
        {page === 'contact' && <ContactPage onNavigate={navigate} />}
      </main>

      <footer className="relative z-10 w-full max-w-[1160px] mx-auto px-5 sm:px-6 py-6 text-center text-[13px] text-[#52525b]">
        © {PORTFOLIO.fullName} · Developer Portfolio
      </footer>
    </div>
  );
}
