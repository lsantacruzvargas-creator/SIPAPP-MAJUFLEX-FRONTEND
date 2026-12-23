import { renderToStaticMarkup } from "react-dom/server";
import css from "./sitio.css?inline";
import { CONTACTO, PRODUCTOS, SITIO, USOS } from "./datos.js";
import { NO_EXISTE, RUTAS, datosEstructurados } from "./rutas.jsx";

const html = (r) => renderToStaticMarkup(r.pagina);
export { CONTACTO, NO_EXISTE, PRODUCTOS, RUTAS, SITIO, USOS, css, datosEstructurados, html };
