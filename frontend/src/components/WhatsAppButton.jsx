import { MessageCircle } from 'lucide-react';
import { whatsappUrl, track } from '../lib/leads';

// Floating WhatsApp chat button. Renders nothing until a number is set in data/site.config.json.
export default function WhatsAppButton() {
  const href = whatsappUrl();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with 2BHK Interiors on WhatsApp"
      onClick={() => track('whatsapp_click', { page: window.location.pathname })}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-black shadow-lg hover:bg-[#1ebe5b] transition-colors"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
