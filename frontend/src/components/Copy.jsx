import { routeForPath } from '../site';

// Approved page copy, rendered from content/pages/*.md at build time (scripts/content/pages.mjs).
// Links to other React pages navigate in place; guides, blog posts and the consultation link are
// left to the browser and to the consultation popup.
export default function Copy({ html, onNavigate, className = '' }) {
  const handleClick = (e) => {
    const link = e.target.closest('a[href^="/"]');
    if (!link || link.hash || !onNavigate) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const route = routeForPath(link.pathname);
    if (route.page === 'notfound') return;
    e.preventDefault();
    onNavigate(route.page);
  };
  if (!html) return null;
  return <div className={`copy ${className}`} onClick={handleClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
