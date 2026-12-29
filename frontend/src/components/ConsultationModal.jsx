import { useRef, useState } from 'react';
import { X, CheckCircle2, ArrowRight, Loader2, AlertCircle, ChevronDown } from 'lucide-react';
import { submitContact } from '../lib/contact';
import { track, leadSource } from '../lib/tracking';

// Quick qualifying questions. Labels are sent as-is to the lead email, so keep them readable.
const HOME_TYPES = ['1BHK', '2BHK', '3BHK', '4BHK or larger', 'Villa / independent house', 'Only one or two rooms'];
const TIMINGS = [
  'Already living in the home',
  'Have the keys, moving in soon',
  'Possession in the next 3 months',
  'Possession in 3 to 12 months',
  'Just exploring for now',
];
// The client's overall interiors budget (furniture, carpentry, finishes), not the studio's design fee.
const BUDGETS = ['Under ₹5 lakh', '₹5 to 10 lakh', '₹10 to 20 lakh', 'Above ₹20 lakh', 'Not sure yet'];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  company: '', // city / locality (field name kept for the existing API)
  homeType: '',
  timing: '',
  budget: '',
  message: '',
  website: '', // honeypot: hidden from people, filled in by spam bots
};

const LABEL = 'block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2';
const BOX = 'w-full bg-neutral-900 border border-white/15 px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors';
const FIELD = `${BOX} text-white placeholder-neutral-500`;

