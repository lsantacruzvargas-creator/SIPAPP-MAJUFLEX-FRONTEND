import { CONTACTO, PRODUCTOS, SITIO, USOS } from "./datos.js";
import { Catalogo, Contacto, Guia, Inicio, NoExiste, Nosotros, Producto, Uso } from "./paginas.jsx";

// Cada ruta produce un HTML propio en el build y una entrada del sitemap.
export const RUTAS = [
  { ruta: "/", titulo: "Majuflex | Mangueras industriales y juntas de caucho en Perú", texto: "Fabricamos en Lima mangueras industriales, juntas flexibles, codos, conexiones y telas de caucho a medida. De 1″ a 24″ y hasta 26 m. Cotiza por WhatsApp.", pagina: <Inicio />, foto: "mangueras-bridadas-planta" },
  { ruta: "/productos/", titulo: "Catálogo de mangueras y productos de caucho | Majuflex", texto: "Catálogo Majuflex: mangueras industriales y extruidas, juntas flexibles, codos, bridas, telas engomadas y rectificado. Fabricación a medida en Lima, Perú.", pagina: <Catalogo />, foto: "mangueras-con-bridas", migas: [["Productos", "/productos/"]] },
  ...PRODUCTOS.map((p) => ({ ruta: `/${p.slug}/`, titulo: p.seoTitulo, texto: p.seoTexto, pagina: <Producto p={p} />, foto: p.foto, servicio: p.nombre, migas: [["Productos", "/productos/"], [p.nombre, `/${p.slug}/`]] })),
  ...USOS.map((u) => ({ ruta: `/mangueras-para/${u.slug}/`, titulo: u.seoTitulo, texto: u.seoTexto, pagina: <Uso u={u} />, foto: u.foto, servicio: `Fabricación de mangueras para ${u.nombre.toLowerCase()}`, migas: [["Mangueras industriales", "/mangueras-industriales/"], [u.nombre, `/mangueras-para/${u.slug}/`]] })),
  { ruta: "/guia-de-mangueras/", titulo: "Cómo elegir una manguera industrial de caucho | Majuflex", texto: "Guía para elegir manguera industrial: qué caucho usar (NR, EPDM, NBR), succión o descarga, cómo medirla, qué conexión lleva y cuándo cambiarla.", pagina: <Guia />, foto: "manguera-extremo-liso", migas: [["Guía de mangueras", "/guia-de-mangueras/"]] },
  { ruta: "/nosotros/", titulo: "Nosotros | Majuflex, fabricantes peruanos de mangueras", texto: "Majuflex S.A.C. fabrica mangueras y juntas de caucho en Puente Piedra, Lima, con laboratorio propio. Es parte del Grupo Lexacaucho.", pagina: <Nosotros />, foto: "manguera-sobre-mandril", migas: [["Nosotros", "/nosotros/"]] },
  { ruta: "/contacto/", titulo: "Contacto y cotizaciones | Majuflex, Puente Piedra, Lima", texto: `Cotiza mangueras y juntas de caucho con Majuflex. WhatsApp ${CONTACTO.whatsappTexto}, central ${CONTACTO.telefonoTexto}. Planta en Puente Piedra, Lima.`, pagina: <Contacto />, foto: "mangueras-lisas", migas: [["Contacto", "/contacto/"]] },
];

export const NO_EXISTE = { ruta: "/404", titulo: "Página no encontrada | Majuflex", texto: "", pagina: <NoExiste />, noindex: true };

export const buscar = (camino) => RUTAS.find((r) => r.ruta === (camino.endsWith("/") ? camino : `${camino}/`)) || NO_EXISTE;

const empresa = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITIO}/#empresa`,
  name: "Majuflex",
  legalName: CONTACTO.razonSocial,
  taxID: CONTACTO.ruc,
  url: `${SITIO}/`,
  logo: `${SITIO}/sitio/logo.png`,
  image: `${SITIO}/sitio/og.jpg`,
  description: "Fabricante peruano de mangueras industriales, juntas flexibles, codos, conexiones y telas engomadas de caucho.",
  telephone: CONTACTO.telefono,
  email: CONTACTO.correo,
  address: { "@type": "PostalAddress", streetAddress: CONTACTO.direccion, addressLocality: CONTACTO.distrito, addressRegion: CONTACTO.ciudad, addressCountry: "PE" },
  areaServed: { "@type": "Country", name: "Perú" },
  parentOrganization: { "@type": "Organization", name: "Grupo Lexacaucho", url: "https://lexacaucho.com/" },
  sameAs: [CONTACTO.facebook],
};

export function datosEstructurados(r) {
  const grafo = [empresa];
  if (r.ruta === "/") grafo.push({ "@type": "WebSite", "@id": `${SITIO}/#web`, name: "Majuflex", url: `${SITIO}/`, inLanguage: "es-PE", publisher: { "@id": empresa["@id"] } });
  if (r.ruta === "/productos/") grafo.push({ "@type": "ItemList", name: "Productos de Majuflex", itemListElement: PRODUCTOS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.nombre, url: `${SITIO}/${p.slug}/` })) });
  if (r.servicio) grafo.push({ "@type": "Service", name: r.servicio, description: r.texto, url: SITIO + r.ruta, image: `${SITIO}/sitio/${r.foto}.webp`, provider: { "@id": empresa["@id"] }, areaServed: empresa.areaServed });
  if (r.migas) grafo.push({ "@type": "BreadcrumbList", itemListElement: [["Inicio", "/"], ...r.migas].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITIO + u })) });
  return { "@context": "https://schema.org", "@graph": grafo };
}
