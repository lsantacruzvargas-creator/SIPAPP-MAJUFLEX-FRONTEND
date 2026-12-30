import { COMPUESTOS, CONTACTO, HISTORIA, MAPA, PARA_COTIZAR, PROCESO, PRODUCTOS, SECTORES, USOS, whatsapp } from "./datos.js";
import { Brida, Corte, Flecha, Foto, IcoWhatsapp } from "./piezas.jsx";
import Sitio, { Enlace } from "./Sitio.jsx";

const enumerar = (lista) => lista.map((x, i) => (i && !x.startsWith("ANFO") ? x[0].toLowerCase() + x.slice(1) : x)).join(", ");

const TIPOS = [
  ["descarga", "Descarga", "Refuerzo textil calculado según los psi que pide la línea. Para empujar el fluido con presión."],
  ["succion", "Succión", "Suma una espiral de alambre acerado que mantiene la manguera abierta cuando la bomba aspira."],
  ["antiestatica", "Antiestática", "Agrega alambre de cobre a la espiral acerada para conducir la carga estática."],
];

function Anatomia() {
  return (
    <section className="anatomia" data-tipo="antiestatica">
      <div className="anatomia-texto">
        <h2>Lo que lleva por dentro</h2>
        <p>El tipo de trabajo define las capas. Elige uno y mira qué cambia, o lee la <a href="/guia-de-mangueras/">guía para elegir manguera</a>.</p>
      </div>
      <Corte />
      <div className="tipos">
        {TIPOS.map(([id, nombre, texto]) => (
          <button key={id} type="button" data-elige={id} aria-pressed={id === "antiestatica"}>
            <strong>{nombre}</strong><span>{texto}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Medidor() {
  return (
    <section className="medidor" id="medidas">
      <div className="medidor-dibujo">
        <svg viewBox="0 30 640 365" role="img" aria-label="Manguera dibujada a la medida elegida">
          <defs>
            <linearGradient id="goma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15161a" /><stop offset=".28" stopColor="#6a6f7a" /><stop offset=".5" stopColor="#30333a" /><stop offset="1" stopColor="#0d0e10" /></linearGradient>
            <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a95a3" /><stop offset=".3" stopColor="#f0f3f6" /><stop offset="1" stopColor="#76818f" /></linearGradient>
            <pattern id="ondas" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="3" height="10" fill="#000" opacity=".35" /><rect x="3" width="2" height="10" fill="#fff" opacity=".1" /></pattern>
          </defs>
          <path className="m-suelo" d="M10 330H630" />
          <g data-m="cuerpo"><ellipse data-m="brida2" fill="url(#metal)" /><rect data-m="tubo" fill="url(#goma)" /><rect data-m="onda" fill="url(#ondas)" /><ellipse data-m="fin" fill="#22242a" /><rect data-m="niple" fill="url(#metal)" /><ellipse data-m="brida1" fill="url(#metal)" /><ellipse data-m="canto" fill="#c3cad3" /><ellipse data-m="pared" fill="#4a4e57" /><ellipse data-m="boca" fill="#07080a" /></g>
          <g data-m="cota-d" className="cota"><path /><text textAnchor="start" /></g>
          <g data-m="cota-l" className="cota"><path /><text style={{ textAnchor: "middle" }} /></g>
        </svg>
      </div>
      <form className="medidor-panel" data-medidor="">
        <h2>Pide tu manguera por medida</h2>
        <label><span>Diámetro interior <output name="od">12″</output></span><input type="range" name="d" min="1" max="24" step="1" defaultValue="12" /></label>
        <label><span>Largo <output name="ol">10 m</output></span><input type="range" name="l" min="1" max="26" step="1" defaultValue="10" /></label>
        <div className="medidor-dos">
          <label><span>Para</span><select name="uso" defaultValue="Agua y vapor">{USOS.map((u) => <option key={u.slug}>{u.nombre}</option>)}</select></label>
          <label><span>Tipo</span><select name="tipo" defaultValue="Descarga">{TIPOS.map((t) => <option key={t[0]}>{t[1]}</option>)}</select></label>
          <label><span>Extremos</span><select name="fin" defaultValue="Con bridas"><option>Con bridas</option><option>Con niples</option><option>Lisos</option></select></label>
        </div>
        <a className="boton" data-envia="" target="_blank" rel="noopener"
          href={whatsapp("Hola Majuflex, quisiera cotizar una manguera de 12″ de diámetro interior y 10 m de largo.")}><IcoWhatsapp />Cotizar esta medida</a>
      </form>
    </section>
  );
}

function ListaUsos() {
  return (
    <section className="usos">
      <h2>¿Qué va a pasar por la manguera?</h2>
      <div className="usos-cuerpo">
        <ul>
          {USOS.map((u, i) => (
            <li key={u.slug}><a href={`/mangueras-para/${u.slug}/`} data-uso={i}>
              <Foto n={u.foto} tam="96px" /><span><strong>{u.nombre}</strong><small>{enumerar(u.lista.slice(0, 3))}</small></span><Flecha />
            </a></li>
          ))}
        </ul>
        <div className="usos-foto" aria-hidden="true">
          {USOS.map((u, i) => <div key={u.slug} className={i === 0 ? "ver" : undefined}><Foto n={u.foto} tam="(min-width: 900px) 420px, 1px" /></div>)}
        </div>
      </div>
    </section>
  );
}

function Tarjeta({ p, tam }) {
  return (
    <a className={`prod prod-${p.slug}`} href={`/${p.slug}/`}>
      <div className="prod-foto"><Foto n={p.foto} alt={p.alt} tam={tam} /></div>
      <h3>{p.nombre}<Flecha /></h3>
      <p>{p.corto}</p>
    </a>
  );
}

const Vitrina = () => (
  <div className="vitrina">{PRODUCTOS.map((p) => <Tarjeta key={p.slug} p={p} tam="(min-width: 900px) 50vw, 100vw" />)}</div>
);

export function Inicio() {
  return (
    <Sitio ruta="/">
      <section className="portada">
        <div className="portada-texto">
          <h1>Mangueras y juntas de caucho hechas a tu medida</h1>
          <p>Las fabricamos en Lima para minería, industria y construcción: de 1″ a 24″ de diámetro interior y hasta 26 metros de largo.</p>
          <div className="acciones">
            <a className="boton boton-claro" href={whatsapp("Hola Majuflex, quisiera cotizar mangueras o juntas de caucho.")} target="_blank" rel="noopener"><IcoWhatsapp />Cotizar por WhatsApp</a>
            <a className="boton boton-linea" href="/productos/">Ver productos</a>
          </div>
        </div>
        <Brida n="mangueras-bridadas-planta" alt="Mangueras de caucho con bridas de acero en la planta de Majuflex" prioridad tam="(min-width: 900px) 1400px, 200vw" foco="70% 60%" />
      </section>
      <div className="sectores" role="region" aria-label="Sectores que atendemos">
        <div className="sectores-pista">
          <ul>{SECTORES.map((s) => <li key={s}>{s}</li>)}</ul>
          <ul aria-hidden="true">{SECTORES.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
        <button type="button" data-pausa="" aria-pressed="false" aria-label="Pausar movimiento"><i aria-hidden="true" /></button>
      </div>
      <section className="catalogo">
        <div className="titular"><h2>Todo lo que hacemos con caucho</h2><Enlace href="/productos/">Ver el catálogo</Enlace></div>
        <Vitrina />
      </section>
      <Anatomia />
      <ListaUsos />
      <Medidor />
      <section className="proceso">
        <div className="titular"><h2>De la tela a la manguera</h2>
          <div className="mandos"><button type="button" data-mueve="-1" aria-label="Paso anterior"><Flecha /></button><button type="button" data-mueve="1" aria-label="Paso siguiente"><Flecha /></button></div>
        </div>
        <ol className="proceso-pista" tabIndex="0" aria-label="Pasos de fabricación">
          {PROCESO.map(([t, x, f, alt], i) => (
            <li key={t}><Foto n={f} alt={alt} tam="(min-width: 900px) 520px, 85vw" /><h3><b>{i + 1}</b>{t}</h3><p>{x}</p></li>
          ))}
        </ol>
      </section>
      <section className="grupo">
        <Foto n="laboratorio" alt="Laboratorio de análisis de caucho" tam="(min-width: 900px) 50vw, 100vw" />
        <div>
          <h2>Probamos el caucho en laboratorio propio</h2>
          <p>Verificamos flexibilidad, resiliencia, resistencia, durabilidad y respuesta a agentes químicos. Si tu trabajo pide una propiedad distinta, la desarrollamos.</p>
          <p>Majuflex es fabricante peruano y forma parte del Grupo Lexacaucho.</p>
          <Enlace href="/nosotros/">Conocer la empresa</Enlace>
        </div>
      </section>
    </Sitio>
  );
}

export function Catalogo() {
  return (
    <Sitio ruta="/productos/">
      <section className="encabezado">
        <h1>Catálogo de productos de caucho</h1>
        <p>Siete líneas, todas fabricadas en nuestra planta de Puente Piedra. Si no ves tu pieza, mándanos un plano o una foto.</p>
      </section>
      <section className="catalogo"><Vitrina /></section>
      <ListaUsos />
      <Medidor />
    </Sitio>
  );
}

function Migas({ pasos }) {
  return <nav className="migas" aria-label="Ruta"><a href="/">Inicio</a>{pasos.map(([t, r]) => r ? <a key={t} href={r}>{t}</a> : <span key={t} aria-current="page">{t}</span>)}</nav>;
}

function Preguntas({ lista }) {
  return (
    <section className="preguntas">
      <h2>Preguntas frecuentes</h2>
      <div>{lista.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
    </section>
  );
}

function ParaCotizar({ mensaje }) {
  return (
    <section className="cotizar">
      <div>
        <h2>Para cotizar más rápido</h2>
        <p>Con estos datos te respondemos con la pieza correcta. Si te falta alguno, escríbenos igual o revisa la <a href="/guia-de-mangueras/">guía para elegir manguera</a>.</p>
        <a className="boton" href={whatsapp(mensaje)} target="_blank" rel="noopener"><IcoWhatsapp />Enviar mis datos</a>
      </div>
      <dl>{PARA_COTIZAR.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
    </section>
  );
}

export function Producto({ p }) {
  const mensaje = `Hola Majuflex, quisiera cotizar: ${p.nombre}.`;
  const i = PRODUCTOS.indexOf(p);
  const otros = [1, 2, 3].map((n) => PRODUCTOS[(i + n) % PRODUCTOS.length]);
  return (
    <Sitio ruta={`/${p.slug}/`} mensaje={mensaje}>
      <section className="ficha">
        <div className="ficha-texto">
          <Migas pasos={[["Productos", "/productos/"], [p.nombre]]} />
          <h1>{p.titulo}</h1>
          <p className="intro">{p.intro}</p>
          <a className="boton boton-claro" href={whatsapp(mensaje)} target="_blank" rel="noopener"><IcoWhatsapp />Cotizar por WhatsApp</a>
        </div>
        <Brida n={p.foto} alt={p.alt} prioridad tam="(min-width: 900px) 620px, 90vw" />
      </section>
      <section className="detalle">
        <div>{p.parrafos.map((x) => <p key={x}>{x}</p>)}</div>
        <dl className="tabla">{p.ficha.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl>
      </section>
      {p.galeria.length > 0 && (
        <section className={`galeria galeria-${p.galeria.length}`} aria-label="Fotos">
          {p.galeria.map(([n, alt]) => <figure key={n}><Foto n={n} alt={alt} tam="(min-width: 900px) 50vw, 100vw" /><figcaption>{alt}</figcaption></figure>)}
        </section>
      )}
      {p.anatomia && <><Anatomia /><ListaUsos /><Medidor /></>}
      {p.preguntas && <Preguntas lista={p.preguntas} />}
      {!p.anatomia && <ParaCotizar mensaje={mensaje} />}
      <section className="otros">
        <h2>También fabricamos</h2>
        <div>{otros.map((o) => <Tarjeta key={o.slug} p={o} tam="(min-width: 900px) 33vw, 100vw" />)}</div>
      </section>
    </Sitio>
  );
}

export function Uso({ u }) {
  const mensaje = `Hola Majuflex, quisiera cotizar mangueras para ${u.nombre.toLowerCase()}.`;
  return (
    <Sitio ruta={`/mangueras-para/${u.slug}/`} mensaje={mensaje}>
      <section className="ficha">
        <div className="ficha-texto">
          <Migas pasos={[["Mangueras industriales", "/mangueras-industriales/"], [u.nombre]]} />
          <h1>{u.titulo}</h1>
          <p className="intro">{u.texto}</p>
          <a className="boton boton-claro" href={whatsapp(mensaje)} target="_blank" rel="noopener"><IcoWhatsapp />Cotizar por WhatsApp</a>
        </div>
        <Brida n={u.foto} alt={u.alt} prioridad tam="(min-width: 900px) 620px, 90vw" />
      </section>
      <section className="detalle">
        <div>
          <h2>Se usan para</h2>
          <ul className="puntos">{u.lista.map((x) => <li key={x}>{x}</li>)}</ul>
          {u.aviso && <p className="aviso">{u.aviso}</p>}
        </div>
        <dl className="tabla">
          <div><dt>Trabajo</dt><dd>{u.modo}</dd></div>
          <div><dt>Diámetro interior</dt><dd>1″ a 24″, con bridas</dd></div>
          <div><dt>Largo</dt><dd>1 m a 26 m</dd></div>
          <div><dt>Extremos</dt><dd>Lisos, con niples o con bridas ANSI 150</dd></div>
        </dl>
      </section>
      <Preguntas lista={u.preguntas} />
      <ParaCotizar mensaje={mensaje} />
      <section className="mas-usos">
        <h2>Mangueras para otros trabajos</h2>
        <ul>{USOS.filter((o) => o !== u).map((o) => <li key={o.slug}><a href={`/mangueras-para/${o.slug}/`}>{o.nombre}<Flecha /></a></li>)}</ul>
      </section>
    </Sitio>
  );
}

export function Guia() {
  const mensaje = "Hola Majuflex, leí la guía y quisiera ayuda para elegir una manguera.";
  return (
    <Sitio ruta="/guia-de-mangueras/" mensaje={mensaje}>
      <section className="ficha">
        <div className="ficha-texto">
          <Migas pasos={[["Guía de mangueras"]]} />
          <h1>Cómo elegir una manguera industrial de caucho</h1>
          <p className="intro">Una manguera se define por cinco datos: qué va a conducir, a qué temperatura y presión, si empuja o aspira, sus medidas y cómo se conecta.</p>
        </div>
        <Brida n="manguera-extremo-liso" alt="Manguera de caucho con las capas de refuerzo textil visibles en el corte" prioridad tam="(min-width: 900px) 900px, 140vw" foco="66% 60%" />
      </section>
      <article className="guia">
        <h2>1. Qué va a pasar por dentro</h2>
        <p>Es lo primero, porque decide el caucho del tubo interior. Un caucho que resiste muy bien la arena puede arruinarse con gasolina. Esta tabla sirve de orientación:</p>
        <div className="guia-tabla" tabIndex="0" role="region" aria-label="Tabla de compuestos de caucho">
          <table>
            <thead><tr><th scope="col">Compuesto</th><th scope="col">Rinde bien con</th><th scope="col">Evitar con</th></tr></thead>
            <tbody>{COMPUESTOS.map(([c, si, no]) => <tr key={c}><th scope="row">{c}</th><td>{si}</td><td>{no}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="aviso">Es una guía general, no una tabla de resistencia química. Para ácidos, solventes y alimentos, el compuesto se confirma siempre con el producto exacto, su concentración y su temperatura.</p>
        <p>Mira los detalles según tu trabajo:</p>
        <ul className="guia-usos">{USOS.map((u) => <li key={u.slug}><a href={`/mangueras-para/${u.slug}/`}>{u.nombre}</a></li>)}</ul>

        <h2>2. Temperatura y presión</h2>
        <p>Anota la presión de trabajo en psi y también los picos, por ejemplo al arrancar la bomba o cerrar una válvula. La temperatura importa tanto como la presión: el caucho caliente resiste menos.</p>

        <h2>3. Descarga, succión o antiestática</h2>
        <p>Si la bomba empuja, necesitas descarga: refuerzo textil calculado para esa presión. Si aspira, necesitas succión: una espiral de alambre acerado evita que la manguera se aplaste. Con combustibles o polvos que acumulan carga se usa la antiestática, que suma alambre de cobre y debe conectarse a tierra.</p>

        <h2>4. Cómo medirla</h2>
        <ul className="puntos">
          <li><strong>Diámetro interior:</strong> mide el hueco, no la cubierta. Fabricamos de 1″ a 24″.</li>
          <li><strong>Largo:</strong> de cara a cara de las bridas, o de punta a punta si los extremos son lisos. Llegamos a 26 metros.</li>
          <li><strong>Curva:</strong> si la manguera va doblada, indica el radio. En curvas cerradas conviene un <a href="/codos-de-caucho/">codo de caucho</a>.</li>
          <li><strong>Diámetro exterior:</strong> solo si debe encajar en un equipo. En ese caso se <a href="/rectificado-de-mangueras/">rectifica</a>.</li>
        </ul>

        <h2>5. Cómo se conecta</h2>
        <p>Puede terminar lisa, con niple o con brida. Las <a href="/conexiones-para-mangueras/">bridas ANSI 150 y los niples</a> se vulcanizan junto con la manguera. Si la línea vibra al lado de una bomba, quizá lo que necesitas es una <a href="/juntas-flexibles/">junta flexible</a>.</p>

        <h2>Cuándo cambiar una manguera</h2>
        <p>Retírala si ves burbujas o bultos, cortes que dejan el refuerzo a la vista, zonas aplastadas, fugas junto a la brida o la cubierta cuarteada. Antes de botarla, tómale una foto: el lugar del desgaste ayuda a fabricar una que dure más.</p>
      </article>
      <Medidor />
      <ParaCotizar mensaje={mensaje} />
    </Sitio>
  );
}

export function Nosotros() {
  return (
    <Sitio ruta="/nosotros/">
      <section className="ficha">
        <div className="ficha-texto">
          <Migas pasos={[["Nosotros"]]} />
          <h1>Fabricantes peruanos de mangueras y juntas</h1>
          <p className="intro">Majuflex S.A.C. fabrica mangueras industriales, juntas flexibles, tela engomada y conexiones especiales. Lleva más de 10 años participando en grandes proyectos en todo el Perú.</p>
        </div>
        <Brida n="manguera-sobre-mandril" alt="Manguera con brida en fabricación" prioridad tam="(min-width: 900px) 900px, 140vw" foco="82% 50%" />
      </section>
      <section className="grupo">
        <Foto n="laboratorio" alt="Técnica realizando un ensayo en el laboratorio" tam="(min-width: 900px) 50vw, 100vw" />
        <div>
          <h2>Laboratorio propio</h2>
          <p>Hacemos análisis químicos y físicos para comprobar que cada compuesto cumpla los parámetros normados: flexibilidad, resiliencia, resistencia, durabilidad y daño químico.</p>
          <p>También ajustamos las propiedades del caucho a lo que tu producto necesita.</p>
        </div>
      </section>
      <section className="grupo grupo-inverso">
        <Foto n="despacho-camion" alt="Camión cargado con mangueras industriales en la planta" tam="(min-width: 900px) 50vw, 100vw" />
        <div>
          <h2>Parte del Grupo Lexacaucho</h2>
          <p>Compartimos diseño, desarrollo y producción de repuestos mecánicos con las empresas del grupo: Lexacaucho, Intales y Rodilex. Así la manguera y su conexión salen del mismo lugar.</p>
          <p>Si eres distribuidor, pregúntanos por precios al por mayor.</p>
          <a className="boton" href={whatsapp("Hola Majuflex, soy distribuidor y quisiera información de precios al por mayor.")} target="_blank" rel="noopener"><IcoWhatsapp />Consultar como distribuidor</a>
        </div>
      </section>
      <section className="historia">
        <h2>Cómo creció la planta</h2>
        <ol>{HISTORIA.map(([a, x]) => <li key={a}><strong>{a}</strong><p>{x}</p></li>)}</ol>
      </section>
      <section className="sectores-lista"><h2>Sectores que atendemos</h2><ul>{SECTORES.map((s) => <li key={s}>{s}</li>)}</ul></section>
    </Sitio>
  );
}

export function Contacto() {
  return (
    <Sitio ruta="/contacto/">
      <section className="contacto">
        <div className="contacto-datos">
          <h1>Hablemos de tu pedido</h1>
          <dl>
            <div><dt>WhatsApp</dt><dd><a href={whatsapp("Hola Majuflex, quisiera hacer una consulta.")} target="_blank" rel="noopener">{CONTACTO.whatsappTexto}</a></dd></div>
            <div><dt>Central de ventas</dt><dd><a href={`tel:${CONTACTO.telefono}`}>{CONTACTO.telefonoTexto}</a></dd></div>
            <div><dt>Correo</dt><dd><a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a></dd></div>
            <div><dt>Planta</dt><dd>{CONTACTO.direccion}, {CONTACTO.distrito}, {CONTACTO.ciudad}<br /><a href={MAPA} target="_blank" rel="noopener">Ver en Google Maps</a></dd></div>
          </dl>
        </div>
        <form className="contacto-form" data-contacto="">
          <label><span>Nombre</span><input name="nombre" autoComplete="name" required /></label>
          <label><span>Empresa</span><input name="empresa" autoComplete="organization" /></label>
          <label><span>Producto</span><select name="producto">{PRODUCTOS.map((p) => <option key={p.slug}>{p.nombre}</option>)}<option>Otro</option></select></label>
          <label><span>¿Qué necesitas?</span><textarea name="detalle" rows="5" required placeholder="Medidas, fluido, presión, temperatura, cantidad…" /></label>
          <div className="acciones">
            <button className="boton" type="submit" value="whatsapp"><IcoWhatsapp />Enviar por WhatsApp</button>
            <button className="boton boton-linea-azul" type="submit" value="correo">Enviar por correo</button>
          </div>
          <p className="nota">Se abrirá WhatsApp o tu correo con el mensaje listo para enviar.</p>
        </form>
      </section>
    </Sitio>
  );
}

export function NoExiste() {
  return (
    <Sitio ruta="/404">
      <section className="encabezado"><h1>Esta página no existe</h1><p>Puede que el enlace haya cambiado. Aquí está todo lo que fabricamos.</p></section>
      <section className="catalogo"><Vitrina /></section>
    </Sitio>
  );
}