function Select({ id, label, value, onChange, options, required = false }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <div className="relative">
        <select id={id} required={required} value={value} onChange={(e) => onChange(e.target.value)} className={`${BOX} pr-10 appearance-none cursor-pointer ${value ? 'text-white' : 'text-neutral-500'}`}>
          <option value="">Select</option>
          {options.map((o) => (
            <option key={o} value={o} className="text-white">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
      </div>
    </div>
  );
}

export default function ConsultationModal({ isOpen, onClose }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const dialogRef = useRef(null);

  if (!isOpen) return null;

  const set = (key) => (value) => setFormData((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await submitContact({ ...formData, ...leadSource() });
      // No personal details go to analytics: only the answers to the multiple-choice questions.
      track('generate_lead', {
        form: 'consultation',
        home_type: formData.homeType || 'not_set',
        timing: formData.timing || 'not_set',
        budget: formData.budget || 'not_set',
      });
      setFormSubmitted(true);
      // The form is taller than the thank-you screen on phones: start the confirmation at the top.
      if (dialogRef.current) dialogRef.current.scrollTop = 0;
    } catch (err) {
      console.error('Consultation form submission error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormSubmitted(false);
    setError(null);
    setFormData(EMPTY_FORM);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consultation-title"
        className="relative w-full max-w-2xl bg-[#121212] border border-white/15 text-white rounded-none shadow-2xl p-8 sm:p-10 overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={formSubmitted ? handleReset : onClose}
          type="button"
          aria-label="Close modal"
          className="absolute top-6 right-6 p-2 text-neutral-400 hover:text-white transition-colors border border-white/10 rounded-full hover:border-white/30 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {formSubmitted ? (
          <div className="py-6 space-y-6 animate-fadeIn">
            <div className="text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <h3 id="consultation-title" className="text-2xl font-bold font-syne uppercase tracking-tight">
                Thank you{formData.name ? `, ${formData.name.trim().split(/\s+/)[0]}` : ''}
              </h3>
              <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                Your consultation request has reached 2BHK Interiors. Here is what happens next.
              </p>
            </div>

            <ol className="space-y-4 max-w-md mx-auto text-sm text-neutral-300 leading-relaxed">
              {[
                ['We read your details', 'We look at your home type, city and timing so the first conversation is useful.'],
                ['We contact you to fix a time', `We get in touch on the phone number or email you gave${formData.email ? ` (${formData.email})` : ''} to schedule the consultation, online or in person in Bangalore.`],
                ['Your first consultation', 'We talk through your rooms, needs and style. After it, you get a written, fixed quote for the design work.'],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="shrink-0 w-7 h-7 rounded-full border border-white/25 flex items-center justify-center text-xs font-semibold">{i + 1}</span>
                  <span>
                    <strong className="block text-white font-semibold">{title}</strong>
                    {text}
                  </span>
                </li>
              ))}
            </ol>

            <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed">
              While you wait, it helps to keep your floor plan and a few photos of the space handy. Our guide on{' '}
              <a href="/blog/prepare-for-interior-design-consultation/" className="underline hover:text-white">
                preparing for a design consultation
              </a>{' '}
              lists what to bring.
            </p>

            <div className="text-center">
              <button
                onClick={handleReset}
                className="bg-white text-black font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <span className="text-xs font-semibold tracking-widest text-neutral-400 uppercase font-syne block mb-1">
                PRIVATE CONSULTATION
              </span>
              <h2 id="consultation-title" className="text-2xl sm:text-3xl font-bold font-syne tracking-tight">
                Design Your Space With Us
              </h2>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                Tell us about your home and what you'd like designed. A few quick answers help us prepare, and we'll get back to you to schedule a consultation, online or in person in Bangalore.
              </p>
            </div>

            {error && (
              <div role="alert" className="p-3.5 bg-red-950/40 border border-red-500/40 text-red-200 text-xs flex items-center gap-2.5 rounded">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="consult-name" className={LABEL}>
                    Full Name *
                  </label>
                  <input type="text" required id="consult-name" name="name" value={formData.name} onChange={(e) => set('name')(e.target.value)} placeholder="Your name" autoComplete="name" className={FIELD} />
                </div>
                <div>
                  <label htmlFor="consult-email" className={LABEL}>
                    Email Address *
                  </label>
                  <input type="email" required id="consult-email" name="email" value={formData.email} onChange={(e) => set('email')(e.target.value)} placeholder="you@example.com" autoComplete="email" className={FIELD} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="consult-phone" className={LABEL}>
                    Phone Number *
                  </label>
                  <input type="tel" required id="consult-phone" name="phone" value={formData.phone} onChange={(e) => set('phone')(e.target.value)} placeholder="Your mobile number" autoComplete="tel" className={FIELD} />
                </div>
                <div>
                  <label htmlFor="consult-company" className={LABEL}>
                    City / Locality *
                  </label>
                  <input type="text" required id="consult-company" name="company" value={formData.company} onChange={(e) => set('company')(e.target.value)} placeholder="e.g. Whitefield, Bangalore" autoComplete="address-level2" className={FIELD} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Select id="consult-home" label="Home type *" required value={formData.homeType} onChange={set('homeType')} options={HOME_TYPES} />
                <Select id="consult-timing" label="Where are you with the home? *" required value={formData.timing} onChange={set('timing')} options={TIMINGS} />
              </div>

              <div>
                <Select id="consult-budget" label="Rough interiors budget (optional)" value={formData.budget} onChange={set('budget')} options={BUDGETS} />
                <p className="text-[11px] text-neutral-500 mt-1.5 leading-relaxed">
                  Your overall budget for furniture, carpentry and finishes, so the design fits it. This is separate from our design fee, which is ₹50–70 per sq ft of carpet area, with a written, fixed quote after the first consultation.
                </p>
              </div>

              <div>
                <label htmlFor="consult-message" className={LABEL}>
                  Project Notes / Vision
                </label>
                <textarea
                  rows={3}
                  id="consult-message"
                  name="message"
                  value={formData.message}
                  onChange={(e) => set('message')(e.target.value)}
                  placeholder="Which rooms, styles you like, anything that isn't working in the space today..."
                  className={`${FIELD} resize-none`}
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="consult-website">Leave this field empty</label>
                <input id="consult-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={formData.website} onChange={(e) => set('website')(e.target.value)} />
              </div>

              <p className="text-xs text-neutral-500">
                We use your details only to reply about your home. See our{' '}
                <a href="/privacy/" target="_blank" rel="noopener" className="underline hover:text-neutral-300">privacy policy</a>.
              </p>

              <div className="pt-2 flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white py-3 px-6 transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-white text-black font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
