import { MapPin, Globe, ArrowUpRight } from 'lucide-react';
import PageLink from './PageLink';

const steps = [
  { title: 'Online consultation', text: "A video call about your home, using your floor plan, photos and the furniture you're keeping." },
  { title: '2D layout', text: 'Furniture, storage, switch and plumbing points planned to scale, after the look is agreed on a mood board.' },
  { title: '3D renders', text: 'Each room rendered with your materials and reviewed together on a call.' },
  { title: 'Handover to a local contractor', text: 'Dimensioned drawings, renders and a material specification your contractor can price and build from.' },
];

const localities = [
  'Indiranagar & Domlur',
  'Koramangala & HSR Layout',
  'Whitefield & Marathahalli',
  'Sarjapur Road & Bellandur',
  'Jayanagar & JP Nagar',
  'Hebbal & Yelahanka',
];

export default function WhereWeWorkSection({ onOpenConsultation, onNavigate }) {
  return (
    <section id="where-we-work" className="bg-[#0b0b0b] text-white py-24 sm:py-32 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-semibold uppercase tracking-widest text-amber-300 font-syne">
              <Globe className="w-3.5 h-3.5" />
              <span>BANGALORE STUDIO, HOMES ACROSS INDIA</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold font-syne tracking-tight leading-tight">
              Designing Your Home From Anywhere in India
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
              2BHK Interiors is based in Bangalore and designs homes across India. The whole design process runs online, so you can complete it from any city, or from abroad. Only site measurement and execution are arranged locally.
            </p>

            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {steps.map((step, i) => (
                <li key={step.title} className="p-5 rounded-2xl bg-[#141414] border border-white/10 space-y-2">
                  <span className="text-xs font-mono text-amber-300">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-base font-bold font-syne">{step.title}</h3>
                  <p className="text-sm text-neutral-400 font-light leading-relaxed">{step.text}</p>
                </li>
              ))}
            </ol>

            <div className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-2 pt-2">
              <PageLink page="service-online-interior-design" onNavigate={onNavigate} className="inline-flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200">
                <span>How online design works</span>
                <ArrowUpRight className="w-4 h-4" />
              </PageLink>
              <PageLink page="services" onNavigate={onNavigate} className="inline-flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200">
                <span>All services</span>
                <ArrowUpRight className="w-4 h-4" />
              </PageLink>
              <PageLink page="guide-2bhk" onNavigate={onNavigate} className="inline-flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200">
                <span>2BHK planning guide</span>
                <ArrowUpRight className="w-4 h-4" />
              </PageLink>
              <a href="/interior-design/" className="inline-flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200">
                <span>City guides</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-5 sm:p-10 rounded-3xl bg-[#141414] border border-white/10 space-y-8">
              <div className="space-y-2">
                <h3 className="flex items-center gap-2 text-lg sm:text-xl font-bold font-syne uppercase tracking-wide text-amber-300">
                  <MapPin className="w-5 h-5 shrink-0" />
                  <span>In Bangalore</span>
                </h3>
                <p className="text-sm text-neutral-400 font-light">
                  Consultations can be in person or over a call. Neighbourhoods we work in include:
                </p>
              </div>

              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:gap-4">
                {localities.map((loc) => (
                  <div key={loc} className="flex items-center gap-2.5 p-3 sm:p-3.5 min-w-0 rounded-xl bg-white/5 border border-white/5">
                    <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                    <span className="min-w-0 text-xs sm:text-sm font-medium text-neutral-200 break-words">{loc}</span>
                  </div>
                ))}
              </div>

              <a
                href="/interior-design/karnataka/bengaluru/"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200"
              >
                <span>2BHK interior cost in Bangalore</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-neutral-400">Planning a home in another city?</span>
                <button
                  onClick={onOpenConsultation}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-amber-400 text-black text-xs font-bold uppercase tracking-widest hover:bg-amber-300 transition-all cursor-pointer"
                >
                  Book an Online Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
