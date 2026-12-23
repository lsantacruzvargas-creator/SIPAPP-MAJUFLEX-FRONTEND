// Interacción de la web pública. Trabaja sobre el HTML ya escrito, sin React.
import { CONTACTO, whatsapp } from "./datos.js";

export function montar(raiz) {
  const $ = (s, en = raiz) => en.querySelector(s);
  const $$ = (s, en = raiz) => [...en.querySelectorAll(s)];
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menú móvil
  const boton = $(".cab-boton");
  const menu = (abrir) => {
    boton.setAttribute("aria-expanded", abrir);
    document.documentElement.classList.toggle("menu-abierto", abrir);
  };
  boton.addEventListener("click", () => menu(boton.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") { menu(false); boton.focus(); }
  });

  // Capas de la manguera
  $$(".anatomia").forEach((sec) => {
    const botones = $$("[data-elige]", sec);
    botones.forEach((b) => b.addEventListener("click", () => {
      sec.dataset.tipo = b.dataset.elige;
      botones.forEach((o) => o.setAttribute("aria-pressed", o === b));
    }));
  });

  // Foto que acompaña la lista de usos
  const fotos = $$(".usos-foto > div");
  $$("[data-uso]").forEach((a) => {
    const ver = () => fotos.forEach((f, i) => f.classList.toggle("ver", i === Number(a.dataset.uso)));
    a.addEventListener("pointerenter", ver);
    a.addEventListener("focus", ver);
  });

  $$("[data-medidor]").forEach((form) => medidor(form, $("svg", form.parentElement)));

  // Pasos de fabricación
  const pista = $(".proceso-pista");
  $$("[data-mueve]").forEach((b) => b.addEventListener("click", () => {
    const paso = pista.children[1].offsetLeft - pista.children[0].offsetLeft;
    pista.scrollBy({ left: paso * Number(b.dataset.mueve), behavior: quieto ? "auto" : "smooth" });
  }));

  const pausa = $("[data-pausa]");
  pausa?.addEventListener("click", () => {
    const parar = pausa.getAttribute("aria-pressed") !== "true";
    pausa.setAttribute("aria-pressed", parar);
    pausa.setAttribute("aria-label", parar ? "Reanudar movimiento" : "Pausar movimiento");
  });

  // Formulario: arma el mensaje y abre WhatsApp o el correo
  $("[data-contacto]")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const empresa = d.get("empresa").trim();
    const texto = `Hola Majuflex, soy ${d.get("nombre").trim()}${empresa ? ` de ${empresa}` : ""}.\nProducto: ${d.get("producto")}\n${d.get("detalle").trim()}`;
    if (e.submitter?.value === "correo") {
      window.location.href = `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(`Cotización: ${d.get("producto")}`)}&body=${encodeURIComponent(texto)}`;
    } else window.open(whatsapp(texto), "_blank", "noopener");
  });

  if (quieto) return;

  // Las bridas giran con el scroll, como al alinear los pernos
  const aros = $$("[data-gira]");
  let pedido = 0;
  const girar = () => { pedido = 0; aros.forEach((a) => { a.style.rotate = `${window.scrollY * 0.06}deg`; }); };
  window.addEventListener("scroll", () => { pedido ||= requestAnimationFrame(girar); }, { passive: true });
}

function medidor(form, svg) {
  const m = Object.fromEntries([...svg.querySelectorAll("[data-m]")].map((n) => [n.dataset.m, n]));
  const pon = (n, a) => Object.entries(a).forEach(([k, v]) => n.setAttribute(k, v));
  const pintar = () => {
    const d = Number(form.d.value);
    const l = Number(form.l.value);
    form.od.value = `${d}″`;
    form.ol.value = `${l} m`;
    // El diámetro y el largo usan escalas distintas: a escala real, 26 m no entran.
    const r = 26 + d * 3;
    const pared = 4 + d * 0.55;
    const x0 = 40 + r * 0.48;
    const x1 = x0 + 130 + (l / 26) * 360;
    const cy = 330 - r * 1.32;
    pon(m.tubo, { x: x0, y: cy - r, width: x1 - x0, height: r * 2 });
    pon(m.onda, { x: x0, y: cy - r, width: x1 - x0, height: r * 2 });
    const brida = form.fin.value === "Con bridas" ? r * 1.32 : 0;
    const niple = form.fin.value === "Con niples" ? 46 : 0;
    pon(m.brida2, { cx: x1, cy, rx: brida * 0.36, ry: brida });
    pon(m.brida1, { cx: x0 + 7, cy, rx: brida * 0.36, ry: brida });
    pon(m.canto, { cx: x0, cy, rx: brida * 0.36, ry: brida });
    pon(m.niple, { x: x0, y: cy - r, width: niple, height: r * 2 });
    pon(m.fin, { cx: x1, cy, rx: r * 0.36, ry: r });
    pon(m.pared, { cx: x0, cy, rx: r * 0.36, ry: r });
    pon(m.boca, { cx: x0, cy, rx: (r - pared) * 0.36, ry: r - pared });
    const [pd, td] = m["cota-d"].children;
    pd.setAttribute("d", `M${x0} ${cy - r + pared}V${cy + r - pared}`);
    pon(td, { x: x0 - 18, y: cy - r * 1.32 - 14 });
    td.textContent = `${d}″`;
    const [pl, tl] = m["cota-l"].children;
    pl.setAttribute("d", `M${x0} 350H${x1}M${x0} 343v14M${x1} 343v14`);
    pon(tl, { x: (x0 + x1) / 2, y: 382 });
    tl.textContent = `${l} m`;
    form.querySelector("[data-envia]").href = whatsapp(
      `Hola Majuflex, quisiera cotizar esta manguera:\n- Diámetro interior: ${d}″\n- Largo: ${l} m\n- Para: ${form.uso.value}\n- Tipo: ${form.tipo.value}\n- Extremos: ${form.fin.value}`
    );
  };
  form.addEventListener("input", pintar);
  form.addEventListener("submit", (e) => e.preventDefault());
  pintar();
}
