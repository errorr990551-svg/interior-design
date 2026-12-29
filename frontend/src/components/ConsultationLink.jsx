import { ArrowUpRight } from 'lucide-react';

// A normal link to /#consultation. The click handler in src/consultation/popup.js opens the form in
// place; without JavaScript, or in a new tab, the link still leads to the form.
export default function ConsultationLink({ className = '' }) {
  return (
    <a
      href="/#consultation"
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-colors ${className}`}
    >
      <span>Book a design consultation</span>
      <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
