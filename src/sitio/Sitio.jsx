import { CONTACTO, MAPA, PRODUCTOS, USOS, whatsapp } from "./datos.js";
import { Flecha, IcoWhatsapp } from "./piezas.jsx";

const MENSAJE = "Hola Majuflex, quisiera cotizar un producto de caucho.";

export default function Sitio({ ruta, mensaje = MENSAJE, children }) {
  const activo = (r) => (ruta === r ? "page" : undefined);
  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <header className="cab">
        <a className="cab-logo" href="/" aria-label="Majuflex, inicio"><img src="/sitio/logo.svg" width="262" height="66" alt="Majuflex S.A.C., mangueras y juntas flexibles" /></a>
        <button className="cab-boton" type="button" aria-expanded="false" aria-controls="menu"><span className="cab-rayas" aria-hidden="true" />Menú</button>
        <nav id="menu" className="cab-nav" aria-label="Principal">
          <div className="cab-grupo">
            <a href="/productos/" aria-current={activo("/productos/")}>Productos</a>
            <div className="cab-sub">
              <ul>{PRODUCTOS.map((p) => <li key={p.slug}><a href={`/${p.slug}/`} aria-current={activo(`/${p.slug}/`)}>{p.nombre}</a></li>)}</ul>
              <ul>{USOS.map((u) => <li key={u.slug}><a href={`/mangueras-para/${u.slug}/`} aria-current={activo(`/mangueras-para/${u.slug}/`)}>Para {u.nombre.toLowerCase()}</a></li>)}</ul>
            </div>
          </div>
          <a href="/guia-de-mangueras/" aria-current={activo("/guia-de-mangueras/")}>Guía</a>
          <a href="/nosotros/" aria-current={activo("/nosotros/")}>Nosotros</a>
          <a href="/contacto/" aria-current={activo("/contacto/")}>Contacto</a>
          <a className="boton" href={whatsapp(mensaje)} target="_blank" rel="noopener"><IcoWhatsapp />Cotizar</a>
        </nav>
      </header>
      <main id="contenido">{children}</main>
      <footer className="pie">
        <div className="pie-llamada">
          <p className="pie-titulo">Cuéntanos qué necesitas mover y te lo fabricamos.</p>
          <a className="boton boton-claro" href={whatsapp(mensaje)} target="_blank" rel="noopener"><IcoWhatsapp />Escribir al {CONTACTO.whatsappTexto}</a>
        </div>
        <div className="pie-datos">
          <div>
            <img src="/sitio/logo-blanco.svg" width="262" height="66" alt="Majuflex S.A.C." loading="lazy" />
            <p>{CONTACTO.razonSocial}<br />RUC {CONTACTO.ruc}<br />Parte del <a href="https://lexacaucho.com/" target="_blank" rel="noopener">Grupo Lexacaucho</a></p>
          </div>
          <div>
            <h2>Productos</h2>
            <ul>{PRODUCTOS.map((p) => <li key={p.slug}><a href={`/${p.slug}/`}>{p.nombre}</a></li>)}</ul>
          </div>
          <div>
            <h2>Mangueras para</h2>
            <ul>{USOS.map((u) => <li key={u.slug}><a href={`/mangueras-para/${u.slug}/`}>{u.nombre}</a></li>)}<li><a href="/guia-de-mangueras/">Guía para elegir manguera</a></li></ul>
          </div>
          <address>
            <h2>Contacto</h2>
            <p><a href={`tel:${CONTACTO.telefono}`}>{CONTACTO.telefonoTexto}</a><br /><a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a></p>
            <p><a href={MAPA} target="_blank" rel="noopener">{CONTACTO.direccion}<br />{CONTACTO.distrito}, {CONTACTO.ciudad}, Perú</a></p>
            <p><a href={CONTACTO.facebook} target="_blank" rel="noopener">Facebook</a></p>
          </address>
        </div>
        <p className="pie-fin"><span>© {new Date().getFullYear()} {CONTACTO.razonSocial}</span><a href="/#/login" rel="nofollow">Acceso del personal</a></p>
      </footer>
    </>
  );
}

export function Enlace({ href, children }) {
  return <a className="enlace" href={href}>{children}<Flecha /></a>;
}
