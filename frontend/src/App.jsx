import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ImageModal from './components/ImageModal';
import { installConsultationTriggers, openConsultation, SEEN_KEY } from './consultation/popup';
import NotFoundPage from './pages/NotFoundPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServiceCopyPage from './pages/ServiceCopyPage';
import TwoBhkGuidePage from './pages/TwoBhkGuidePage';
import { routeForPath, routeForPage, applyHead } from './site';

const currentPath = () => (typeof window === 'undefined' ? '/' : window.location.pathname);

export default function App({ initialPath }) {
  // A page id from ROUTES in site.js (or 'notfound'), derived from the URL
  const [currentPage, setCurrentPage] = useState(() => routeForPath(initialPath ?? currentPath()).page);
  const [enlargedImage, setEnlargedImage] = useState(null);

  // Consultation popup for first-time visitors, shown only once they've engaged with the page
  // (scrolled 40% of it or stayed 30 seconds), not as an interstitial on arrival.
  useEffect(() => {
    if (currentPage === 'notfound') return;
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const forcePopup = searchParams.get('popup') === 'true' || searchParams.get('test') === 'true';
      if (localStorage.getItem(SEEN_KEY) && !forcePopup) return;

      let done = false;
      const open = () => {
        if (done) return;
        done = true;
        cleanup();
        // Already opened and closed by hand on this visit: don't show it again
        if (localStorage.getItem(SEEN_KEY) && !forcePopup) return;
        openConsultation('auto_popup');
        localStorage.setItem(SEEN_KEY, 'true');
      };
      const onScroll = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable > 0 && window.scrollY / scrollable >= 0.4) open();
      };
      const timer = setTimeout(open, forcePopup ? 1500 : 30000);
      const cleanup = () => {
        clearTimeout(timer);
        window.removeEventListener('scroll', onScroll);
      };
      if (!forcePopup) window.addEventListener('scroll', onScroll, { passive: true });
      return cleanup;
    } catch (e) {
      console.warn('LocalStorage access warning:', e);
    }
  }, []);

  // Consultation links and the #consultation hash open the popup on every page
  useEffect(() => installConsultationTriggers(), []);

  // Back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      const route = routeForPath(currentPath());
      setCurrentPage(route.page);
      applyHead(route);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page, hash) => {
    const route = routeForPage(page);
    const url = route.path + (hash ? `#${hash}` : '');
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, '', url);
    }
    setCurrentPage(route.page);
    applyHead(route);
    if (hash) {
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeRoute = currentPage === 'notfound' ? null : routeForPage(currentPage);
  const ServicePage = activeRoute?.service && (activeRoute.service.copy ? ServiceCopyPage : ServiceDetailPage);

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#f5f5f5] selection:bg-amber-400 selection:text-black">
      {/* 1. Global Navigation Bar */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* 2. Active Page Renderer */}
      <main>
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigateHome={() => handleNavigate('home')} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'portfolio' && <PortfolioPage onNavigate={handleNavigate} onOpenImage={setEnlargedImage} />}
        {currentPage === 'guide-2bhk' && <TwoBhkGuidePage onNavigate={handleNavigate} />}
        {ServicePage && <ServicePage key={activeRoute.page} service={activeRoute.service} onNavigate={handleNavigate} />}
        {currentPage === 'notfound' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      {/* 3. Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Enlarged portfolio render */}
      <ImageModal image={enlargedImage} onClose={() => setEnlargedImage(null)} />
    </div>
  );
}
