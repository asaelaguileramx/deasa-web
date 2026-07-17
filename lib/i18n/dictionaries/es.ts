import type { DictKey } from "./en";

/**
 * Spanish for Milestone 1: navigation, major CTAs, financing language, contact
 * actions, and legal disclaimers are intentionally written (not machine-translated).
 * Remaining keys fall back to English via the t() resolver until fully localized.
 */
export const es: Partial<Record<DictKey, string>> = {
  // Navigation
  "nav.inventory": "Inventario",
  "nav.financing": "Financiamiento",
  "nav.sell": "Venda su Auto",
  "nav.trade": "Auto a Cambio",
  "nav.about": "Nosotros",
  "nav.contact": "Contacto",
  "nav.menu": "Menú",
  "nav.close": "Cerrar",

  // Global CTAs
  "cta.browseInventory": "Ver Inventario",
  "cta.exploreFinancing": "Ver Financiamiento",
  "cta.sellYourCar": "Venda su Auto",
  "cta.applySecurely": "Aplique de Forma Segura",
  "cta.continueSecure": "Continuar a la Solicitud Segura",
  "cta.checkRate": "Explore sus Opciones",
  "cta.viewDetails": "Ver detalles",
  "cta.scheduleTestDrive": "Agende una Prueba de Manejo",
  "cta.getDirections": "Cómo llegar",
  "cta.requestEvaluation": "Solicite una Evaluación",

  // Contact
  "contact.call": "Llamar",
  "contact.text": "Texto",
  "contact.whatsapp": "WhatsApp",
  "contact.hours": "Horario",
  "contact.address": "Dirección",
  "contact.talkToPerson": "¿Prefiere hablar con una persona? Hablamos su idioma.",

  // Home
  "home.title": "Autos usados de calidad. Financiamiento sencillo.",
  "home.sub": "Una manera tranquila y honesta de comprar su próximo auto en San Carlos — vea el inventario, revise el financiamiento sin afectar su crédito, o reciba una oferta real por el auto que tiene hoy.",
  "home.value.quality": "Vehículos inspeccionados y de calidad",
  "home.value.financing": "Financiamiento para toda situación de crédito",
  "home.value.bilingual": "Inglés y español, siempre",
  "home.value.local": "Familia local desde 2021",
  "home.paths": "¿Por dónde le gustaría empezar?",

  // Financing
  "fin.eyebrow": "Financiamiento",
  "fin.title": "Financiamiento Disponible. Explore sus Opciones.",
  "fin.sub": "El financiamiento no debería sentirse como un examen que puede reprobar. Vea en dónde está parado, en privado — consultar sus opciones no afecta su puntaje de crédito.",
  "fin.available": "Financiamiento Disponible",
  "fin.allCredit": "Toda Situación de Crédito Considerada",
  "fin.firstTime": "Compradores por Primera Vez Bienvenidos",
  "fin.itin": "Programas con ITIN Pueden Estar Disponibles",
  "fin.noImpact": "Consultar sus opciones no afecta su puntaje de crédito.",
  "fin.step1.h": "Elija un vehículo",
  "fin.step1.p": "Vea el inventario y elija el auto que se ajuste a su vida y presupuesto.",
  "fin.step2.h": "Complete una solicitud segura",
  "fin.step2.p": "Su solicitud se completa a través de nuestra plataforma de financiamiento segura — no se guarda en este sitio.",
  "fin.step3.h": "Revise las opciones disponibles",
  "fin.step3.p": "Vea los programas y términos que nuestros prestamistas pueden ofrecer.",
  "fin.step4.h": "Visítenos y complete la compra",
  "fin.step4.p": "Venga, conozca al equipo y llévese su auto.",

  // Apply intermediate
  "apply.title": "Aplique de Forma Segura",
  "apply.copy": "Su solicitud se completa a través de nuestra plataforma de financiamiento segura.",
  "apply.reassure": "DEASA no recoge ni guarda su número de Seguro Social, ITIN, licencia de conducir, talones de pago, estados de cuenta ni datos de solicitud de crédito en este sitio web.",

  // Inventory (key surfaces)
  "inv.title": "Nuestro Inventario",
  "inv.sub": "Cada vehículo inspeccionado y con precio claro.",
  "inv.search": "Busque año, marca o modelo",
  "inv.filter.make": "Marca",
  "inv.filter.model": "Modelo",
  "inv.filter.body": "Tipo",
  "inv.filter.price": "Precio máximo",
  "inv.filter.mileage": "Millaje máximo",
  "inv.filter.any": "Cualquiera",
  "inv.sort": "Ordenar",
  "inv.clearAll": "Borrar todo",
  "inv.results": "vehículos",
  "inv.empty.h": "Ningún vehículo coincide con esos filtros",
  "inv.empty.p": "Intente ampliar su búsqueda o quitar un filtro.",
  "inv.financingAvailable": "Financiamiento disponible",

  // Sell / Trade
  "sell.title": "Véndanos su Auto",
  "sell.sub": "Reciba una oferta real — sin compromiso. Cuéntenos sobre su auto y le responderemos pronto.",
  "trade.title": "Valor de su Auto a Cambio",
  "trade.sub": "Use su auto actual para su próximo auto. Díganos qué tiene y qué está buscando.",
  "trade.estimateNote": "Cualquier estimado mostrado no es una oferta final. El valor final se confirma tras una evaluación en persona.",
  "form.submit": "Enviar",
  "form.success.h": "Gracias — lo recibimos.",
  "form.success.p": "Un miembro de nuestro equipo se comunicará pronto por su método de contacto preferido.",

  // Desglose de transparencia del VDP (cada cifra etiquetada como estimado)
  "vdp.breakdownTitle": "El precio completo — sin nada oculto",
  "vdp.bd.price": "Precio del auto",
  "vdp.bd.tax": "Impuesto estimado",
  "vdp.bd.reg": "Registro y cargos gubernamentales estimados",
  "vdp.bd.doc": "Cargo de documentos",
  "vdp.bd.total": "Total estimado para llevártelo",
  "vdp.bd.est": "est",
  "vdp.bd.note": "Son estimados para mostrarte el panorama completo desde el inicio. Tus impuestos y cargos exactos se confirman en la compra según tu dirección y el DMV. No agregamos cargos sorpresa.",

  // Preferencias / personalización (en el dispositivo, no sensible)
  "pref.fitsBudget": "dentro de tu presupuesto",
  "pref.reorderedForYou": "Reordenado para ti",
  "pref.basedOnInterest": "según tu interés en",
  "pref.recentlyViewed": "Vistos recientemente",
  "pref.continueTitle": "Continúa donde te quedaste",
  "pref.continueSub": "Autos que viste recientemente.",
  "pref.save": "Guardar",
  "pref.saved": "Guardado",
  "pref.favorite": "Guardar este auto",
  "pref.removeFavorite": "Quitar",

  // Aviso suave de presupuesto (solo tras interés real)
  "aff.q": "¿Quieres ver autos cerca del pago mensual que tienes en mente?",
  "aff.monthly": "Pago mensual",
  "aff.budget": "Presupuesto total",
  "aff.cash": "Compra en efectivo",
  "aff.unsure": "Aún no estoy seguro",
  "aff.optional": "Opcional — puedes cambiarlo cuando quieras.",

  // Historial del vehículo (pendiente de proveedor y URLs por VIN)
  "history.pending": "Reporte de historial — próximamente",

  // Legal
  "legal.disclosuresTitle": "Avisos importantes",
};
