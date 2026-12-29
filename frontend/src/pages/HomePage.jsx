import Copy from '../components/Copy';
import CopySection from '../components/CopySection';
import Figure from '../components/Figure';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import page from '../../content/pages/home.md';

const STUDIO_DESK = {
  src: '/images/home_studio_desk.jpg', width: 1200, height: 896,
  alt: 'Floor plan, fabric swatches and a tablet showing a bedroom render on a design desk',
  caption: 'Illustrative image',
};
const PROCESS = [
  { src: '/images/process-02.jpg', width: 576, height: 1024, alt: 'Mood board collage of striped fabric, wood, stone and metal samples' },
  { src: '/images/process-03.jpg', width: 682, height: 1024, alt: 'Flat lay of stone, wood, fabric and tile samples' },
];
const MOOD_BOARD = { src: '/images/service_moodboard.jpg', width: 1200, height: 896, alt: 'Interior mood board with material and fabric swatches' };
const MATERIALS = [
  { src: '/images/material_wood.jpg', alt: 'Wood and veneer samples' },
  { src: '/images/material_stone.jpg', alt: 'Stone countertop samples' },
  { src: '/images/material_brass.jpg', alt: 'Brass wall panel beside a stone surface and a textured fabric' },
  { src: '/images/material_textile.jpg', alt: 'Upholstery fabric swatches' },
];
const RENDERS = [
  { src: '/images/portfolio/p01-1.jpg', width: 960, height: 540, alt: '3D render of a sage and oak bedroom', caption: '3D render: sage and oak bedroom' },
  { src: '/images/portfolio/p03-1.jpg', width: 853, height: 651, alt: '3D render of a walnut cove master bedroom', caption: '3D render: walnut cove master bedroom' },
  { src: '/images/portfolio/p05-1.jpg', width: 1002, height: 635, alt: '3D render of a study room with window seat', caption: '3D render: study room with window seat' },
  { src: '/images/portfolio/p15-1.jpg', width: 1152, height: 648, alt: '3D render of a living room with herringbone feature wall', caption: '3D render: living room with herringbone feature wall' },
];

export default function HomePage({ onNavigate }) {
  const [scope, fee, process, compact, materials, work, places] = page.sections;

  return (
    <>
      <section className="relative min-h-[92svh] flex items-center pt-32 pb-20 overflow-hidden bg-[#0e0e0e]">
        <div className="absolute inset-0">
          <img
            src="/images/home_hero_bg.jpg"
            alt="Illustrative image of a dark-toned living room with panelled walls and sheer curtains"
            width="1376"
            height="768"
            fetchpriority="high"
            className="w-full h-full object-cover object-center brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0e0e0e] via-black/30 to-black/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full space-y-7">
          <h1 className="max-w-5xl text-[clamp(2.125rem,10vw,3rem)] sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-syne leading-[1.05] text-balance">
            {page.h1}
          </h1>
          <Copy html={page.introHtml} onNavigate={onNavigate} className="copy-lead copy-hero max-w-3xl" />
        </div>
        <span className="absolute z-10 bottom-4 right-6 text-[11px] text-white/60">Illustrative image</span>
      </section>

      <CopySection section={scope} tone="light" onNavigate={onNavigate} aside={<Figure image={STUDIO_DESK} />} />
      <CopySection section={fee} onNavigate={onNavigate} />
      <CopySection
        section={process}
        id="process"
        tone="light"
        onNavigate={onNavigate}
        aside={
          <div className="grid grid-cols-2 gap-4 max-w-md">
            {PROCESS.map((image) => <Figure key={image.src} image={image} imgClassName="aspect-3/5 object-cover" />)}
          </div>
        }
      />
      <CopySection section={compact} look="cards" onNavigate={onNavigate} />
      <CopySection section={materials} tone="light" onNavigate={onNavigate} aside={<Figure image={MOOD_BOARD} />}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MATERIALS.map((image) => <Figure key={image.src} image={{ ...image, width: 1024, height: 1024 }} />)}
        </div>
      </CopySection>
      <CopySection section={work} id="work" tone="deep" onNavigate={onNavigate}>
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold font-syne tracking-tight">Designs shown as 3D renders</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {RENDERS.map((image) => <Figure key={image.src} image={image} imgClassName="aspect-16/10 object-cover" />)}
          </div>
        </div>
      </CopySection>
      <CopySection section={places} id="where-we-work" onNavigate={onNavigate} />

      <FAQSection title={page.faqHeading} faqs={page.faqs} />
      <CTASection headline={page.closing.heading} html={page.closing.html} />
    </>
  );
}
