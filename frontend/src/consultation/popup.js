// The consultation popup, shared by the React pages (App.jsx) and the static city guide and blog
// pages (static.js). Plain DOM, so the static pages do not have to load React for one form.
//
// Every "Book a design consultation" button is a normal link to /#consultation. A click opens the
// popup in place; the hash itself also opens it on any page (shared links, client-side navigation).
import { track, leadSource } from '../lib/tracking.js';

const ENDPOINT = '/api/enquiry.php';
const HASH = '#consultation';
const NOT_SENT = 'Your request was not sent. Please try again, or email us at hello@2bhkinteriors.in.';

export const SEEN_KEY = 'twobhk_seen_consultation_popup';

// Quick qualifying questions. Labels are saved as-is with the lead, so keep them readable.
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

const CSS = `
html:has(dialog.cx[open]){overflow:hidden}
dialog.cx{box-sizing:border-box;width:min(672px,calc(100vw - 24px));max-width:none;max-height:92vh;max-height:92dvh;margin:auto;padding:40px;overflow-y:auto;overscroll-behavior:contain;background:#121212;color:#fff;border:1px solid rgba(255,255,255,.15);font:400 14px/1.6 "Plus Jakarta Sans",system-ui,sans-serif;text-align:left}
dialog.cx::backdrop{background:rgba(0,0,0,.8);backdrop-filter:blur(8px)}
.cx *{box-sizing:border-box}.cx [hidden]{display:none!important}
.cx h2{margin:0 40px 6px 0;font:700 28px/1.2 Syne,"Plus Jakarta Sans",sans-serif;letter-spacing:-.02em;color:#fff;outline:none}
.cx p{margin:0;color:#a3a3a3}.cx a{color:#fff}
.cx .cx-kicker{margin-bottom:6px;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.cx-x{position:absolute;top:20px;right:20px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid rgba(255,255,255,.15);border-radius:50%;background:none;color:#a3a3a3;cursor:pointer}.cx-x:hover{color:#fff;border-color:rgba(255,255,255,.35)}
.cx form{display:grid;grid-template-columns:1fr 1fr;gap:22px 24px;margin:28px 0 0}.cx .cx-wide{grid-column:1/-1}
.cx label{display:block;margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:#a3a3a3}
.cx input,.cx select,.cx textarea{display:block;width:100%;margin:0;padding:12px 14px;border:1px solid rgba(255,255,255,.18);border-radius:0;background-color:#171717;color:#fff;font:400 16px/1.4 "Plus Jakarta Sans",system-ui,sans-serif}
.cx input::placeholder,.cx textarea::placeholder{color:#737373;opacity:1}.cx textarea{resize:vertical}
.cx select{appearance:none;padding-right:38px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a3a3a3' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;background-size:16px}
.cx :is(input,select,textarea,button,a):focus-visible{outline:2px solid #fbbf24;outline-offset:2px}
.cx .cx-hint{margin-top:8px;font-size:12px;color:#8a8a8a}.cx .cx-trap{display:none}
.cx .cx-error{margin-top:20px;padding:12px 14px;border:1px solid rgba(239,68,68,.45);background:rgba(69,10,10,.45);color:#fecaca}
.cx-actions{display:flex;justify-content:flex-end;align-items:center;gap:12px}
.cx-btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:12px 28px;border:0;border-radius:999px;background:#fff;color:#111;font:600 12px/1.3 "Plus Jakarta Sans",system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;cursor:pointer}.cx-btn:hover{background:#e5e5e5}.cx-btn:disabled{opacity:.55;cursor:progress}
.cx .cx-btn{color:#111}.cx .cx-btn.cx-quiet{background:none;color:#a3a3a3}.cx .cx-btn.cx-quiet:hover{color:#fff}
.cx-done{max-width:460px;margin:12px auto 0}.cx-done .cx-center{text-align:center}.cx-done h2{margin:0 0 10px}.cx-done svg{display:block;margin:0 auto 14px}
.cx-contact{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:24px 0 0}.cx .cx-contact .cx-btn{background:#fbbf24}.cx .cx-contact .cx-btn:hover{background:#fcd34d}
.cx-done ol{list-style:none;margin:28px 0;padding:0;counter-reset:n}.cx-done li{position:relative;margin:0 0 16px;padding-left:44px;color:#d4d4d4;counter-increment:n}.cx-done li::before{content:counter(n);position:absolute;left:0;top:0;width:28px;height:28px;border:1px solid rgba(255,255,255,.25);border-radius:50%;font-weight:600;font-size:12px;line-height:26px;text-align:center}.cx-done li b{display:block;color:#fff}
.cx-done .cx-close{margin-top:24px}
@media(max-width:600px){dialog.cx{padding:28px 20px 24px}.cx form{grid-template-columns:1fr;gap:18px}.cx h2{font-size:24px}.cx-x{top:14px;right:14px}.cx-actions{flex-direction:column-reverse}.cx-actions .cx-btn{width:100%}}
`;

