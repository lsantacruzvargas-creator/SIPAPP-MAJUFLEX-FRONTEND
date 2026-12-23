// Una sola dirección sirve dos cosas:
//   /          → web pública de Majuflex (HTML ya generado en el build)
//   /#/login   → sistema SIPAPP (lo que abre Electron)
// index.html decide cuál toca antes de pintar y lo deja en window.__SISTEMA__.
const raiz = document.getElementById("root");

function prepararSistema() {
  document.getElementById("css-sitio")?.remove();
  raiz.replaceChildren();
  document.title = "SIPAPP Majuflex";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#111827");
  const manifiesto = document.createElement("link");
  manifiesto.rel = "manifest";
  manifiesto.href = "/manifest.json";
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex";
  document.head.append(manifiesto, robots);
}

if (window.__SISTEMA__) {
  import("./erp.jsx").then(({ iniciarErp }) => {
    prepararSistema();
    iniciarErp(raiz);
    document.documentElement.classList.remove("sistema");
  });
} else {
  // Pasar de la web al sistema solo cambia el "#": hay que recargar.
  window.addEventListener("hashchange", () => {
    if (window.location.hash.startsWith("#/")) window.location.reload();
  });
  // En producción la página ya viene escrita; React solo se usa en `npm run dev`.
  const lista = raiz.childElementCount
    ? Promise.resolve()
    : import("./sitio/desarrollo.jsx").then((m) => m.pintar(raiz));
  lista.then(() => import("./sitio/interaccion.js")).then((m) => m.montar(raiz));
}
