import { ArrowUpRight, CheckCircle2, Quote } from 'lucide-react';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import PageLink from '../components/PageLink';
import { TESTIMONIALS } from '../site';
import Img from '../components/Img';

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function TwoBhkGuidePage({ guide, onOpenConsultation, onNavigate }) {
  // The one testimonial that is about a 2BHK, shown as written by the client.
  const testimonial = TESTIMONIALS.find((t) => t.detail.startsWith('2BHK'));

  return (
    <div className="pt-24 bg-[#0e0e0e] text-white">
      <article>
        <header className="py-16 sm:py-24 border-b border-white/10">
          <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest text-amber-300 uppercase">
              <PageLink page="home" onNavigate={onNavigate} className="inline-block py-3 -my-3 hover:underline">Home</PageLink>
              <span aria-hidden="true">/</span>
              <span className="text-white font-bold" aria-current="page">2BHK Planning Guide</span>
            </nav>
            <h1 className="text-[clamp(1.75rem,8vw,2.5rem)] sm:text-5xl font-extrabold font-syne tracking-tight leading-tight">{guide.h1}</h1>
            <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">{guide.lede}</p>
            <p className="text-xs text-neutral-500 font-mono uppercase tracking-widest">
              By 2BHK Interiors, Bengaluru · Updated <time dateTime={guide.modified}>{formatDate(guide.modified)}</time>
            </p>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-6 sm:px-8 py-12 sm:py-16 space-y-14">
          {/* Contents */}
          <nav aria-label="Contents" className="p-6 rounded-2xl bg-[#141414] border border-white/10">
            <span className="block text-xs font-bold font-syne uppercase tracking-wider text-amber-300 mb-3">In this guide</span>
            <ol className="space-y-2 list-decimal list-inside text-sm text-neutral-300">
              {guide.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-white underline decoration-white/20 hover:decoration-amber-300">{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          {guide.sections.map((s) => (
            <section key={s.id} id={s.id} className="space-y-5 scroll-mt-28">
              <h2 className="text-2xl sm:text-3xl font-bold font-syne tracking-tight">{s.heading}</h2>
              {s.paras.map((p) => (
                <p key={p.slice(0, 24)} className="text-base text-neutral-300 font-light leading-relaxed">{p}</p>
              ))}

              {s.list && (
                <dl className="space-y-4">
                  {s.list.map((item) => (
                    <div key={item.term} className="p-5 rounded-xl bg-[#141414] border border-white/10">
                      <dt className="text-sm font-bold font-syne text-white">{item.term}</dt>
                      <dd className="text-sm text-neutral-400 font-light leading-relaxed mt-1">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {s.bullets && (
                <ul className="space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-base text-neutral-300 font-light">
                      <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {s.steps && (
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {s.steps.map((step, i) => (
                    <li key={step.title} className="p-5 rounded-xl bg-[#141414] border border-white/10 space-y-2">
                      <span className="text-xs font-mono text-amber-300">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="text-base font-bold font-syne">{step.title}</h3>
                      <p className="text-sm text-neutral-400 font-light leading-relaxed">{step.text}</p>
                      {step.page && (
                        <PageLink page={step.page} onNavigate={onNavigate} className="inline-flex items-center gap-1 py-2 -my-2 text-xs font-semibold uppercase tracking-wider text-amber-300 hover:text-amber-200">
                          <span>About {step.title.toLowerCase()}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </PageLink>
                      )}
                    </li>
                  ))}
                </ol>
              )}

              {s.image && (
                <figure className="space-y-2">
                  <Img
                    loading="lazy"
                    decoding="async"
                    src={s.image.src}
                    width={s.image.width}
                    height={s.image.height}
                    alt={s.image.alt}
                    className="w-full h-auto rounded-2xl border border-white/10"
                  />
                  <figcaption className="text-xs text-neutral-500">{s.image.caption}</figcaption>
                </figure>
              )}
            </section>
          ))}

          {testimonial && (
            <figure className="p-6 sm:p-8 rounded-2xl bg-neutral-900/80 border border-white/10 flex items-start gap-4">
              <Quote className="w-7 h-7 text-amber-400 shrink-0 opacity-80" />
              <div className="space-y-3">
                <blockquote className="text-lg text-amber-100 italic font-cormorant">“{testimonial.quote}”</blockquote>
                <figcaption className="text-xs uppercase tracking-widest text-neutral-400 font-syne">
                  {testimonial.author}, {testimonial.detail}
                </figcaption>
              </div>
            </figure>
          )}

          <div className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-amber-400/20 space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold font-syne">Planning a 2BHK outside Bangalore?</h2>
            <p className="text-sm text-neutral-300 font-light leading-relaxed">
              The whole design process runs online, so we design homes across India. See how{' '}
              <PageLink page="service-online-interior-design" onNavigate={onNavigate} className="text-amber-300 underline hover:text-amber-200">
                online interior design
              </PageLink>{' '}
              works, or read our{' '}
              <a href="/interior-design/" className="text-amber-300 underline hover:text-amber-200">city guides</a>.
            </p>
          </div>
        </div>
      </article>

      <FAQSection title="2BHK Design FAQ" subtitle="Common questions about designing a 2BHK flat" faqs={guide.faqs} />

      <CTASection
        headline="Planning Your 2BHK?"
        subtext="Share your floor plan and how you want to use each room, and we'll get back to you to schedule a consultation."
        buttonText="Book a Design Consultation"
        onOpenConsultation={onOpenConsultation}
      />
    </div>
  );
}
