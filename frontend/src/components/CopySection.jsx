import Copy from './Copy';
import Figure from './Figure';

const TONES = {
  dark: 'bg-[#0e0e0e] text-white border-white/10',
  deep: 'bg-[#0b0b0b] text-white border-white/10',
  light: 'tone-light bg-[#f9f9f8] text-[#111111] border-neutral-200',
};

// One H2 section of an approved page: heading on the left, copy on the right.
//   look="cards"  shows a bulleted list as cards
//   aside         extra content under the heading (usually an image)
//   children      extra content after the copy
export default function CopySection({ section, id = section.id, tone = 'dark', look = '', aside, partIds = {}, partMedia = {}, onNavigate, children }) {
  return (
    <section id={id} className={`${TONES[tone]} border-t py-16 sm:py-24 scroll-mt-16`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
        <div className="lg:col-span-4 space-y-8 min-w-0">
          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold font-syne tracking-tight leading-tight text-balance">{section.heading}</h2>
          {aside}
        </div>
        <div className={`lg:col-span-8 space-y-10 min-w-0 ${look === 'cards' ? 'copy-cards' : ''}`}>
          <Copy html={section.html} onNavigate={onNavigate} />
          {section.images.map((image) => <Figure key={image.src} image={image} />)}
          {section.parts.map((part) => (
            <div key={part.id} id={partIds[part.id] || part.id} className="space-y-4 scroll-mt-28 border-t border-current/10 pt-8">
              <h3 className="text-xl sm:text-2xl font-bold font-syne tracking-tight">{part.heading}</h3>
              <Copy html={part.html} onNavigate={onNavigate} />
              {partMedia[part.id]}
            </div>
          ))}
          <Copy html={section.afterHtml} onNavigate={onNavigate} />
          {children}
        </div>
      </div>
    </section>
  );
}
