import CopySection from '../components/CopySection';
import Figure from '../components/Figure';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import PageHero from '../components/PageHero';

const TONES = ['light', 'dark'];

// Service pages written as approved copy (2D space planning, online interior design).
export default function ServiceCopyPage({ service, onNavigate }) {
  const { copy } = service;
  return (
    <>
      <PageHero
        page={copy}
        trail={[{ page: 'home', name: 'Home' }, { page: 'services', name: 'Services' }]}
        current={service.name}
        onNavigate={onNavigate}
        figure={service.image && <Figure image={service.image} eager />}
      />
      {copy.sections.map((section, i) => (
        <CopySection key={section.id} section={section} tone={TONES[i % 2]} look={service.cardSections?.includes(section.id) ? 'cards' : ''} onNavigate={onNavigate} />
      ))}
      <FAQSection title={copy.faqHeading} faqs={copy.faqs} />
      <CTASection headline={copy.closing.heading} html={copy.closing.html} />
    </>
  );
}
