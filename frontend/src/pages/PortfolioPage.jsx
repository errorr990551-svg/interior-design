import { Download, ExternalLink } from 'lucide-react';
import Copy from '../components/Copy';
import CopySection from '../components/CopySection';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import { PORTFOLIO_ROOMS } from '../content/portfolio';
import page from '../../content/pages/portfolio.md';

// Every H3 in the copy, e.g. "Sage and oak bedroom (3D renders)", has its images in content/portfolio.js.
const imagesFor = (heading) => {
  const room = PORTFOLIO_ROOMS.find((r) => heading === `${r.title} (3D renders)`);
  if (!room) throw new Error(`portfolio.md: no images for "${heading}"`);
  return room;
};

function Room({ part, eager, onNavigate, onOpenImage }) {
  const room = imagesFor(part.heading);
  return (
    <article id={room.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 scroll-mt-28">
      <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28 self-start">
        <h3 className="text-xl sm:text-2xl font-bold font-syne tracking-tight">{part.heading}</h3>
        <Copy html={part.html} onNavigate={onNavigate} className="text-[0.9375rem]" />
      </div>
      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-6 gap-5">
        {room.images.map((image, i) => (
          <figure key={image.src} className={i === 0 ? 'sm:col-span-6' : room.images.length === 4 ? 'sm:col-span-2' : 'sm:col-span-3'}>
            <button
              type="button"
              onClick={() => onOpenImage(image)}
              className="group block w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900 cursor-zoom-in"
              aria-label={`Enlarge ${image.alt}`}
            >
              <img
                loading={eager && i === 0 ? undefined : 'lazy'}
                fetchpriority={eager && i === 0 ? 'high' : undefined}
                decoding="async"
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                className="w-full h-auto aspect-video object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </button>
            <figcaption className="mt-2 text-xs text-neutral-400 leading-relaxed">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

export default function PortfolioPage({ onNavigate, onOpenImage }) {
  const [overview, ...rest] = page.sections;
  const groups = rest.filter((s) => s.parts.length);
  const closing = rest.filter((s) => !s.parts.length);

  return (
    <>
      <PageHero page={page} trail={[{ page: 'home', name: 'Home' }]} current="Portfolio" onNavigate={onNavigate} />
      <CopySection section={overview} tone="light" onNavigate={onNavigate} />

      {groups.map((group, g) => (
        <section key={group.id} id={group.id} className="py-16 sm:py-24 bg-[#0e0e0e] text-white border-t border-white/10 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-14 sm:space-y-20">
            <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold font-syne tracking-tight">{group.heading}</h2>
            {group.parts.map((part, p) => (
              <Room key={part.id} part={part} eager={g === 0 && p === 0} onNavigate={onNavigate} onOpenImage={onOpenImage} />
            ))}
            {group.afterHtml && (
              <div className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <Copy html={group.afterHtml} className="max-w-xl" />
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <a href="/pptt.pdf" download="2BHK_Interiors_Portfolio_Presentation.pdf" className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold tracking-wider">
                    <Download className="w-4 h-4 text-amber-300" />
                    <span>Download portfolio PDF</span>
                  </a>
                  <a href="/pptt.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold tracking-wider">
                    <ExternalLink className="w-4 h-4 text-amber-300" />
                    <span>Open PDF in new window</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>
      ))}

      {closing.map((section) => <CopySection key={section.id} section={section} tone="light" onNavigate={onNavigate} />)}
      <FAQSection title={page.faqHeading} faqs={page.faqs} />
      <CTASection headline={page.closing.heading} html={page.closing.html} />
    </>
  );
}
