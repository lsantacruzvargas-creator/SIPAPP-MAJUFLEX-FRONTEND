import medidas from "./medidas.json";

const ANCHOS = [480, 900, 1400];

// Foto de public/sitio con sus versiones chicas (nombre-480.webp, etc.).
export function Foto({ n, alt = "", tam = "100vw", prioridad = false, className }) {
  const [w, h] = medidas[n];
  const chicas = ANCHOS.filter((a) => w > a * 1.15 && (a < 1400 || n === "mangueras-bridadas-planta"));
  const srcSet = [...chicas.map((a) => `/sitio/${n}-${a}.webp ${a}w`), `/sitio/${n}.webp ${w}w`].join(", ");
  return (
    <img className={className} src={`/sitio/${n}.webp`} srcSet={srcSet} sizes={tam} width={w} height={h} alt={alt}
      loading={prioridad ? "eager" : "lazy"} fetchPriority={prioridad ? "high" : undefined} decoding="async" />
  );
}

// Brida: el aro de acero con sus pernos, con una foto en la boca.
export function Brida({ n, alt, prioridad, tam, pernos = 16, foco }) {
  return (
    <div className="brida">
      <svg className="brida-aro" viewBox="0 0 400 400" aria-hidden="true" data-gira="">
        <defs>
          <linearGradient id="acero" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3f6f9" /><stop offset=".3" stopColor="#a9b3bf" />
            <stop offset=".52" stopColor="#e3e8ed" /><stop offset=".78" stopColor="#8a95a3" />
            <stop offset="1" stopColor="#cdd4dc" />
          </linearGradient>
          <mask id="pernos">
            <rect width="400" height="400" fill="#fff" />
            {Array.from({ length: pernos }, (_, i) => {
              const a = (i / pernos) * Math.PI * 2 + 0.1;
              return <circle key={i} cx={(200 + Math.cos(a) * 178).toFixed(2)} cy={(200 + Math.sin(a) * 178).toFixed(2)} r="8.5" fill="#000" />;
            })}
          </mask>
        </defs>
        <circle cx="200" cy="200" r="177.5" fill="none" stroke="url(#acero)" strokeWidth="43" mask="url(#pernos)" />
        <circle cx="200" cy="200" r="198.5" fill="none" stroke="#fff" strokeOpacity=".7" />
      </svg>
      <div className="brida-boca" style={foco && { "--foco": foco }}>
        <Foto n={n} alt={alt} prioridad={prioridad} tam={tam} />
      </div>
    </div>
  );
}

// Corte de manguera: las capas del brochure, de adentro hacia afuera.
export function Corte() {
  const alambre = (paso, desde, color, clase, ancho) => (
    <g className={clase} stroke={color} strokeWidth={ancho} fill="none" strokeLinecap="round">
      {Array.from({ length: Math.floor((1000 - desde) / paso) }, (_, i) => {
        const x = desde + 14 + i * paso;
        return <path key={i} d={`M${x} 292 C${x + 4} 230 ${x + 12} 150 ${x + 20} 108`} style={{ "--i": i }} />;
      })}
    </g>
  );
  return (
    <svg className="corte" viewBox="0 0 1000 400" role="img" aria-label="Corte de una manguera con sus capas: tubo interior, refuerzo textil, espiral de alambre y cubierta">
      <defs>
        <linearGradient id="vol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".55" /><stop offset=".25" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".5" stopColor="#000" stopOpacity=".05" /><stop offset="1" stopColor="#000" stopOpacity=".7" />
        </linearGradient>
        <pattern id="tejido" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="12" height="12" fill="#b9764f" /><path d="M0 3h12M0 9h12" stroke="#d99c74" strokeWidth="3" />
          <path d="M3 0v12M9 0v12" stroke="#8d5233" strokeWidth="1.6" />
        </pattern>
        <pattern id="vendado" width="34" height="10" patternUnits="userSpaceOnUse" patternTransform="skewX(-8)">
          <rect width="34" height="10" fill="#33363d" /><rect width="2" height="10" fill="#1c1e22" /><rect x="2" width="3" height="10" fill="#4a4e57" />
        </pattern>
      </defs>
      <g className="capa capa-tubo"><rect x="60" y="130" width="940" height="140" fill="#24262b" /><rect x="60" y="130" width="940" height="140" fill="url(#vol)" />
        <ellipse cx="60" cy="200" rx="26" ry="70" fill="#3b3e46" /><ellipse cx="60" cy="200" rx="19" ry="54" fill="#08090a" /></g>
      <g className="capa capa-textil"><path d="M250 118H1000V282H250A29 82 0 0 1 250 118Z" fill="url(#tejido)" /><path d="M250 118H1000V282H250A29 82 0 0 1 250 118Z" fill="url(#vol)" /></g>
      {alambre(34, 440, "#dfe6ee", "alambre acero", 8)}
      {alambre(68, 457, "#ff9a55", "alambre cobre", 5)}
      <g className="capa capa-cubierta"><path d="M735 92H1000V308H735A38 108 0 0 1 735 92Z" fill="url(#vendado)" /><path d="M735 92H1000V308H735A38 108 0 0 1 735 92Z" fill="url(#vol)" /></g>
      <g className="rotulos">
        <g><path d="M155 270V336" /><text x="155" y="360">Tubo interior</text></g>
        <g><path d="M345 282V336" /><text x="345" y="360">Refuerzo textil</text></g>
        <g className="r-acero"><path d="M560 292V336" /><text x="560" y="360">Alambre acerado</text></g>
        <g className="r-cobre"><path d="M640 108V58" /><text x="640" y="46">Alambre de cobre</text></g>
        <g><path d="M865 308V336" /><text x="865" y="360">Cubierta</text></g>
      </g>
    </svg>
  );
}

export const Flecha = () => (
  <svg className="flecha" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const IcoWhatsapp = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7s1.8 2.8 4.5 3.9c1.7.7 2.3.8 3.1.6.5 0 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.3-.2-.5-.3Z" /></svg>
);
