type EventName = 'click_whatsapp' | 'click_presupuesto' | 'form_submit' | 'project_view' | 'click_portfolio' | 'gift_catalog_view' | 'gift_quote_start' | 'gift_demo_view' | 'gift_whatsapp_click' | 'invitation_page_view' | 'two_moments_view';
declare global { interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[]; } }

export function trackEvent(name: EventName, params: Record<string, string> = {}) {
  try { window.gtag?.('event', name, params); } catch { /* Analytics nunca bloquea la navegación ni el formulario. */ }
}

document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-event]') : null;
  if (!target?.dataset.event) return;
  const params: Record<string, string> = { location: window.location.pathname };
  if (target.dataset.analyticsTemplate) params.template = target.dataset.analyticsTemplate;
  if (target.dataset.analyticsPlan) params.plan = target.dataset.analyticsPlan;
  if (target.dataset.analyticsSource) params.source = target.dataset.analyticsSource;
  trackEvent(target.dataset.event as EventName, params);
  if (target.dataset.event === 'click_whatsapp' && ['/regalos', '/invitaciones'].includes(window.location.pathname.replace(/\/$/, ''))) {
    trackEvent('gift_whatsapp_click', params);
  }
});
const project = document.querySelector<HTMLElement>('[data-project]');
if (project?.dataset.project) trackEvent('project_view', { project: project.dataset.project });
if (window.location.pathname.replace(/\/$/, '') === '/regalos') trackEvent('gift_catalog_view', { location: '/regalos' });
if (window.location.pathname.replace(/\/$/, '') === '/invitaciones') trackEvent('invitation_page_view', { location: '/invitaciones' });
