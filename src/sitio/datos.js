// Contenido de la web pública. Los textos salen del brochure de Majuflex y de
// las publicaciones de su página de Facebook: antes de agregar una medida,
// norma o material nuevo, confirmarlo con la empresa.

// Fecha de la última revisión del contenido (va al sitemap). Actualizarla solo
// cuando cambien los textos: Google la ignora si no es real.
export const ACTUALIZADO = "2026-12-30";

export const SITIO = "https://www.majuflex-sac.com";

// Único lugar donde se cambian teléfonos, correo y dirección.
// Teléfonos: los que Majuflex publica en Facebook (octubre 2026). El brochure
// de 2023 traía otros: (01) 281 9200, 938 474 153 y 973 667 864.
export const CONTACTO = {
  razonSocial: "Majuflex S.A.C.",
  ruc: "20565791258",
  whatsapp: "51951184980",
  whatsappTexto: "951 184 980",
  telefono: "+5115229488",
  telefonoTexto: "(01) 522-9488",
  correo: "ventas@majuflex.com",
  direccion: "Parcela 12, Mz. 12, Lote 12B, Valle del Hermoso Arenal",
  distrito: "Puente Piedra",
  ciudad: "Lima",
  facebook: "https://www.facebook.com/majuflex/",
};

export const whatsapp = (mensaje) =>
  `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const MAPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `Majuflex, ${CONTACTO.direccion}, ${CONTACTO.distrito}, ${CONTACTO.ciudad}`
)}`;

export const SECTORES = [
  "Minería", "Construcción", "Petróleo", "Pesca", "Química", "Alimentos",
  "Agricultura", "Metalmecánica", "Sanitaria", "Automotriz", "Textil", "Madera",
];

