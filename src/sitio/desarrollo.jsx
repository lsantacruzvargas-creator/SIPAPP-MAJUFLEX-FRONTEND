// Solo para `npm run dev`: en producción estas páginas ya vienen en el HTML.
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "./sitio.css";
import { buscar } from "./rutas.jsx";

export function pintar(raiz) {
  const r = buscar(window.location.pathname);
  document.title = r.titulo;
  flushSync(() => createRoot(raiz).render(r.pagina));
}
