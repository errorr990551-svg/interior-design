import Copy from '../components/Copy';
import Figure from '../components/Figure';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import page from '../../content/pages/2bhk-interior-design.md';

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function TwoBhkGuidePage({ onNavigate }) {
  const contents = [
    ...page.sections.map((s) => ({ id: s.id, heading: s.heading })),
    { id: 'faq', heading: page.faqHeading },
  ];

  return (
    <>
      <PageHero page={page} trail={[{ page: 'home', name: 'Home' }]} current="2BHK Planning Guide" onNavigate={onNavigate} />

      <div className="tone-light bg-[#f9f9f8] text-[#111] border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <aside className="lg:col-span-4 min-w-0">
            <div className="lg:sticky lg:top-28 space-y-6">
              <p className="text-xs text-neutral-600">
                By 2BHK Interiors, Bengaluru · Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time>
              </p>
              <nav aria-label="Contents" className="p-6 rounded-2xl bg-white border border-neutral-200">
                <span className="block text-sm font-bold font-syne mb-3">On this page</span>
                <ol className="space-y-1 text-sm text-neutral-700">
                  {contents.map((c) => (
                    <li key={c.id}>
                      <a href={`#${c.id}`} className="block py-1.5 hover:text-black underline decoration-neutral-300 underline-offset-4 hover:decoration-amber-500">{c.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-8 min-w-0 space-y-16">
            {page.sections.map((s) => (
              <section key={s.id} id={s.id} className="space-y-6 scroll-mt-28">
                <h2 className="text-2xl sm:text-3xl font-bold font-syne tracking-tight text-balance">{s.heading}</h2>
                <Copy html={s.html} onNavigate={onNavigate} />
                {s.parts.map((part) => (
                  <section key={part.id} id={part.id} className="space-y-4 pt-4 scroll-mt-28">
                    <h3 className="text-xl font-bold font-syne tracking-tight">{part.heading}</h3>
                    <Copy html={part.html} onNavigate={onNavigate} />
                    {part.images.map((image) => <Figure key={image.src} image={image} className="pt-3" />)}
                  </section>
                ))}
              </section>
            ))}
          </article>
        </div>
      </div>

      <FAQSection id="faq" title={page.faqHeading} faqs={page.faqs} />
      <CTASection headline={page.closing.heading} html={page.closing.html} />
    </>
  );
}
