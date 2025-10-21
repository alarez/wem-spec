# Web Eco‑Mode (WEM) — Especificación mínima v0.1 (Borrador)

## Alcance
Define descubrimiento + API de activación para habilitar un modo de bajo impacto.

## Descubrimiento (MUST)
Un sitio compatible DEBE señalar soporte vía meta o bandera JS.

## Activación (MUST)
Un sitio compatible DEBE exponer `window.enableWebEcoMode()`.

## Impactos no normativos (MAY)
Reducir movimiento, degradar assets, pausar media, detener polling, diferir lógica no crítica.

## Restricciones (MUST)
No eliminar contenido esencial; mantener WCAG 2.1 AA; permitir revertir al usuario.

## Estado
Borrador para revisión y prototipos — no normativo.