export const PRODUCTOS = [
  {
    slug: "mangueras-industriales",
    nombre: "Mangueras industriales",
    corto: "De 1″ a 24″ de diámetro interior y hasta 26 metros, para descarga y succión.",
    foto: "mangueras-con-bridas",
    alt: "Mangueras industriales de caucho con bridas de acero en la planta de Majuflex",
    titulo: "Mangueras industriales de caucho a medida",
    seoTitulo: "Mangueras industriales de caucho a medida en Lima, Perú",
    seoTexto: "Fabricamos mangueras industriales de caucho de 1″ a 24″ y hasta 26 m, para descarga, succión y antiestáticas. Con bridas y a medida, en Lima.",
    intro: "Las armamos sobre un mandril rígido de metal. Durante el vulcanizado, el caucho y sus refuerzos toman la forma y las propiedades que pide cada trabajo.",
    parrafos: [
      "Vulcanizamos en autoclaves propias de hasta 26 metros. Al fabricarse una por una, el diámetro, el largo y los extremos se definen contigo. Sirven para trasladar fluidos, vapor, concreto, relaves (slurry), hidrocarburos, gases, refrigerantes, aire, agregados calcáreos, alimentos y químicos, entre otros.",
      "Resisten el desgaste, la abrasión y los agentes externos. También las hacemos con diseño y logotipo personalizados.",
    ],
    ficha: [
      ["Diámetro interior", "1″ a 24″, con bridas"],
      ["Largo", "1 m a 26 m"],
      ["Descarga", "Refuerzo textil, según los psi requeridos"],
      ["Succión", "Refuerzo textil y espiral de alambre acerado"],
      ["Antiestática", "Refuerzo textil, espiral de alambre acerado y alambre de cobre"],
    ],
    galeria: [
      ["manguera-sobre-mandril", "Manguera con brida sobre el mandril de fabricación"],
      ["mangueras-lisas", "Mangueras de caucho con extremos lisos, listas para despacho"],
      ["mangueras-succion", "Mangueras corrugadas de succión en almacén"],
      ["espiral-de-manguera", "Manguera corrugada durante su fabricación"],
      ["logo-vulcanizado", "Logotipo vulcanizado sobre la cubierta de una manguera"],
    ],
    anatomia: true,
    preguntas: [
      ["¿Se puede reforzar una zona de la manguera?", "Sí. Hacemos mangueras especiales con refuerzo adicional en las zonas de mayor impacto. Cuéntanos dónde se te gastan hoy."],
      ["¿Qué diferencia hay entre descarga y succión?", "La de descarga lleva refuerzo textil para soportar la presión. La de succión suma una espiral de alambre acerado que evita que se aplaste cuando la bomba aspira."],
      ["¿Cuándo hace falta una antiestática?", "Cuando el fluido o el polvo pueden acumular carga eléctrica, como los combustibles. Lleva alambre de cobre, que debe quedar conectado a tierra en la instalación."],
    ],
  },
  {
    slug: "juntas-flexibles",
    nombre: "Juntas flexibles",
    corto: "Absorben vibración, ruido y dilatación entre tuberías, bombas y válvulas.",
    foto: "junta-de-expansion-bridas",
    alt: "Junta flexible de caucho con bridas pintadas de verde",
    titulo: "Juntas flexibles y de expansión de caucho",
    seoTitulo: "Juntas flexibles y de expansión de caucho en Lima, Perú",
    seoTexto: "Juntas flexibles de caucho con bridas o extremos roscados NPT y BSP. Absorben vibración, ruido y dilatación térmica en tuberías. Fabricadas en Lima.",
    intro: "Van entre la tubería y los equipos que se mueven: compresores, bombas, turbinas y válvulas. Absorben la dilatación térmica y la vibración mecánica del sistema.",
    parrafos: [
      "Se fabrican con extremos roscados NPT o BSP, o con bridas normalizadas en varios diámetros. En algunos modelos la brida es del mismo caucho que el cuerpo; lo más común es que vaya montada, en acero al carbono ASTM A36 o acero inoxidable.",
      "Las medidas estándar se mantienen en stock permanente. Para materiales especiales, coordinamos el plazo de entrega contigo.",
    ],
    ficha: [
      ["Extremos", "Roscados NPT o BSP, o con bridas normalizadas"],
      ["Bridas", "Caucho, acero al carbono ASTM A36 o acero inoxidable"],
      ["Movimiento", "Compensan desalineamientos y movimientos direccionales"],
      ["Sistema", "Absorben tensiones de la tubería y resisten golpes"],
      ["Entorno", "Reducen ruido y vibración"],
    ],
    galeria: [
      ["juntas-esfericas", "Juntas flexibles de caucho con bridas de acero"],
      ["junta-montaje-bridas", "Montaje de una junta flexible entre bridas"],
      ["fuelles-de-caucho", "Fuelles de caucho de varias ondas"],
      ["juntas-flexibles-grandes", "Juntas flexibles de gran diámetro con brida de caucho"],
      ["juntas-con-bridas", "Juntas esféricas con bridas metálicas"],
    ],
    preguntas: [
      ["¿Junta flexible y junta de expansión son lo mismo?", "En tuberías se usan los dos nombres para la misma pieza: un cuerpo de caucho que absorbe movimiento, dilatación y vibración."],
      ["¿Dónde se instala?", "Entre la tubería y el equipo que vibra o se mueve: bombas, compresores, turbinas y válvulas."],
      ["¿Qué datos necesitan para cotizarla?", "Diámetro, distancia entre bridas, tipo de extremo, fluido, temperatura y presión de trabajo. Si vas a reemplazar una, mándanos una foto con sus medidas."],
    ],
  },
  {
    slug: "codos-de-caucho",
    nombre: "Codos de caucho",
    corto: "Curvas de 45°, 90° y 180° que resisten la abrasión.",
    foto: "codos-de-caucho",
    alt: "Codos de caucho de distintos diámetros apilados",
    titulo: "Codos de caucho de 45°, 90° y 180°",
    seoTitulo: "Codos de caucho de 45°, 90° y 180° a medida en Perú",
    seoTexto: "Codos de caucho de 45°, 90° y 180° en caucho natural, EPDM, neopreno, NBR o silicona, con o sin refuerzo. Medidas especiales, fabricados en Lima.",
    intro: "La curva es donde más se desgasta una línea. Un codo de caucho resiste esa abrasión, reduce el ruido, absorbe la vibración y da juego para ensamblar.",
    parrafos: [
      "Los fabricamos con medidas especiales, según tu requerimiento. El compuesto se elige por lo que va a pasar por dentro y por la temperatura de trabajo.",
    ],
    ficha: [
      ["Ángulos", "45°, 90° y 180°"],
      ["Compuestos", "Caucho natural, EPDM, neopreno (CR), NBR y silicona"],
      ["Refuerzo", "Con o sin nylon cord y alambre acerado"],
      ["Medidas", "Especiales, según requerimiento"],
    ],
    galeria: [
      ["codos-de-caucho-refuerzo", "Codos de caucho con el refuerzo textil visible en el corte"],
      ["mangueras-extruidas", "Piezas curvas de caucho apiladas"],
    ],
    preguntas: [
      ["¿Por qué cambiar un codo metálico por uno de caucho?", "En la curva el material golpea la pared. El caucho resiste esa abrasión, amortigua el ruido y absorbe la vibración de la línea."],
      ["¿Qué medidas debo enviar?", "Ángulo, diámetro interior, largo de cada tramo recto, fluido y temperatura. Un plano o una foto con cotas también sirve."],
    ],
  },
  {
    slug: "conexiones-para-mangueras",
    nombre: "Conexiones para mangueras",
    corto: "Niples y bridas ANSI 150 vulcanizados a la manguera.",
    foto: "manguera-brida-partida",
    alt: "Manguera de caucho con brida metálica partida en el extremo",
    titulo: "Conexiones especiales para mangueras",
    seoTitulo: "Bridas y niples para mangueras industriales | ANSI 150",
    seoTexto: "Fabricamos niples y bridas ANSI 150 para mangueras industriales y mineras, vulcanizados en uno o ambos extremos. Un solo producto, hecho en Lima.",
    intro: "Fabricamos los niples y las bridas ANSI 150 y los vulcanizamos en uno o ambos extremos. Recibes manguera y conexión como una sola pieza.",
    parrafos: [
      "Son especialmente útiles en minería, donde una unión segura facilita el transporte de fluidos y materiales.",
      "Trabajamos con el área de diseño y desarrollo del Grupo Lexacaucho, que tiene su propia línea de repuestos mecánicos. Por eso podemos fabricar conexiones de todo tipo según plano o muestra.",
    ],
    ficha: [
      ["Piezas", "Niples y bridas"],
      ["Norma de brida", "ANSI 150"],
      ["Montaje", "Vulcanizado en uno o ambos extremos"],
      ["Diseño", "Según tu requerimiento"],
    ],
    galeria: [
      ["niples-con-brida", "Niples metálicos con brida"],
      ["mecanizado-de-brida", "Mecanizado de una brida en el torno"],
      ["mangueras-con-bridas", "Mangueras terminadas con bridas en ambos extremos"],
    ],
    preguntas: [
      ["¿Qué ventaja tiene vulcanizar la conexión?", "La brida o el niple se une al caucho durante la fabricación. Recibes una sola pieza, sin abrazaderas que ajustar."],
      ["¿Fabrican la conexión según plano?", "Sí. Trabajamos con la metalmecánica del Grupo Lexacaucho, así que podemos partir de un plano o de una muestra."],
    ],
  },
  {
    slug: "mangueras-por-extrusion",
    nombre: "Mangueras por extrusión",
    corto: "Para agua, aire, combustible, aceite y freno, con refuerzo trenzado opcional.",
    foto: "trenzadora",
    alt: "Máquina trenzadora colocando refuerzo textil sobre una manguera de caucho",
    titulo: "Mangueras de caucho por extrusión",
    seoTitulo: "Mangueras de caucho extruidas para agua, aire y combustible",
    seoTexto: "Mangueras de caucho por extrusión para agua, combustible, aceite, aire y freno, con refuerzo textil trenzado para mayor presión. Hechas en Lima.",
    intro: "Mangueras continuas en distintos compuestos de caucho. Cuando el uso pide más presión, llevan una capa interna de refuerzo textil trenzado.",
    parrafos: [
      "Se elaboran siguiendo normas internacionales y están disponibles en varios largos, espesores y diámetros.",
    ],
    ficha: [
      ["Refuerzo", "Textil trenzado, según el uso"],
      ["Fluidos", "Agua, combustible, aceite y aire"],
      ["Vehículos", "Freno de automóviles, motocicletas y todo terreno"],
      ["Otros usos", "Sistemas de energía, maquinaria pesada y aplicaciones al aire libre"],
    ],
    galeria: [
      ["manguera-trenzada", "Manguera con refuerzo textil trenzado"],
      ["manguera-extruida-enrollada", "Manguera extruida enrollada en planta"],
    ],
  },
  {
    slug: "tejidos-industriales",
    nombre: "Tejidos industriales",
    corto: "Tela calandrada y nylon cord engomado, en rollos.",
    foto: "tela-engomada-rollo",
    alt: "Rollo de tela engomada de caucho protegido con lámina roja",
    titulo: "Telas engomadas y nylon cord",
    seoTitulo: "Tela engomada, tela calandrada y nylon cord en Perú",
    seoTexto: "Fabricamos tela calandrada con caucho por una o dos caras y nylon cord de alta tenacidad, en rollos protegidos con polietileno. Hecho en Lima.",
    intro: "Tela recubierta con caucho en nuestra calandria. Los rodillos de acero presionan el material hasta dejar una superficie lisa y un espesor controlado.",
    parrafos: [
      "Son la base de muchas otras piezas: mangueras industriales, juntas flexibles y de expansión, revestimientos internos de bombas, neumáticos, cintas transportadoras y válvulas pinch.",
    ],
    ficha: [
      ["Tela calandrada", "Mezclas especiales de caucho en una o dos caras a la vez"],
      ["Nylon cord", "Napa de nylon de alta tenacidad, recubierta por una o ambas caras"],
      ["Presentación", "Rollos protegidos con una capa de polietileno"],
    ],
    galeria: [
      ["tela-calandrada-mesa", "Tela calandrada extendida sobre la mesa de trabajo"],
      ["calandria", "Rodillos de la calandria de Majuflex"],
      ["rollo-tela-engomada", "Rollos de tela engomada"],
      ["tela-cord", "Tela cord entrando a los rodillos"],
    ],
  },
  {
    slug: "rectificado-de-mangueras",
    nombre: "Rectificado de mangueras",
    corto: "Diámetro exterior a medida para que la manguera encaje.",
    foto: "manguera-extremo-liso",
    alt: "Manguera de caucho con extremo de superficie lisa",
    titulo: "Rectificado de mangueras de caucho",
    seoTitulo: "Rectificado de mangueras de caucho a medida en Lima",
    seoTexto: "Rectificamos el diámetro exterior de mangueras de caucho para bombas peristálticas y ensambles de encaje, según plano. Servicio en Lima, Perú.",
    intro: "Cuando la cubierta corrugada impide ensamblar la manguera, desgastamos el diámetro exterior hasta la medida pedida.",
    parrafos: [
      "El resultado es un acabado liso y parejo, difícil de lograr sin una rectificadora. Se usa en la succión de bombas peristálticas, en ensambles de encaje para bombas y en piezas según plano.",
    ],
    ficha: [
      ["Servicio", "Rectificado del diámetro exterior"],
      ["Acabado", "Liso, a medida"],
      ["Uso común", "Bombas peristálticas y ensambles de encaje"],
      ["Referencia", "Según plano o medida solicitada"],
    ],
    galeria: [],
    preguntas: [
      ["¿Para qué sirve en una bomba peristáltica?", "Los rodillos o zapatas comprimen la manguera en cada vuelta. Con un diámetro exterior preciso, la manguera encaja y trabaja pareja."],
      ["¿Qué datos necesitan?", "El diámetro exterior final, el diámetro interior, el largo y la marca o el plano de la bomba."],
    ],
  },
];

