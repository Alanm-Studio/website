// Cuenta los clics en los links de WhatsApp y de mail de todo el sitio.
// Se manda a Vercel Analytics (eventos personalizados, requieren plan Pro de Vercel)
// y también a Google Analytics 4, que ya está instalado y los registra gratis.
import { track } from '@vercel/analytics';

declare global { interface Window { gtag?: (...args: unknown[]) => void } }

const WHATSAPP = /^https?:\/\/(wa\.me|api\.whatsapp\.com|(web\.)?whatsapp\.com)\//i;

document.addEventListener('click', (e) => {
  const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const name = WHATSAPP.test(href) ? 'whatsapp_click' : /^mailto:/i.test(href) ? 'email_click' : null;
  if (!name) return;
  const page = location.pathname;
  track(name, { page });
  window.gtag?.('event', name, { page_path: page, link_url: href.split('?')[0] });
}, { capture: true });
