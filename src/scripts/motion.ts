// Site behaviour. No scroll library and no scroll timeline: nothing moves because the page
// scrolled except the dealt moment inside its own section (assets/moments, mounted below).
// Lifecycle: init() on every page load, teardown() before Astro swaps the page. Everything
// degrades to a complete static page without JS and under prefers-reduced-motion.

type MomentsModule = { mountAll: (root?: ParentNode) => Promise<unknown>; unmountAll: (root?: ParentNode) => void };

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const cleanups: (() => void)[] = [];
let navigating = false;
let moments: Promise<MomentsModule> | null = null;
const loadMoments = () =>
  (moments ??= import(/* @vite-ignore */ `${location.origin}/assets/moments/moments.js`) as Promise<MomentsModule>);

function syncFlags() {
  const h = document.documentElement.classList;
  h.add('js');
  h.toggle('motion', !reduced());
}

/* ---------- Amsterdam clock: today's opening state from the real hours ---------- */
type Hours = { day: number; open: string; close: string }[];
function amsterdamNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) + 1;
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  return { day, minutes };
}
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const short = (t: string) => t.replace(/^0/, '');

function liveStatus() {
  const card = document.querySelector<HTMLElement>('[data-live]');
  if (!card) return;
  const hours: Hours = JSON.parse(card.dataset.hours || '[]');
  const days: string[] = JSON.parse(card.dataset.days || '[]');
  const s = JSON.parse(card.dataset.strings || '{}');
  const state = card.querySelector<HTMLElement>('[data-live-state]');
  const update = () => {
    const { day, minutes } = amsterdamNow();
    const today = hours.find((h) => h.day === day);
    let text = '';
    let open = false;
    if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
      open = true;
      text = s.openUntil.replace('{t}', short(today.close));
    } else if (today && minutes < toMin(today.open)) {
      text = s.opensToday.replace('{t}', short(today.open));
    } else {
      for (let i = 1; i <= 7; i++) {
        const d = ((day - 1 + i) % 7) + 1;
        const next = hours.find((h) => h.day === d);
        if (next) {
          text = s.opensOn.replace('{d}', i === 1 ? s.tomorrow : days[d]).replace('{t}', short(next.open));
          break;
        }
      }
    }
    if (state && text) state.textContent = text;
    card.dataset.open = String(open);
  };
  update();
  const id = window.setInterval(update, 60_000);
  cleanups.push(() => clearInterval(id));
}

function hoursToday() {
  const { day } = amsterdamNow();
  document.querySelectorAll<HTMLTableRowElement>('[data-hours] tr[data-day]').forEach((tr) => {
    const on = (tr.dataset.day || '').split(' ').map(Number).includes(day);
    tr.classList.toggle('is-today', on);
    if (on) tr.setAttribute('aria-current', 'date');
  });
}

/* ---------- Hero entrance: the sash lifts once, on load ---------- */
function enterHero() {
  const els = document.querySelectorAll<HTMLElement>('[data-enter], [data-sash]');
  if (!els.length) return;
  requestAnimationFrame(() => requestAnimationFrame(() => els.forEach((el) => el.classList.add('is-entered'))));
}

/* ---------- Header hairline and the phone action bar, from IntersectionObservers ---------- */
function observers() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const first = document.querySelector<HTMLElement>('main > :first-child');
  if (header && first) {
    const io = new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', e.boundingClientRect.top < -8), {
      threshold: [0, 0.99, 1],
    });
    io.observe(first);
    cleanups.push(() => io.disconnect());
  }
  // the action bar steps away while the hero's own buttons are on screen
  const bar = document.querySelector<HTMLElement>('[data-phonebar]');
  const actions = document.querySelector<HTMLElement>('[data-hero-actions]');
  bar?.classList.remove('is-away');
  if (bar && actions) {
    const io = new IntersectionObserver(([e]) => bar.classList.toggle('is-away', e.isIntersecting));
    io.observe(actions);
    cleanups.push(() => io.disconnect());
  }
}

/* ---------- picture-develops (team page): the print comes up once as it enters ---------- */
function develop() {
  document.querySelectorAll<HTMLElement>('[data-develop]').forEach((el) => {
    if (reduced()) return el.classList.add('is-developed');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add('is-developed');
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(el);
    cleanups.push(() => io.disconnect());
  });
}

/* ---------- The dealt moments (taste kit): mounted per page, unmounted before a swap ---------- */
function mountMoments() {
  if (!document.querySelector('[data-moment]')) return;
  loadMoments()
    .then((m) => m.mountAll(document))
    .catch(() => document.querySelectorAll('[data-moment]').forEach((el) => el.classList.add('mo-safe')));
}