export const USOS = [
  {
    slug: "agua",
    nombre: "Agua y vapor",
    titulo: "Mangueras para agua, agua caliente y vapor",
    seoTitulo: "Mangueras para agua y vapor, descarga y succión | Lima",
    seoTexto: "Mangueras de caucho para descarga y succión de agua, agua caliente y vapor, cisternas y embarcaciones pesqueras. Fabricadas a medida en Lima, Perú.",
    foto: "cisterna-de-agua",
    alt: "Camión cisterna de agua con manguera de caucho",
    texto: "Conducción exclusiva de agua, en descarga o succión, para cualquier sector productivo. También para agua caliente y vapor.",
    lista: ["Agua", "Agua caliente y vapor", "Agua para cisternas", "Agua para embarcaciones pesqueras"],
    modo: "Descarga y succión",
    preguntas: [
      ["¿Qué manguera necesito para una cisterna?", "Si la bomba aspira, una de succión con espiral de alambre acerado. Si el agua solo sale a presión, basta una de descarga con refuerzo textil."],
      ["¿La misma manguera sirve para vapor?", "No lo des por hecho. El agua caliente y el vapor piden otro compuesto de caucho, así que indícanos la temperatura y la presión de trabajo."],
    ],
  },
  {
    slug: "abrasivos",
    nombre: "Relaves y abrasivos",
    titulo: "Mangueras para relaves, lodos y materiales abrasivos",
    seoTitulo: "Mangueras para relaves, slurry y pulpa mineral | Perú",
    seoTexto: "Mangueras de caucho para relaves mineros, pulpa mineral, lodos, concreto y arenado. De 1″ a 24″, con bridas y a medida. Fabricadas en Perú.",
    foto: "bombeo-mina",
    alt: "Mangueras de caucho para bombeo en una operación minera",
    texto: "Para minería, transportan minerales, metales, pulpa y relaves (slurry). En metalurgia se usan en arenado y granallado; en construcción, para bombear lodos, concreto y cemento. También sirven con abrasivos no corrosivos, como virutas de metal o polvo de vidrio.",
    lista: ["Relaves mineros (slurry)", "Lodos", "Concreto", "Cemento en polvo y seco", "Arenado"],
    modo: "Descarga y succión; solo descarga para cemento",
    preguntas: [
      ["¿Relave, slurry y pulpa mineral piden la misma manguera?", "Los tres son sólidos arrastrados por agua, y en todos manda la abrasión. Cambian el tamaño de partícula y la concentración: con esos datos definimos el caucho y el espesor."],
      ["¿Pueden reforzar donde más se desgasta?", "Sí. Fabricamos mangueras con refuerzo adicional en las zonas de mayor impacto, y también codos de caucho para las curvas."],
      ["¿Vienen con bridas?", "Sí. Vulcanizamos bridas ANSI 150 o niples en uno o ambos extremos, y también armamos mangueras con brida partida."],
    ],
  },
  {
    slug: "hidrocarburos",
    nombre: "Hidrocarburos",
    titulo: "Mangueras para combustibles e hidrocarburos",
    seoTitulo: "Mangueras para combustible, petróleo y solventes | Lima",
    seoTexto: "Mangueras de caucho para descarga y succión de petróleo, gasolina, aceites, solventes y brea, y descarga de gas licuado. Fabricadas a medida en Lima.",
    foto: "mangueras-succion",
    alt: "Mangueras de caucho de varios diámetros en almacén",
    texto: "Descarga y succión de hidrocarburos y derivados del petróleo: naftas, aeronaftas, gas-oil, fuel-oil, kerosene y grasas.",
    lista: ["Petróleo", "Gasolina y aceites", "Solventes", "Brea", "Gas licuado (descarga)", "Surtidor de gasolina"],
    modo: "Descarga y succión; solo descarga para gas licuado",
    preguntas: [
      ["¿Por qué se pide antiestática para combustible?", "El flujo puede acumular carga eléctrica. El alambre de cobre la conduce, siempre que la manguera quede conectada a tierra."],
      ["¿Sirve cualquier caucho para petróleo y derivados?", "No. Los hidrocarburos hinchan y ablandan el caucho natural y el EPDM. Se usan compuestos resistentes a aceites, como el nitrilo (NBR)."],
    ],
  },
  {
    slug: "quimicos",
    nombre: "Químicos y ácidos",
    titulo: "Mangueras para productos químicos y ácidos",
    seoTitulo: "Mangueras para químicos y ácido sulfúrico | Lima, Perú",
    seoTexto: "Mangueras de caucho para transferir productos químicos, ácido sulfúrico y ANFO en tanques, cisternas y plantas de proceso. Fabricadas en Lima, Perú.",
    foto: "manguera-antiestatica",
    alt: "Mangueras industriales enrolladas en planta",
    texto: "Transferencia de productos químicos, ácidos y solventes en pipas, tanques de almacenamiento, buques, cisternas y plantas de proceso.",
    aviso: "Antes de cotizar necesitamos la concentración y la temperatura del producto. De eso depende el compuesto de caucho.",
    lista: ["Productos químicos", "Ácido sulfúrico", "ANFO (descarga)"],
    modo: "Descarga y succión; solo descarga para ANFO",
    preguntas: [
      ["¿Por qué preguntan la concentración?", "Un mismo ácido puede ser compatible con un caucho cuando está diluido y dañarlo cuando está concentrado. La temperatura también cambia el resultado."],
      ["¿Qué debo enviar para cotizar?", "Nombre del producto, concentración, temperatura, presión y, si la tienes, su hoja de seguridad (SDS)."],
    ],
  },
  {
    slug: "ventilacion",
    nombre: "Aire y ventilación",
    titulo: "Mangueras de ventilación y aspiración",
    seoTitulo: "Mangueras de ventilación y aspiración de polvo | Perú",
    seoTexto: "Mangueras aspirantes y expelentes para ventilación, ductos de aire y aspiración de polvo, viruta, aserrín y fibras textiles. Fabricadas en Lima, Perú.",
    foto: "manguera-ventilacion",
    alt: "Manguera corrugada para aspiración y ventilación",
    texto: "Mangueras aspirantes y expelentes para ventilación, aire acondicionado y aspiración de polvos y gases. También recogen viruta, aserrín y fibras textiles.",
    lista: ["Ventilación", "Ductos de aire", "Ventilación abrasiva"],
    modo: "Aspiración y expulsión",
    preguntas: [
      ["¿Aspirante y expelente es lo mismo que succión y descarga?", "La idea es la misma, aplicada al aire: la aspirante trabaja con vacío y la expelente empuja el aire."],
      ["¿Qué pasa si el aire lleva partículas?", "El polvo y la viruta desgastan la pared interior. Avísanos qué arrastra el aire para elegir una de ventilación abrasiva."],
    ],
  },
  {
    slug: "alimentos",
    nombre: "Alimentos y sanitarias",
    titulo: "Mangueras sanitarias y para alimentos",
    seoTitulo: "Mangueras sanitarias para alimentos y bebidas | Lima",
    seoTexto: "Mangueras sanitarias para gaseosas, jugos, lácteos, cerveza, vino, harina y hielo, y para productos cosméticos y farmacéuticos. Fabricadas en Lima.",
    foto: "manguera-enrollada",
    alt: "Manguera industrial enrollada y embalada para despacho",
    texto: "Transferencia de gaseosas, jugos, lácteos, cervezas y vinos, y de productos cosméticos y farmacéuticos.",
    lista: ["Alimentos", "Vinos", "Harina", "Hielo (descarga)"],
    modo: "Descarga y succión; solo descarga para hielo",
    preguntas: [
      ["¿Qué debo indicar para una manguera sanitaria?", "El producto, la temperatura de trabajo y la de lavado, y cómo la limpias. Si tu auditoría exige un certificado de grado alimentario, dilo al cotizar."],
      ["¿Sirve para sólidos como harina o hielo?", "Sí. La de harina trabaja en descarga y succión; la de hielo, en descarga."],
    ],
  },
];

