// Escribe un HTML completo por página de la web pública, para que Google lea
// el contenido sin ejecutar JavaScript. Corre al final de `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { ACTUALIZADO, CONTACTO, NO_EXISTE, PRODUCTOS, RUTAS, SITIO, USOS, css, datosEstructurados, html } from "../dist-ssr/servidor.js";

const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const plantilla = readFileSync("dist/index.html", "utf8");
const MARCA = /<!--cabecera-->[\s\S]*<!--\/cabecera-->/;
if (!MARCA.test(plantilla) || !plantilla.includes('<div id="root"></div>')) throw new Error("index.html perdió las marcas del prerender");

// email_off: Cloudflare reemplaza los correos por un código que solo se lee con
// JavaScript; así el correo de ventas queda visible para buscadores.
function documento(r) {
  const url = SITIO + r.ruta;
  const cabecera = [
    `<title>${esc(r.titulo)}</title>`,
    r.noindex ? '<meta name="robots" content="noindex" />' : `<meta name="description" content="${esc(r.texto)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Majuflex" />
    <meta property="og:locale" content="es_PE" />
    <meta property="og:title" content="${esc(r.titulo)}" />
    <meta property="og:description" content="${esc(r.texto)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITIO}/sitio/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(datosEstructurados(r)).replace(/</g, "\\u003c")}</script>`,
    '<link rel="preload" href="/fonts/mona-sans.woff2" as="font" type="font/woff2" crossorigin />',
    `<style id="css-sitio">${css}</style>`,
  ].join("\n    ");
  return plantilla.replace(MARCA, () => cabecera).replace('<div id="root"></div>', () => `<!--email_off--><div id="root">${html(r)}</div><!--/email_off-->`);
}

for (const r of RUTAS) {
  mkdirSync(`dist${r.ruta}`, { recursive: true });
  writeFileSync(`dist${r.ruta}index.html`, documento(r));
}
writeFileSync("dist/404.html", documento(NO_EXISTE));

writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${RUTAS.map((r) => `  <url><loc>${SITIO}${r.ruta}</loc><lastmod>${ACTUALIZADO}</lastmod><image:image><image:loc>${SITIO}/sitio/${r.foto}.webp</image:loc></image:image></url>`).join("\n")}
</urlset>
`);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);
writeFileSync("dist/llms.txt", `# Majuflex S.A.C.

> Fabricante peruano de mangueras industriales, juntas flexibles y productos de caucho a medida. Planta en ${CONTACTO.distrito}, ${CONTACTO.ciudad}, Perú. WhatsApp +${CONTACTO.whatsapp}, ${CONTACTO.correo}.

## Productos
${PRODUCTOS.map((p) => `- [${p.nombre}](${SITIO}/${p.slug}/): ${p.corto}`).join("\n")}

- [Guía para elegir manguera](${SITIO}/guia-de-mangueras/)

## Mangueras por uso
${USOS.map((u) => `- [${u.nombre}](${SITIO}/mangueras-para/${u.slug}/): ${u.texto}`).join("\n")}
`);

rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Web pública: ${RUTAS.length} páginas generadas.`);