/* ---------- Phone menu ---------- */
function menu() {
  const dialog = document.querySelector<HTMLElement>('[data-menu]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-menu-close]');
  if (!dialog || !openBtn || !closeBtn) return;
  const html = document.documentElement;
  const focusables = () => [...dialog.querySelectorAll<HTMLElement>('a, button')];
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = focusables();
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };
  function open() {
    dialog!.hidden = false;
    html.classList.add('menu-open');
    html.style.overflow = 'hidden';
    openBtn!.setAttribute('aria-expanded', 'true');
    closeBtn!.focus();
    document.addEventListener('keydown', onKey);
  }
  function close() {
    dialog!.hidden = true;
    html.classList.remove('menu-open');
    html.style.overflow = '';
    openBtn!.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', onKey);
    openBtn!.focus();
  }
  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  cleanups.push(() => {
    document.removeEventListener('keydown', onKey);
    html.classList.remove('menu-open');
    html.style.overflow = '';
  });
}

/* ---------- Call-back request form: no health data, no fake success ---------- */
function forms() {
  document.querySelectorAll<HTMLFormElement>('[data-request-form]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('[data-status]');
    const msgs = JSON.parse(form.dataset.messages || '{}');
    const setErr = (name: string, text: string) => {
      const input = form.elements.namedItem(name) as HTMLInputElement | null;
      const out = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
      if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (out) out.textContent = text;
    };
    const onSubmit = async (e: SubmitEvent) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('naam') || '').trim();
      const contact = String(data.get('contact') || '').trim();
      let bad = false;
      setErr('naam', name ? '' : msgs.name); if (!name) bad = true;
      const ok = /@/.test(contact) || contact.replace(/\D/g, '').length >= 9;
      setErr('contact', ok ? '' : msgs.contact); if (!ok) bad = true;
      if (bad) {
        (form.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus();
        return;
      }
      const moment = data.getAll('moment').join(', ');
      const endpoint = form.dataset.endpoint;
      const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (endpoint) {
        if (btn) btn.disabled = true;
        if (status) { status.dataset.state = 'busy'; status.textContent = msgs.busy; }
        try {
          const res = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          if (status) { status.dataset.state = 'sent'; status.textContent = msgs.sent; }
        } catch {
          if (status) { status.dataset.state = 'error'; status.textContent = msgs.failed; }
        } finally {
          if (btn) btn.disabled = false;
        }
        return;
      }
      // No endpoint configured yet: hand the request to the visitor's own e-mail program.
      const body = `${msgs.mailIntro}\n\n${msgs.labelName}: ${name}\n${msgs.labelContact}: ${contact}\n${msgs.labelMoment}: ${moment || '-'}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(msgs.subject)}&body=${encodeURIComponent(body)}`;
      if (status) { status.dataset.state = 'mail'; status.textContent = msgs.mailOpened; }
    };
    form.addEventListener('submit', onSubmit);
    cleanups.push(() => form.removeEventListener('submit', onSubmit));
  });
}

/* ---------- Lifecycle ---------- */
function init() {
  syncFlags();
  enterHero();
  liveStatus();
  hoursToday();
  observers();
  develop();
  mountMoments();
  menu();
  forms();
}

function teardown() {
  cleanups.splice(0).forEach((fn) => fn());
  moments?.then((m) => m.unmountAll(document)).catch(() => {});
}

/* Page transition: a park-green pane rises from the sill while the next page loads, then lifts off it. */
const pane = () => document.querySelector<HTMLElement>('#curtain .curtain__pane');
const curtain = () => document.getElementById('curtain');

document.addEventListener('astro:before-preparation', (e) => {
  navigating = true;
  const c = curtain();
  const p = pane();
  if (!c || !p || reduced()) return;
  const load = e.loader;
  e.loader = async () => {
    c.style.visibility = 'visible';
    const leave = p.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 550, easing: EASE, fill: 'forwards' });
    await Promise.all([leave.finished, load()]);
  };
});
document.addEventListener('astro:before-swap', teardown);
document.addEventListener('astro:page-load', () => {
  init();
  if (!navigating) return;
  navigating = false;
  const c = curtain();
  const p = pane();
  if (!c || !p) return;
  if (reduced()) { c.style.visibility = 'hidden'; return; }
  const lift = p.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { duration: 700, delay: 50, easing: EASE, fill: 'forwards' });
  lift.finished.then(() => {
    c.style.visibility = 'hidden';
    p.getAnimations().forEach((a) => a.cancel());
  });
});