const select = (name, label, options, required) => `
  <div${name === 'budget' ? ' class="cx-wide"' : ''}><label for="cx-${name}">${label}</label>
    <select id="cx-${name}" name="${name}"${required ? ' required' : ''}><option value="">Select</option>${options.map((o) => `<option>${o}</option>`).join('')}</select>
    ${name === 'budget' ? '<p class="cx-hint">Your overall budget for furniture, carpentry and finishes, so the design fits it. This is separate from our design fee, which is ₹50–70 per sq ft of carpet area, with a written, fixed quote after the first consultation.</p>' : ''}
  </div>`;

const HTML = `
<button type="button" class="cx-x" data-cx-close aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
<div class="cx-ask">
  <p class="cx-kicker">Private consultation</p>
  <h2 id="cx-title" tabindex="-1" autofocus>Design Your Space With Us</h2>
  <p>Tell us about your home and what you'd like designed. A few quick answers help us prepare, and we'll get back to you to schedule a consultation, online or in person in Bangalore.</p>
  <p class="cx-error" role="alert" hidden></p>
  <form>
    <div><label for="cx-name">Full name *</label><input id="cx-name" name="name" type="text" required maxlength="100" autocomplete="name" placeholder="Your name"></div>
    <div><label for="cx-email">Email address *</label><input id="cx-email" name="email" type="email" required maxlength="254" autocomplete="email" placeholder="you@example.com"></div>
    <div><label for="cx-phone">Phone number *</label><input id="cx-phone" name="phone" type="tel" required maxlength="25" autocomplete="tel" placeholder="Your mobile number"></div>
    <div><label for="cx-city">City / locality *</label><input id="cx-city" name="city" type="text" required maxlength="120" autocomplete="address-level2" placeholder="e.g. Whitefield, Bangalore"></div>
    ${select('homeType', 'Home type *', HOME_TYPES, true)}
    ${select('timing', 'Where are you with the home? *', TIMINGS, true)}
    ${select('budget', 'Rough interiors budget (optional)', BUDGETS, false)}
    <div class="cx-wide"><label for="cx-message">Project notes / vision</label><textarea id="cx-message" name="message" rows="3" maxlength="3000" placeholder="Which rooms, styles you like, anything that isn't working in the space today..."></textarea></div>
    <div class="cx-trap" aria-hidden="true"><label for="cx-website">Leave this field empty</label><input id="cx-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
    <div class="cx-wide cx-actions"><button type="button" class="cx-btn cx-quiet" data-cx-close>Cancel</button><button type="submit" class="cx-btn">Submit request</button></div>
  </form>
</div>
<div class="cx-done" hidden>
  <div class="cx-center">
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m8.5 12.2 2.4 2.4 4.8-5"/></svg>
    <h2 id="cx-done-title" tabindex="-1"></h2>
    <p>Your consultation request has reached 2BHK Interiors. Here is what happens next.</p>
    <div class="cx-contact" hidden></div>
  </div>
  <ol>
    <li><b>We read your details</b>We look at your home type, city and timing so the first conversation is useful.</li>
    <li><b>We contact you to fix a time</b>We get in touch on the phone number or email you gave to schedule the consultation, online or in person in Bangalore.</li>
    <li><b>Your first consultation</b>We talk through your rooms, needs and style. After it, you get a written, fixed quote for the design work.</li>
  </ol>
  <p>While you wait, it helps to keep your floor plan and a few photos of the space handy. Our guide on <a href="/blog/prepare-for-interior-design-consultation/">preparing for a design consultation</a> lists what to bring.</p>
  <div class="cx-center"><button type="button" class="cx-btn cx-close" data-cx-close>Done</button></div>
</div>`;

let dialog = null;
let needsReset = false;

