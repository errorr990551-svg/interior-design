import { MessageCircle } from 'lucide-react';
import config from '../../data/site.config.json';
import { track } from '../lib/tracking';

// Floating WhatsApp chat button. Renders nothing until whatsappNumber (country code + number,
// digits only, e.g. 919876543210) is set in data/site.config.json.
const NUMBER = String(config.whatsappNumber || '').replace(/\D/g, '');
const MESSAGE = config.whatsappMessage || "Hi 2BHK Interiors, I'd like to talk about designing my home.";

export default function WhatsAppButton() {
  if (NUMBER.length < 10) return null;
  return (
    <a
      href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with 2BHK Interiors on WhatsApp"
      onClick={() => track('whatsapp_click', { page: typeof window === 'undefined' ? '' : window.location.pathname })}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-black shadow-lg hover:bg-[#1ebe5b] transition-colors"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