export const PROCESO = [
  ["Calandrado", "La tela pasa entre rodillos de acero que la recubren de caucho con un espesor parejo.", "calandria", "Rodillos de la calandria"],
  ["Armado", "El caucho y la tela engomada se enrollan sobre un mandril de metal, que define el diámetro interior.", "refuerzo-textil-manguera", "Tela engomada enrollada sobre el mandril"],
  ["Refuerzo", "Según el trabajo se suma espiral de alambre acerado, alambre de cobre y conexiones.", "manguera-sobre-mandril", "Manguera con brida sobre el mandril"],
  ["Vulcanizado", "Con la pieza vendada, el calor une todas las capas y fija sus propiedades.", "vendado-de-manguera", "Vendado de una manguera antes de vulcanizar"],
  ["Despacho", "La manguera terminada se protege, se embala y sale de planta.", "manguera-embalada", "Manguera embalada en un cajón de madera"],
];

export const PARA_COTIZAR = [
  ["Diámetro interior y largo", "En pulgadas y metros."],
  ["Qué va a pasar por dentro", "Fluido o material y, si es químico, su concentración."],
  ["Temperatura y presión", "La presión de trabajo, en psi."],
  ["Descarga o succión", "O ambas, si la línea trabaja en los dos sentidos."],
  ["Extremos", "Lisos, con brida o con niple. Un plano o una foto ayuda."],
];