// Resolves only when the server confirms the enquiry was saved; anything else is a failure.
async function send(fields) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 20000);
  let response, data;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields),
      signal: abort.signal,
    });
    data = await response.json();
  } catch (_) {
    throw new Error(NOT_SENT);
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok || data?.saved !== true) throw new Error(data?.message || NOT_SENT);
  return data;
}

function build() {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.append(style);

  dialog = document.createElement('dialog');
  dialog.className = 'cx';
  dialog.setAttribute('aria-labelledby', 'cx-title');
  dialog.innerHTML = HTML;
  document.body.append(dialog);

  const $ = (sel) => dialog.querySelector(sel);
  const [ask, done, form, error, contact, submit] = ['.cx-ask', '.cx-done', 'form', '.cx-error', '.cx-contact', '[type=submit]'].map($);

  const showError = (message) => {
    error.textContent = message;
    error.hidden = !message;
    if (message) error.scrollIntoView({ block: 'nearest' });
  };
  const showStep = (submitted) => {
    ask.hidden = submitted;
    done.hidden = !submitted;
    dialog.setAttribute('aria-labelledby', submitted ? 'cx-done-title' : 'cx-title');
  };

  // The phone and chat links come back from the server with the saved enquiry. They are not in the
  // page or in this file, and a number that has not been configured is simply left out.
  const revealContact = (links) => {
    contact.replaceChildren();
    for (const [key, event] of [['phone', 'phone_call_click'], ['whatsapp', 'whatsapp_click']]) {
      const link = links?.[key];
      if (!link?.href) continue;
      const a = document.createElement('a');
      a.className = 'cx-btn';
      a.href = link.href;
      a.textContent = link.label;
      if (key === 'whatsapp') Object.assign(a, { target: '_blank', rel: 'noopener' });
      a.addEventListener('click', () => track(event, { form: 'consultation' }));
      contact.append(a);
    }
    contact.hidden = !contact.childElementCount;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    const fields = Object.fromEntries(new FormData(form));
    submit.disabled = true;
    submit.textContent = 'Sending...';
    showError('');
    try {
      const data = await send({ ...fields, ...leadSource() });
      // No personal details go to analytics: only the answers to the multiple-choice questions.
      track('generate_lead', {
        form: 'consultation',
        home_type: fields.homeType || 'not_set',
        timing: fields.timing || 'not_set',
        budget: fields.budget || 'not_set',
      });
      const firstName = fields.name.trim().split(/\s+/)[0];
      $('#cx-done-title').textContent = firstName ? `Thank you, ${firstName}` : 'Thank you';
      revealContact(data.contact);
      showStep(true);
      dialog.scrollTop = 0;
      $('#cx-done-title').focus();
    } catch (err) {
      showError(err.message);
    } finally {
      submit.disabled = false;
      submit.textContent = 'Submit request';
    }
  });

  // Browsers fire `close` a frame late, so the reset runs here, at once. It must not run again for the
  // late event: by then the visitor may have reopened the popup.
  const reset = () => {
    if (!needsReset) return;
    needsReset = false;
    // Drop the hash so the same link works again, and start fresh after a completed enquiry.
    if (window.location.hash === HASH) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
    if (!done.hidden) {
      form.reset();
      showError('');
      revealContact(null);
      showStep(false);
    }
    try {
      localStorage.setItem(SEEN_KEY, 'true');
    } catch (_) {}
  };
  const close = () => {
    dialog.close();
    reset();
  };
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[data-cx-close]')) close();
  });
  dialog.addEventListener('cancel', (e) => { // Escape key, or the back gesture on Android
    e.preventDefault();
    close();
  });
  dialog.addEventListener('close', reset);
}

export function openConsultation(method = 'button') {
  if (!dialog) build();
  if (dialog.open) return;
  dialog.showModal();
  needsReset = true;
  dialog.scrollTop = 0;
  track('consultation_open', { method });
}

// Returns a function that removes the listeners again.
export function installConsultationTriggers() {
  const onClick = (e) => {
    const link = e.target.closest?.('a[href*="#consultation"]');
    if (!link || link.hash !== HASH || link.origin !== window.location.origin) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openConsultation('button');
  };
  const onHash = () => {
    if (window.location.hash === HASH) openConsultation('link');
  };
  document.addEventListener('click', onClick);
  window.addEventListener('hashchange', onHash);
  onHash();
  return () => {
    document.removeEventListener('click', onClick);
    window.removeEventListener('hashchange', onHash);
  };
}
