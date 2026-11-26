# Seguimiento de regalos e invitaciones

## Punto de partida

En esta implementación no hay acceso a la propiedad de Google Analytics ni a Search Console; por eso no se puede afirmar cuántas visitas o consultas hubo hasta ahora. Consultar manualmente los últimos 30 a 90 días de ambas herramientas antes de evaluar cambios de conversión. Anotar período, visitas a `/regalos`, visitas a `/invitaciones`, consultas reales y ventas en una copia privada de este registro.

Antes de publicar, comprobar si los cinco cupos de lanzamiento siguen disponibles. La web no lleva un contador de pedidos: la promoción se desactiva manualmente en `src/data/gift-pricing.ts` cuando corresponda.

Los eventos `gift_catalog_view`, `invitation_page_view`, `gift_demo_view`, `gift_quote_start` y `gift_whatsapp_click` muestran pasos del sitio. **Un clic a WhatsApp no significa que la persona haya enviado el mensaje.** Las consultas efectivamente recibidas y las ventas se cargan a mano en `regalos-seguimiento.csv`. Usar un identificador interno por consulta y evitar nombres, teléfonos o contenido privado en el archivo del repositorio.

## Prueba comercial de 30 días

- Semana 1: revisar medición y publicar un video corto de un regalo real en celular, con enlace al catálogo. Guardar fecha, canal y URL de la publicación.
- Semana 2: mostrar la invitación de cumpleaños y la de casamiento en videos separados; enlazar `/invitaciones`.
- Semana 3: mostrar el prototipo «Antes / Después» explicando que la segunda etapa se cotiza aparte. Contactar personalmente a posibles colaboradores solo cuando se decida el mensaje y el canal.
- Semana 4: comparar visitas, aperturas de demo, inicio de presupuesto, clics a WhatsApp, consultas recibidas y ventas por origen. Anotar objeciones y tiempo invertido en cada pedido.

Si casi no hay visitas, mejorar la distribución. Si hay visitas sin avanzar al presupuesto, revisar la claridad y atractivo de la oferta. Si hay clics pero no mensajes, revisar la fricción del contacto. Si hay conversaciones sin ventas, revisar precio, confianza, plazos y alcance antes de añadir funciones. No invertir en publicidad ni en RSVP propio basándose únicamente en clics.

## Antes de cotizar nuevas funciones

La demo «Un enlace, dos momentos» no implica que la actualización posterior al evento esté incluida. Registrar horas de edición, revisión y soporte de los primeros pedidos para calcular un precio sostenible. Confirmar también cuánto tiempo necesita estar publicada cada invitación; el plan actual incluye tres meses, y cualquier extensión se cotiza por separado.
