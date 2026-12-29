import { CheckCircle2, Clock, IndianRupee, ArrowUpRight, Ruler } from 'lucide-react';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import PageLink from '../components/PageLink';
import { SERVICE_PAGES, FEE_BASIS, FEE_NOTE } from '../content/services';
import Img from '../components/Img';

export default function ServiceDetailPage({ service, onOpenConsultation, onNavigate }) {
  const others = SERVICE_PAGES.filter((s) => s.slug !== service.slug);

  return (
    <div className="pt-24 bg-[#0e0e0e] text-white">
      {/* Intro */}
      <section className="py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest text-amber-300 uppercase">
              <PageLink page="home" onNavigate={onNavigate} className="inline-block py-3 -my-3 hover:underline">Home</PageLink>
              <span aria-hidden="true">/</span>
              <PageLink page="services" onNavigate={onNavigate} className="inline-block py-3 -my-3 hover:underline">Services</PageLink>
              <span aria-hidden="true">/</span>
              <span className="text-white font-bold" aria-current="page">{service.name}</span>
            </nav>
            <span className="block text-xs font-semibold tracking-[0.25em] uppercase text-neutral-400 font-syne">{service.eyebrow}</span>
            <h1 className="text-[clamp(1.75rem,8vw,2.5rem)] sm:text-5xl lg:text-6xl font-extrabold font-syne tracking-tight leading-tight">
              {service.h1}
            </h1>
            {service.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">{p}</p>
            ))}
            <button
              onClick={onOpenConsultation}
              className="group inline-flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-black px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
            >
              <span>Book a Design Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <figure className="lg:col-span-5 rounded-3xl overflow-hidden border border-white/15 bg-[#141414] p-3">
            <Img
              fetchpriority="high"
              src={service.image.src}
              width={service.image.width}
              height={service.image.height}
              alt={service.image.alt}
              className="w-full h-auto rounded-2xl object-cover"
            />
          </figure>
        </div>
      </section>

      {/* Deliverables + who it suits */}
      <section className="py-16 sm:py-24 border-b border-white/10 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-4xl font-bold font-syne tracking-tight">What's included</h2>
            <ul className="space-y-3">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm sm:text-base text-neutral-300 font-light">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-4xl font-bold font-syne tracking-tight">A good fit for</h2>
            <ul className="space-y-3">
              {service.bestFor.map((d) => (
                <li key={d} className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-neutral-200">{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-10">
          <h2 className="text-2xl sm:text-4xl font-bold font-syne tracking-tight">How it works</h2>
          <ol className={`grid grid-cols-1 sm:grid-cols-2 ${service.process.length > 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-6`}>
            {service.process.map((step, i) => (
              <li key={step.title} className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
                <span className="w-9 h-9 rounded-full bg-amber-400 text-black font-extrabold font-syne flex items-center justify-center">{i + 1}</span>
                <h3 className="text-lg font-bold font-syne">{step.title}</h3>
                <p className="text-sm text-neutral-400 font-light leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>

          {service.clearances && (
            <div className="p-6 sm:p-8 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider font-syne">
                <Ruler className="w-4 h-4" />
                <span>{service.clearances.heading}</span>
              </div>
              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">{service.clearances.text}</p>
            </div>
          )}
        </div>
      </section>

      {/* Timeline + fees */}
      <section className="py-16 sm:py-24 border-b border-white/10 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 p-8 rounded-3xl bg-[#141414] border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider font-syne">
              <Clock className="w-4 h-4" />
              <span>Typical timeline</span>
            </div>
            <p className="text-3xl font-bold font-syne text-amber-300">{service.timeline.value}</p>
            <p className="text-sm text-neutral-400">{service.timeline.note}</p>
          </div>
          <div className="lg:col-span-8 p-8 rounded-3xl bg-[#141414] border border-white/10 space-y-5">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider font-syne">
              <IndianRupee className="w-4 h-4" />
              <span>How the fee is worked out</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {FEE_BASIS.map((f) => (
                <li key={f.label} className="space-y-1">
                  <span className="block text-sm font-bold font-syne text-white">{f.label}</span>
                  <span className="block text-xs text-neutral-400 leading-relaxed">{f.text}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-neutral-300 font-light leading-relaxed border-t border-white/10 pt-5">{FEE_NOTE}</p>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-syne tracking-tight">Related services and guides</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {others.map((s) => (
              <li key={s.slug}>
                <PageLink
                  page={s.page}
                  onNavigate={onNavigate}
                  className="group flex h-full items-center justify-between gap-3 p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-amber-400/40 transition-colors"
                >
                  <span className="text-sm font-semibold font-syne">{s.serviceName}</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-300 shrink-0" />
                </PageLink>
              </li>
            ))}
            <li>
              <PageLink
                page="guide-2bhk"
                onNavigate={onNavigate}
                className="group flex h-full items-center justify-between gap-3 p-5 rounded-2xl bg-[#141414] border border-white/10 hover:border-amber-400/40 transition-colors"
              >
                <span className="text-sm font-semibold font-syne">2BHK planning guide</span>
                <ArrowUpRight className="w-4 h-4 text-amber-300 shrink-0" />
              </PageLink>
            </li>
          </ul>
        </div>
      </section>

      <FAQSection title={`${service.name} FAQ`} subtitle={`Common questions about ${service.name}`} faqs={service.faqs} />

      <CTASection
        headline="Ready to Start Designing?"
        subtext="Tell us about your space and which service you're interested in, and we'll get back to you to schedule a consultation."
        buttonText="Book a Design Consultation"
        onOpenConsultation={onOpenConsultation}
      />
    </div>
  );
}
