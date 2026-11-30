// Datos editables de la landing. Todo lo que diga "PENDIENTE" hay que
// confirmarlo con el equipo antes de publicar.
window.CRM_CONFIG = {
  // Nombre comercial del producto — PENDIENTE (nombre de trabajo).
  productName: "Hyper CRM",

  // Destino de los botones "Agendar una demo" — PENDIENTE.
  demoUrl: "#demo",

  // Link de WhatsApp (CTA final, footer y botón flotante),
  // formato https://wa.me/<número> — PENDIENTE.
  whatsappUrl: "#demo",

  // Registro para la prueba gratis. Vacío = los botones "Prueba gratis" no
  // se muestran (hoy no está confirmado que exista) — PENDIENTE.
  signupUrl: "",

  // Links de pago de Stripe de cada plan (Payment Links, formato
  // https://buy.stripe.com/...). Cada botón de la sección "Planes" lleva a
  // su link; si uno está vacío, ese botón lleva a la demo. Cargados 2026-11-30.
  // Starter, Pro y Business: el link debe incluir también la instalación de
  // US$300 (producto puntual). Partner ya la trae incluida.
  plans: {
    starter: "https://buy.stripe.com/5kQ5kwe4Ic8n19S9Lq8Vi0O",  // US$59/mes
    pro: "https://buy.stripe.com/5kQ5kwd0E6O3bOw4r68Vi0P",      // US$159/mes
    business: "https://buy.stripe.com/28E5kwf8Mfkz2dW7Di8Vi0Q", // US$299/mes
    partner: "https://buy.stripe.com/dRm8wI5yc0pFg4M5va8Vi0R",  // US$2.999/año
  },

  // Con algún plan cargado (y signupUrl vacío), los botones del menú, del
  // hero y del CTA final aparecen como "Ver planes" y bajan a la sección de
  // planes. Si se carga una URL acá, esos botones van directo a ella.
  subscribeUrl: "",

  // Acceso de clientes a la app. Vacío = no se muestra "Iniciar sesión" — PENDIENTE.
  loginUrl: "",

  // Idioma con el que abre la página si el visitante no eligió otro
  // (el selector ES/EN siempre está disponible).
  defaultLang: "es",

  // true = si el navegador del visitante está en inglés, abre en inglés.
  // false = siempre abre en defaultLang.
  followBrowserLang: false,
};
