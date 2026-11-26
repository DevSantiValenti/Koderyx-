// Solo para las cinco demostraciones públicas. No se copia a entregas de clientes.
(() => {
  if (window.self !== window.top) return; // La vista previa embebida no cuenta como una apertura.
  if (!['koderyx.com.ar', 'koderyx.test'].includes(location.hostname)) return; // Una copia entregada a un cliente no envía datos a Koderyx.
  const template = location.pathname.split('/').pop()?.replace(/\.html$/, '') || 'desconocida';
  const id = 'G-Z1E9CFNPXY';
  if (!/^G-[A-Z0-9]+$/.test(id)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
  window.gtag('event', 'gift_demo_view', { template, location: location.pathname });
  document.querySelector('#solicitarModelo')?.addEventListener('click', () => {
    window.gtag('event', 'gift_whatsapp_click', { template, source: 'demo', location: location.pathname });
  });
})();
