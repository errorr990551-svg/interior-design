import { BookOpen, ArrowRight } from 'lucide-react';

// Hand-picked links into the blog and city guides (static pages, so plain <a href>).
const guides = [
  { href: '/blog/what-decides-2bhk-interior-cost/', kicker: 'Costs', title: 'What decides the cost of 2BHK interiors?', text: 'The scope, materials, finishes and hardware that make two quotes for the same flat differ.' },
  { href: '/blog/how-interior-designers-charge/', kicker: 'Costs', title: 'How interior designers charge', text: 'Flat, per-square-foot, percentage and turnkey fees, and what each model means for you.' },
  { href: '/blog/new-flat-possession-checklist/', kicker: 'Before you start', title: 'New flat possession checklist', text: 'Walls, damp, plumbing, wiring and snags to check before any interior work begins.' },
  { href: '/blog/how-to-review-3d-interior-designs/', kicker: 'Process', title: 'How to review 3D interior designs', text: 'Check scale, walkways, storage and lighting in your renders while changes are still free.' },
  { href: '/blog/2bhk-kitchen-layouts/', kicker: 'Kitchen', title: '2BHK kitchen layouts compared', text: 'Straight, L-shaped, parallel or U: how to pick a layout for the kitchen you actually have.' },
  { href: '/blog/dining-area-design-2bhk/', kicker: 'Dining', title: 'Dining area design for a 2BHK', text: 'Table shapes, benches or chairs, crockery storage and lighting for a small dining zone.' },
  { href: '/blog/curtains-and-blinds-for-2bhk/', kicker: 'Windows', title: 'Curtains vs blinds, room by room', text: 'Roller, Roman and wooden blinds against sheer and blackout curtains, with rail tips.' },
  { href: '/blog/master-bedroom-design-2bhk/', kicker: 'Bedroom', title: 'Master bedroom design for a 2BHK', text: 'Bed placement, wardrobe walls, dressing space and lighting for a calm main bedroom.' },
];

export default function GuidesSection() {
  return (
    <section className="bg-[#0e0e0e] text-white py-24 sm:py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-amber-300 bg-amber-400/10 border border-amber-300/20 px-3 py-1 rounded-full uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Planning guides</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-syne tracking-tight leading-tight">Read Before You Plan Your 2BHK</h2>
          </div>
          <p className="lg:col-span-6 text-sm sm:text-base text-neutral-400 leading-relaxed font-light self-end">
            Practical guides on costs, layouts and materials, written from the decisions we work through with clients. Planning in another city? Our city guides cover local climate and building conditions.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {guides.map((g) => (
            <li key={g.href}>
              <a href={g.href} className="group h-full flex flex-col gap-3 p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-amber-300/50 transition-colors">
                <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300">{g.kicker}</span>
                <span className="text-lg font-bold font-syne leading-snug text-white">{g.title}</span>
                <span className="text-sm text-neutral-400 leading-relaxed font-light">{g.text}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a href="/blog/" className="inline-flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200">
            All planning guides <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a href="/interior-design/" className="inline-flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-amber-300 hover:text-amber-200">
            City guides across India <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
