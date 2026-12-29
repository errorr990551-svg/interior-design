import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import CopySection from '../components/CopySection';
import Figure from '../components/Figure';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';
import page from '../../content/pages/services.md';

const RENDER = { src: '/images/service_3d_render.jpg', width: 1376, height: 768 };
const MOOD_BOARD = { src: '/images/service_moodboard.jpg', width: 1200, height: 896, alt: 'Interior mood board with material and fabric swatches' };

// Section ids that earlier versions of this page used, kept so old links still land in the right place.
const PART_IDS = {
  'mood-boards-and-concept-styling': 'mood-boards',
  '2d-interior-design-and-space-planning': '2d-space-planning',
  '3d-interior-design-and-visualisation': '3d-visualisation',
};

const LIGHT = {
  day: { label: 'Daylight', Icon: Sun, alt: '3D render of a bedroom shown in natural daylight', caption: '3D render: a bedroom shown in natural daylight', filter: '' },
  evening: { label: 'Evening', Icon: Moon, alt: '3D render of a bedroom shown in evening light', caption: '3D render: a bedroom shown in evening light', filter: 'brightness-75 contrast-125 saturate-110' },
};

function LightingToggle() {
  const [mode, setMode] = useState('day');
  const light = LIGHT[mode];
  return (
    <div className="relative">
      <Figure image={{ ...RENDER, alt: light.alt, caption: light.caption }} imgClassName={`transition-all duration-700 ${light.filter}`} />
      <div className="absolute top-3 right-3 flex gap-1 p-1 rounded-full bg-black/80 border border-white/20">
        {Object.entries(LIGHT).map(([key, { label, Icon }]) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
            className={`flex items-center gap-1.5 min-h-9 px-3 rounded-full text-xs font-semibold cursor-pointer transition-colors ${mode === key ? 'bg-amber-400 text-black' : 'text-neutral-300 hover:text-white'}`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ServicesPage({ onNavigate }) {
  const [fee, services, fit, revisions, handover, timelines, remote] = page.sections;

  return (
    <>
      <PageHero
        page={page}
        trail={[{ page: 'home', name: 'Home' }]}
        current="Services"
        onNavigate={onNavigate}
        background={
          <div className="absolute inset-0">
            <img src={RENDER.src} width={RENDER.width} height={RENDER.height} alt="3D render of a bedroom with a wood-panelled headboard wall" fetchpriority="high" className="w-full h-full object-cover brightness-[0.6]" />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 bg-linear-to-t from-[#0e0e0e] via-black/30 to-black/60" />
            <span className="absolute bottom-4 right-6 text-[11px] text-white/60">3D render</span>
          </div>
        }
      />
      <CopySection section={fee} tone="light" onNavigate={onNavigate} />
      <CopySection
        section={services}
        onNavigate={onNavigate}
        partIds={PART_IDS}
        partMedia={{
          'mood-boards-and-concept-styling': <Figure image={MOOD_BOARD} className="max-w-xl pt-2" />,
          '3d-interior-design-and-visualisation': <div className="max-w-xl pt-2"><LightingToggle /></div>,
        }}
      />
      <CopySection section={fit} tone="light" onNavigate={onNavigate} />
      <CopySection section={revisions} onNavigate={onNavigate} />
      <CopySection section={handover} tone="deep" onNavigate={onNavigate} />
      <CopySection section={timelines} tone="light" onNavigate={onNavigate} />
      <CopySection section={remote} onNavigate={onNavigate} />
      <FAQSection title={page.faqHeading} faqs={page.faqs} />
      <CTASection headline={page.closing.heading} html={page.closing.html} />
    </>
  );
}