// Hitos publicados por el Grupo Lexacaucho en lexacaucho.com/nosotros
export const HISTORIA = [
  ["2013", "Entre 2013 y 2014 nace Majuflex dentro del Grupo Lexacaucho, dedicada a mangueras y juntas flexibles para minería e industria."],
  ["2015", "Entre 2015 y 2017 se terminan dos autoclaves, de 26 y 16 metros de largo, para mangueras de succión y descarga de mineral."],
  ["2018", "Entre 2018 y 2019 se amplía la planta de Puente Piedra para proyectos de gran tamaño."],
  ["2021", "Entre 2021 y 2022 llega una calandria de gran formato para tela engomada y laminados."],
];

// Orientación general por familia de caucho. La elección final la confirma
// Majuflex con el fluido, la concentración y la temperatura.
export const COMPUESTOS = [
  ["Caucho natural (NR)", "Abrasión: relaves, lodos, arena y agua", "Aceites, combustibles y ozono"],
  ["EPDM", "Agua caliente, vapor, intemperie y varios químicos", "Aceites, grasas y combustibles"],
  ["Nitrilo (NBR)", "Petróleo, combustibles, aceites y grasas", "Ozono, intemperie prolongada y cetonas"],
  ["Neopreno (CR)", "Intemperie, agua de mar y contacto moderado con aceite", "Combustibles aromáticos y ácidos oxidantes"],
  ["Silicona", "Temperaturas altas y bajas", "Abrasión, desgarro y vapor a presión"],
];
