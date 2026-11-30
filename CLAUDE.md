# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Qué es

Landing del **CRM propio de Hyper Media Group** (producto SaaS: bandeja
unificada de WhatsApp/Instagram/Messenger/correo/chat web/LinkedIn + llamadas con IA + agentes de IA que
califican leads + embudo + reportes). Es producción, no wiki: no forma parte
de la oferta de servicios de `../wiki/oferta/escalera-de-valor.md` (ahí el
CRM solo aparece como parte del Step 03).

La estructura de secciones sigue como referencia la landing de respond.io/es
(capturada el 2026-11-19). **Se tomó solo la estructura**: el texto es
propio y no se usan sus cifras, testimonios ni logos de clientes.

**Idioma final: inglés.** La versión que se publica va a estar en inglés;
hoy se trabaja y corrige en español (`defaultLang: "es"`) y el inglés se
mantiene a la par en `js/i18n.js`. Al publicar, pasar `defaultLang` a
`"en"`.

## Stack y cómo correrlo

HTML/CSS/JS estático, sin build ni dependencias: se sube la carpeta tal
cual a cualquier host estático. **Deploy en Vercel**: `vercel.json`
(cabeceras de seguridad y caché, URLs limpias) y `.vercelignore` (no
publica este `CLAUDE.md`). Preset "Other", sin build command ni output
directory. Desde esta carpeta: `npx vercel` (preview) y
`npx vercel --prod` (producción).

Vista previa local (las fuentes no cargan bien desde `file://`):

```
python -m http.server 8765
```

y abrir `http://localhost:8765/` (forzar idioma con `?lang=es` / `?lang=en`).

## Arquitectura

- `index.html` — todo el marcado. Ningún texto visible va escrito acá: cada
  nodo de texto lleva `data-i18n="clave"` (o `data-i18n-aria` para
  `aria-label`), y `data-product` donde va el nombre del producto. Los
  íconos son un sprite SVG inline de Lucide (outline) al inicio del body.
- `js/i18n.js` — diccionario `window.I18N = { es: {...}, en: {...} }`.
  **Toda clave nueva va en los dos idiomas.** `{product}` se reemplaza por
  el nombre del producto; las claves terminadas en `_html` se insertan como
  HTML (solo `<em>`/`<br>`).
- `js/config.js` — lo editable sin tocar el marcado: nombre del producto,
  URLs de demo, WhatsApp, prueba gratis (`signupUrl`) e inicio de sesión
  (`loginUrl`), e idioma. La página abre en **español** (`defaultLang:
  "es"`, `followBrowserLang: false`, decisión del usuario 2026-11-21); el
  visitante puede pasar a inglés con el selector.
- `js/main.js` — aplica el idioma (prioridad: `?lang=` → elección guardada
  en localStorage → idioma del navegador solo si `followBrowserLang` →
  `defaultLang`), selector ES/EN, destinos de los CTA (`data-cta="demo" |
  "whatsapp" | "signup" | "login"`), menú móvil, pestañas del recorrido
  (con flechas del teclado), scroll fijo de funciones y animación de
  entrada (`.reveal`; la clase `js-reveal` se pone en el `<head>` para no
  parpadear).
  - **"Prueba gratis" e "Iniciar sesión"** existen en el HTML con `hidden`
    y solo aparecen si su URL está cargada en config. Con prueba gratis, los
    botones de demo pasan a secundarios (como en la referencia) y se ocultan
    los de reemplazo (`.js-nosignup`).
  - **Planes con Stripe (`#planes`)**: 4 tarjetas — Starter US$59/mes,
    Pro US$159/mes, Business US$299/mes (recomendado), Partner
    US$2.999/año. **Los nombres de los planes van siempre en inglés**, en
    los dos idiomas (decisión del usuario 2026-11-28); el contenido sí se
    traduce. Cada botón `data-plan="<plan>"` lleva al Payment Link de
    `plans.<plan>` en config; si falta, lleva a la demo. Los links
    mensuales incluyen la instalación de US$300 como producto puntual;
    Partner la trae incluida.
  - Con algún plan cargado, los botones `data-cta="signup"` aparecen como
    "Ver planes" (claves `*.seeplans`) y bajan a `#planes`. Si se carga
    `subscribeUrl`, van directo a esa URL con las claves `*.subscribe`.
    `signupUrl` (prueba gratis) siempre gana.
  - **Funciones (`#fs`)**: en escritorio (≥920px) la sección mide 300vh y
    el escenario queda `sticky`; el porcentaje scrolleado elige cuál de las
    3 `.fs__item` se ve. En móvil las tres se apilan. Si se agrega una
    cuarta, subir la altura a 400vh en el CSS.

### Estructura (orden de respond.io/es)

Hero centrado con píldora de anuncio → recorrido interactivo de 4 pestañas
dentro del hero (en respond.io es una tarjeta "Explora en 2 minutos" sobre
la captura) → franja de canales (en lugar de logos de clientes) → dolor en
tarjeta partida (visual + lista) → resultados en contenedor bento
(testimonios comentados adentro) → funciones con scroll fijo → recorrido
del cliente (3 tarjetas con visual abajo) → CTA final → footer en columnas
→ botón flotante de WhatsApp (equivale al widget de chat de respond.io).
Omitido a propósito: la sección de G2, porque no hay reseñas propias.
- `css/styles.css` — tokens de marca en `:root`. Marca según
  `../wiki/brand/identidad-visual.md`: Midnight `#050A30`, Blue `#1E42AC`,
  Bone, Silver; Space Grotesk (títulos) + Inter (texto), servidas desde
  `assets/fonts/` (copias de `../sources/tipografias hyper media/`, licencia
  OFL incluida). El logo (`assets/img/logo-hm-white.png`) es blanco sobre
  transparente: sobre fondo claro, recolorear con CSS, no buscar otro
  archivo.

## Reglas de contenido

- **Nada inventado como prueba social.** No agregar cifras de resultados,
  testimonios ni logos de clientes hasta que existan y estén autorizados.
  La sección de testimonios está comentada en `index.html` con la plantilla
  lista. Los datos de las maquetas de la interfaz (nombres, "38 s", "64%")
  son de ejemplo y llevan la etiqueta "Interfaz de ejemplo".
- Los mismos cuidados para afirmaciones sobre el producto que no estén
  confirmadas (integraciones, prueba gratis, precios): ver pendientes.

## Pendientes antes de publicar

- Nombre comercial del producto (hoy "Hyper CRM", nombre de trabajo) →
  `js/config.js`.
- URL de demo y link de WhatsApp → `js/config.js` (hoy apuntan a `#demo`).
- ~~Confirmar que el producto tiene lo que dice la landing~~ — revisado
  contra el CRM real el 2026-11-30: **TikTok no existe** (se sacó; en su
  lugar LinkedIn y Llamadas), integraciones reales = Google Calendar, n8n,
  webhooks, API y MCP (se sacaron "hojas de cálculo" y "formularios"),
  agenda desde Pro, voz solo Business (tope 10 min por llamada), IA
  incluida en todos los planes, paquetes +500 conv US$40 / +100 min US$30
  / +1.000 min US$250 (se compran desde el CRM, no desde la landing).
- Casos reales con cifras y testimonios para reemplazar la sección "El
  cambio" y activar la de testimonios.
- Prueba gratis: hoy la landing no la menciona.
- ~~Links de pago de Stripe de los 4 planes~~ — cargados el 2026-11-30.
  Starter confirmado en Stripe: US$59/mes.
