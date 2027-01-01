import { useState } from 'react';
import { ArrowUpRight, ArrowUp, Send, CheckCircle2, MapPin, Phone, Mail, Loader2 } from 'lucide-react';
import PageLink from './PageLink';
import { BUSINESS } from '../site';
import { submitContact } from '../lib/contact';
import { track } from '../lib/tracking';

// Set when the page is built (prerender) and matches on hydration within the same year.
const BUILD_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate, onOpenConsultation }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  // Sends the address to the same inbox as consultation requests, so sign-ups aren't silently dropped.
  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    setError(null);
    try {
      await submitContact({ name: 'Newsletter sign-up', email: email.trim(), message: 'Footer newsletter sign-up' });
      track('sign_up', { method: 'newsletter' });
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const locations = [
    { area: 'BANGALORE STUDIO', detail: 'Consultations in person or over a call' },
    { area: 'ACROSS INDIA', detail: 'Mood boards, 2D layouts and 3D renders online' },
  ];

  const socialLinks = [
    { name: 'Instagram', href: BUSINESS.social.instagram },
    { name: 'Pinterest', href: BUSINESS.social.pinterest },
    { name: 'LinkedIn', href: BUSINESS.social.linkedin },
    { name: 'Houzz', href: BUSINESS.social.houzz },
  ].filter((link) => link.href);

  return (
    <footer id="contact" className="bg-[#080808] text-white pt-24 pb-12 border-t border-white/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Call to Action & Newsletter Box */}
        <div className="pb-20 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-amber-300 font-syne">
              DESIGN CONSULTATION
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-syne tracking-tight text-white leading-tight">
              Design notes, <br />
              by email
            </h2>
            <p className="text-sm text-neutral-400 font-light max-w-md">
              Occasional notes on planning and finishing apartments, plus new rooms from our portfolio. No spam; unsubscribe any time.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="bg-neutral-900 border border-amber-400/40 rounded-2xl p-6 flex items-center gap-4 text-amber-300 animate-fadeIn">
                <CheckCircle2 className="w-6 h-6 shrink-0 text-amber-400" />
                <div>
                  <p className="font-semibold text-sm">Thanks for signing up</p>
                  <p className="text-xs text-neutral-400">We'll be in touch at the address you gave us.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-neutral-900/90 border border-white/20 rounded-full px-6 py-4 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors flex-1"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="bg-amber-400 text-black font-semibold text-xs uppercase tracking-widest px-8 py-4 rounded-full hover:bg-amber-300 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <span>{sending ? 'Sending' : 'Subscribe'}</span>
                  {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </form>
            )}
            {error && <p className="text-xs text-red-300 mt-3" role="alert">{error}</p>}
            <p className="text-xs text-neutral-500 mt-3">
              See our <a href="/privacy/" className="underline hover:text-neutral-300">privacy policy</a> for how we use your email.
            </p>
          </div>
        </div>

        {/* Middle Navigation & Studio Details */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-white/10">
          {/* Brand Logo & Statement */}
          <div className="md:col-span-4 space-y-6">
            <PageLink
              page="home"
              onNavigate={onNavigate}
              aria-label="2BHK Interiors home"
              className="text-3xl font-syne text-white block hover:opacity-80 transition-opacity text-left cursor-pointer"
            >
              <span className="font-extrabold tracking-tight text-amber-300">2BHK</span>
              <span className="font-light tracking-[0.25em] text-neutral-200 text-2xl uppercase ml-2.5">INTERIORS</span>
            </PageLink>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light max-w-sm">
              Residential interior design studio in Bangalore, designing homes across India: mood boards, scaled 2D layouts and photorealistic 3D visualisation.
            </p>

            <address className="not-italic space-y-2 text-xs text-neutral-300 font-syne">
              {BUSINESS.phone && (
                <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 py-2 -my-2 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>{BUSINESS.phone}</span>
                </a>
              )}
              {BUSINESS.email && (
                <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 py-2 -my-2 hover:text-white">
                  <Mail className="w-3.5 h-3.5 text-amber-400" />
                  <span>{BUSINESS.email}</span>
                </a>
              )}
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{BUSINESS.city}, {BUSINESS.region}, India</span>
              </div>
            </address>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest bg-amber-400 text-black px-6 py-3 rounded-full hover:bg-amber-300 transition-all cursor-pointer"
              >
                <span>Book Consultation</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Active Localities */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-amber-300 font-syne block">
              WHERE WE WORK
            </span>
            <div className="grid grid-cols-2 gap-6 pt-2">
              {locations.map((loc) => (
                <div key={loc.area} className="space-y-1">
                  <span className="text-xs font-bold font-syne text-white tracking-wide lg:tracking-wider block">
                    {loc.area}
                  </span>
                  <span className="text-xs text-neutral-400 font-light block leading-normal">
                    {loc.detail}
                  </span>
                </div>
              ))}
            </div>
            <PageLink
              page="service-online-interior-design"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1 py-2 text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              <span>How online design works</span>
              <ArrowUpRight className="w-3 h-3" />
            </PageLink>
          </div>

          {/* Page Links */}
          <div className="md:col-span-2 space-y-4">
            <span className="text-xs font-semibold tracking-wide lg:tracking-widest uppercase text-amber-300 font-syne block">
              NAVIGATION
            </span>
            <ul className="space-y-3 pt-2">
              <li>
                <PageLink
                  page="home"
                  onNavigate={onNavigate}
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  Home
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="about"
                  onNavigate={onNavigate}
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  About Studio
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="services"
                  onNavigate={onNavigate}
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  Services
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="portfolio"
                  onNavigate={onNavigate}
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  Portfolio
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="guide-2bhk"
                  onNavigate={onNavigate}
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  2BHK Planning Guide
                </PageLink>
              </li>
              <li>
                <a
                  href="/interior-design/"
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  City Guides
                </a>
              </li>
              <li>
                <a
                  href="/blog/"
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="/2bhk-interiors-portfolio.pdf"
                  download="2bhk-interiors-portfolio.pdf"
                  className="text-xs text-amber-300 font-semibold hover:text-amber-200 transition-colors inline-flex items-center gap-1"
                >
                  <span>Download our portfolio (PDF)</span>
                </a>
              </li>
              <li>
                <PageLink
                  page="home" hash="process"
                  onNavigate={onNavigate}
                  className="text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  Our Process
                </PageLink>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
          <div className="md:col-span-2 space-y-4">
            <span className="text-xs font-semibold tracking-widest uppercase text-amber-300 font-syne block">
              CONNECT
            </span>
            <ul className="space-y-3 pt-2">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-amber-300 transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          )}
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {BUILD_YEAR} 2BHK Interiors. All rights reserved. Exclusively residential design. ·{' '}
            <a href="/privacy/" className="hover:text-neutral-300 underline-offset-2 hover:underline">Privacy policy</a>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-neutral-300 hover:text-white transition-colors py-2 px-4 rounded-full border border-white/10 hover:border-amber-400/40 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-amber-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
