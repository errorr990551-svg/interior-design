import { Mail, MapPin } from 'lucide-react';
import ConsultationLink from './ConsultationLink';
import Copy from './Copy';
import { BUSINESS } from '../site';

// Closing call to action. Approved pages pass `html` (their own closing text and button);
// the other pages pass `subtext`.
export default function CTASection({ headline, subtext, html }) {
  return (
    <section className="relative bg-[#090909] text-white py-20 sm:py-28 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/about_banner.jpg"
          alt=""
          width="1376"
          height="768"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-15 filter brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#090909] via-transparent to-[#090909]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center space-y-8">
        <h2 className="text-[clamp(1.5rem,8vw,2.25rem)] sm:text-5xl lg:text-6xl font-extrabold font-syne tracking-tight leading-tight text-balance">
          {headline}
        </h2>

        {html ? (
          <Copy html={html} className="copy-lead max-w-2xl mx-auto" />
        ) : (
          <>
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto font-light leading-relaxed">{subtext}</p>
            <ConsultationLink className="bg-amber-400 hover:bg-amber-300 text-black px-9 py-4" />
          </>
        )}

        <div className="pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm font-syne tracking-wider text-neutral-400">
          <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 py-2 -my-2 hover:text-white">
            <Mail className="w-4 h-4 text-amber-400" />
            <span>{BUSINESS.email}</span>
          </a>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>{BUSINESS.city}, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
