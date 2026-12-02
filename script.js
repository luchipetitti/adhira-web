/* =========================================================
   ADHIRA · Sahumerios y Aromas — lógica del sitio
   ========================================================= */

/* ---------- CONFIGURACIÓN (editá acá) ---------- */
const CONFIG = {
  // WhatsApp de ventas: código de país + área + número, solo dígitos. Ej: '5491122334455'
  // Si queda vacío, WhatsApp abre y deja elegir a quién mandar el mensaje.
  whatsapp: '',
  instagram: 'adhirasahumerios',
  // Medios de pago que aceptan: se muestran en el pedido, en las preguntas frecuentes y en el asistente
  pagos: ['Efectivo', 'Transferencia', 'Mercado Pago', 'Tarjeta'],
  img: 'img/',
};

/* ---------- CATEGORÍAS ---------- */
const CATEGORIAS = [
  { id: 'sahumerios', nombre: 'Sahumerios e inciensos', corto: 'Sahumerios', foto: 'ADHIRA_0069.jpg' },
  { id: 'cascadas',   nombre: 'Cascadas de humo',       corto: 'Cascadas',   foto: 'ADHIRA_0031.jpg' },
  { id: 'figuras',    nombre: 'Figuras con intención',  corto: 'Figuras',    foto: 'ADHIRA_0042.jpg' },
  { id: 'sal',        nombre: 'Lámparas de sal',        corto: 'Lámparas de sal', foto: 'ADHIRA_0046.jpg' },
  { id: 'turcas',     nombre: 'Lámparas turcas',        corto: 'Lámparas turcas', foto: 'ADHIRA_0067.jpg' },
  { id: 'aromas',     nombre: 'Aromas para el hogar',   corto: 'Aromas',     foto: 'ADHIRA_0060.jpg' },
  { id: 'accesorios', nombre: 'Hornitos y accesorios',  corto: 'Accesorios', foto: 'ADHIRA_0027.jpg' },
];

/* ---------- PRODUCTOS ----------
   fotos: archivos dentro de img/  ·  tags: palabras para el buscador y la IA
   variantes: opciones a elegir (aroma, color)  ·  destacado: aparece en "Favoritos"  */
const PRODUCTOS = [
  // Sahumerios
  { id: 'sugandh', cat: 'sahumerios', nombre: 'Sahumerios Sugandh Natural', intencion: 'Aromas frescos y frutales', fotos: ['ADHIRA_0069.jpg', 'ADHIRA_0070.jpg'],
    desc: 'Varillas premium en caja, con aromas naturales para perfumar y renovar cada ambiente.', ritual: 'Encendé la punta, dejá que se haga brasa y apagá la llama soplando suave. Ubicalo en un porta sahumerio estable.',
    variantes: ['Citronela', 'Sandía', 'Ananá', 'Sangre de dragón'], tags: 'incienso varillas citronela mosquitos frutal fresco limpieza aroma casa', destacado: true },
  { id: 'masala-nagchampa', cat: 'sahumerios', nombre: 'Incienso masala Pachulí con Nag Champa', intencion: 'Profundo y envolvente', fotos: ['ADHIRA_0062.jpg'],
    desc: 'Incienso natural de masala hecho a mano en India. Pachulí terroso con la dulzura clásica del nag champa.', ritual: 'Ideal para meditar o cerrar el día. Encendelo en un espacio ventilado y dejá que se consuma a la vista.',
    tags: 'incienso masala india pachuli nag champa meditar meditacion yoga calma natural', destacado: true },
  { id: 'masala-opio', cat: 'sahumerios', nombre: 'Incienso masala Opio Negro', intencion: 'Intenso y misterioso', fotos: ['ADHIRA_0063.jpg'],
    desc: 'Incienso de masala tradicional de India con un perfil oriental, cálido e intenso.', ritual: 'Para las noches: prendelo, bajá las luces y date un momento para vos.',
    tags: 'incienso masala india opio negro oriental intenso noche' },
  { id: 'heritage', cat: 'sahumerios', nombre: 'Sahumerios Heritage · Sándalo y palo santo', intencion: 'Armonía y calma', fotos: ['ADHIRA_0071.jpg'],
    desc: 'Línea premium en caja negra y dorada. Sándalo con palo santo: un clásico cálido y amaderado, perfecto para regalar.', ritual: 'Encendelo al volver a casa para marcar el paso del afuera al adentro.',
    tags: 'incienso sandalo sandalwood palo santo premium regalo amaderado calma armonia', destacado: true },
  { id: 'floral', cat: 'sahumerios', nombre: 'Sahumerios en caja floral', intencion: 'Suaves y florales', fotos: ['ADHIRA_0084.jpg'],
    desc: 'Varillas aromáticas en estuche estampado, con notas florales suaves para todos los días.', ritual: 'Recorré cada ambiente con el sahumerio encendido, del fondo de la casa hacia la puerta.',
    tags: 'incienso flores floral suave varillas regalo' },
  { id: 'alaukik', cat: 'sahumerios', nombre: 'Sahumerios Alaukik', intencion: 'Para cada momento', fotos: ['ADHIRA_0085.jpg'],
    desc: 'Línea de sahumerios en caja, con distintos aromas para elegir según tu momento.', ritual: 'Elegí el aroma según tu intención del día y encendelo por la mañana.',
    tags: 'incienso varillas aroma caja' },

  // Cascadas
  { id: 'cascada-loto', cat: 'cascadas', nombre: 'Cascada flor de loto dorada', intencion: 'Pausa · el humo cae como agua', fotos: ['ADHIRA_0029.jpg', 'ADHIRA_0030.jpg'],
    desc: 'Cascada de humo negra con detalles dorados y un Buda niño sobre flores de loto. El humo baja por la figura como una cascada.', ritual: 'Usá conos de reflujo: encendé la punta, apagá la llama y colocalo arriba. En segundos el humo empieza a caer.',
    tags: 'cascada humo backflow reflujo loto buda dorado relax calma pausa regalo', destacado: true },
  { id: 'cascada-buda', cat: 'cascadas', nombre: 'Cascada Buda turquesa', intencion: 'Calma profunda', fotos: ['ADHIRA_0031.jpg', 'ADHIRA_0032.jpg'],
    desc: 'Buda meditando sobre una base turquesa y cobre. Una pieza de deco que también es ritual.', ritual: 'Ubicala lejos de corrientes de aire: sin viento el efecto del humo es más lindo.',
    tags: 'cascada humo backflow reflujo buda turquesa meditar calma regalo', destacado: true },
  { id: 'cascada-ganesha', cat: 'cascadas', nombre: 'Cascada Ganesha azul', intencion: 'Abrir caminos', fotos: ['ADHIRA_0028.jpg'],
    desc: 'Ganesha azul con cascada de humo y cuenco. Para la entrada de casa o el escritorio.', ritual: 'Colocá el cono sobre el orificio, dejá que el humo recorra la figura y pensá en lo nuevo que querés que llegue.',
    tags: 'cascada humo backflow reflujo ganesha elefante azul caminos comienzo trabajo' },
  { id: 'cascada-dorada', cat: 'cascadas', nombre: 'Cascada Buda dorado con piedras', intencion: 'Prosperidad', fotos: ['ADHIRA_0039.jpg'],
    desc: 'Cascada dorada con Buda sonriente y piedras de colores incrustadas.', ritual: 'Limpiá los restos de vez en cuando y nunca la dejes sola encendida.',
    tags: 'cascada humo backflow reflujo buda dorado prosperidad abundancia' },
  { id: 'conos', cat: 'cascadas', nombre: 'Conos de reflujo', intencion: 'El repuesto de tu cascada', fotos: ['ADHIRA_0077.jpg'],
    desc: 'Conos con un orificio en la base: por ahí baja el humo y forma la cascada. Imprescindibles para usar tu cascada.', ritual: 'Encendé la punta, esperá que se haga brasa unos segundos y colocalo sobre el orificio de la cascada.',
    variantes: ['Sándalo', 'Lavanda', 'Nag champa', 'Surtidos'], tags: 'conos reflujo backflow repuesto cascada humo' },

  // Figuras
  { id: 'ganesha-blanco', cat: 'figuras', nombre: 'Ganesha blanco', intencion: 'Abrir caminos', fotos: ['ADHIRA_0040.jpg', 'ADHIRA_0041.jpg'],
    desc: 'En la tradición hindú, Ganesha abre caminos y aparta los obstáculos. Terminación blanca con relieves delicados.', ritual: 'Ubicalo en la entrada de casa o en el escritorio, mirando hacia la puerta.',
    tags: 'ganesha elefante caminos obstaculos comienzo trabajo mudanza casa nueva proyecto regalo blanco', destacado: true },
  { id: 'ganesha-dorado', cat: 'figuras', nombre: 'Ganesha dorado', intencion: 'Nuevos comienzos', fotos: ['ADHIRA_0042.jpg', 'ADHIRA_0043.jpg'],
    desc: 'Ganesha dorado con corona de piedras. Para recibir lo nuevo con todo.', ritual: 'Para empezar un proyecto: encendé un sahumerio a su lado y escribí tu intención.',
    tags: 'ganesha elefante caminos comienzo prosperidad abundancia dorado regalo año nuevo' },
  { id: 'buda-meditando', cat: 'figuras', nombre: 'Buda meditando', intencion: 'Calma', fotos: ['ADHIRA_0033.jpg', 'ADHIRA_0034.jpg'],
    desc: 'Buda en posición de meditación, con manto labrado en tono arena. Una invitación a frenar.', ritual: 'Armá un rincón con el Buda, una vela y un sahumerio suave para meditar unos minutos al día.',
    variantes: ['Chico', 'Mediano', 'Grande'], tags: 'buda meditar meditacion calma paz zen rincon regalo', destacado: true },
  { id: 'buda-pensador', cat: 'figuras', nombre: 'Buda pensador blanco', intencion: 'Descanso', fotos: ['ADHIRA_0022.jpg'],
    desc: 'Buda niño apoyado en su rodilla, en blanco mate. Suave y sereno.', ritual: 'Lindo para la mesa de luz: acompañalo con una lámpara de sal encendida.',
    tags: 'buda niño blanco descanso dormir habitacion calma' },
  { id: 'buda-bebe', cat: 'figuras', nombre: 'Buda bebé sonriente', intencion: 'Alegría', fotos: ['ADHIRA_mimo.jpg', 'ADHIRA_0036.jpg', 'ADHIRA_0064.jpg'],
    desc: 'Budas bebé con distintas poses: sonriendo, rezando o durmiendo. Llenan cualquier rincón de ternura.', ritual: 'Ubicalo donde pasás más tiempo: te va a recordar sonreír.',
    variantes: ['Sonriendo', 'Rezando', 'Durmiendo'], tags: 'buda bebe niño alegria ternura sonrisa regalo chicos', destacado: true },
  { id: 'buda-busto', cat: 'figuras', nombre: 'Busto de Buda negro y dorado', intencion: 'Serenidad', fotos: ['ADHIRA_0077.jpg'],
    desc: 'Cabeza de Buda en negro con detalles dorados. Elegante para livings y consultorios.', ritual: 'Ubicalo a la altura de la vista, en un lugar despejado.',
    tags: 'buda busto cabeza negro dorado serenidad consultorio living deco' },
  { id: 'buho', cat: 'figuras', nombre: 'Búho plateado y dorado', intencion: 'Sabiduría', fotos: ['ADHIRA_0023.jpg', 'ADHIRA_0078.jpg', 'ADHIRA_0024.jpg'],
    desc: 'El búho simboliza la sabiduría y la intuición. Plateado con detalles dorados y piedras verdes.', ritual: 'Un clásico para el escritorio o la biblioteca: para estudiar con foco.',
    tags: 'buho lechuza sabiduria intuicion estudio estudiante docente maestra escritorio biblioteca regalo', destacado: true },
  { id: 'gato-negro', cat: 'figuras', nombre: 'Gato egipcio negro', intencion: 'Protección', fotos: ['ADHIRA_0018.jpg', 'ADHIRA_0020.jpg', 'ADHIRA_0076.jpg'],
    desc: 'Inspirado en Bastet, la diosa egipcia protectora del hogar. Negro con collar de colores y dorado.', ritual: 'Ubicalo cerca de la entrada para cuidar la energía de la casa.',
    variantes: ['Chico', 'Mediano', 'Grande'], tags: 'gato egipcio bastet negro proteccion hogar casa energia regalo', destacado: true },
  { id: 'gato-blanco', cat: 'figuras', nombre: 'Gato egipcio blanco', intencion: 'Protección y luz', fotos: ['ADHIRA_0037.jpg'],
    desc: 'La versión blanca de Bastet, con collar rojo y dorado. Luminoso y elegante.', ritual: 'Ideal en un estante claro, acompañado de una lámpara de sal.',
    tags: 'gato egipcio bastet blanco proteccion hogar regalo' },

  // Lámparas de sal
  { id: 'sal-natural', cat: 'sal', nombre: 'Lámpara de sal natural', intencion: 'Luz cálida y suave', fotos: ['ADHIRA_0045.jpg', 'ADHIRA_0044.jpg', 'ADHIRA_0046.jpg'],
    desc: 'Piedras de sal rosada: cada una es única, con tonos rosados y anaranjados de los minerales de la sal. Encendida, se ilumina desde adentro.', ritual: 'Limpiala con un paño seco y encendela seguido: el calor de la lamparita la mantiene seca. Lejos de baños y cocinas.',
    tags: 'lampara sal rosada himalaya luz calida dormir habitacion relajar velador regalo', destacado: true },
  { id: 'sal-vidrio', cat: 'sal', nombre: 'Lámpara de sal en vidrio', intencion: 'Moderna', fotos: ['ADHIRA_0047.jpg'],
    desc: 'Un formato moderno con piedras de sal dentro de vidrio, para la mesa de luz o el escritorio.', ritual: 'Encendela un rato antes de dormir para bajar el ritmo.',
    tags: 'lampara sal vidrio moderna velador escritorio mesa de luz' },
  { id: 'sal-cisne', cat: 'sal', nombre: 'Cisne de cerámica con sal', intencion: 'Deco aun apagada', fotos: ['ADHIRA_0048.jpg'],
    desc: 'Cerámica calada en forma de cisne con piedras de sal. Es un objeto de deco incluso apagada.', ritual: 'Ubicalo en el living o la habitación, lejos de la humedad.',
    tags: 'lampara sal ceramica cisne deco regalo' },
  { id: 'sal-cuenco', cat: 'sal', nombre: 'Cuenco de cerámica con sal', intencion: 'Para cada rincón', fotos: ['ADHIRA_0050.jpg', 'ADHIRA_0087.jpg'],
    desc: 'Cuencos de cerámica moteada con piedras de sal rosada y luz interior.', ritual: 'Un cuenco en el escritorio da una luz tenue que descansa la vista.',
    tags: 'lampara sal ceramica cuenco bowl moteada' },
  { id: 'sal-luna', cat: 'sal', nombre: 'Luna de cerámica con sal', intencion: 'Intuición', fotos: ['ADHIRA_0057.jpg', 'ADHIRA_0058.jpg'],
    desc: 'Media luna de cerámica moteada que abraza las piedras de sal. Una de las más pedidas.', ritual: 'Encendela en noches de luna nueva para tu ritual de intenciones.',
    tags: 'lampara sal ceramica luna media luna intuicion regalo', destacado: true },
  { id: 'sal-cilindro', cat: 'sal', nombre: 'Lámpara cilindro calado', intencion: 'Sombras que dibujan', fotos: ['ADHIRA_0073.jpg', 'ADHIRA_0055.jpg', 'ADHIRA_0049.jpg', 'ADHIRA_0072.jpg'],
    desc: 'Cilindro de cerámica con hojas caladas: encendida, proyecta sombras sobre la pared.', ritual: 'Ponela en un rincón oscuro y mirá cómo dibuja la pared.',
    tags: 'lampara sal ceramica cilindro calado hojas sombras' },
  { id: 'sal-gota', cat: 'sal', nombre: 'Lámpara gota calada', intencion: 'Luz que respira', fotos: ['ADHIRA_0056.jpg', 'ADHIRA_0086.jpg'],
    desc: 'Forma de gota en cerámica moteada con calados, que deja escapar la luz de la sal.', ritual: 'Ideal como velador para una luz muy tenue.',
    tags: 'lampara sal ceramica gota llama calada velador' },

  // Lámparas turcas
  { id: 'turca', cat: 'turcas', nombre: 'Lámpara turca de mosaico', intencion: 'Calidez y color', fotos: ['ADHIRA_0067.jpg', 'ADHIRA_0068.jpg'],
    desc: 'Mosaicos de vidrio de colores hechos a mano que llenan el ambiente de reflejos.', ritual: 'Encendela de noche con las demás luces apagadas y disfrutá los reflejos.',
    variantes: ['Mosaico rojo', 'Mosaico multicolor'], tags: 'lampara turca mosaico vidrio colores velador reflejos regalo calidez', destacado: true },

  // Aromas para el hogar
  { id: 'difusor-auto', cat: 'aromas', nombre: 'Difusor automático', intencion: 'Aroma constante', fotos: ['ADHIRA_0017.jpg', 'ADHIRA_0016.jpg'],
    desc: 'Se programa y perfuma solo, cada cierto tiempo. Para el living, la oficina o el local.', ritual: 'Ubicalo alto y en un lugar de paso para que el aroma recorra todo el ambiente.',
    variantes: ['Blanco', 'Negro'], tags: 'difusor automatico aromatizador oficina local comercio aroma constante pilas', destacado: true },
  { id: 'aerosol', cat: 'aromas', nombre: 'Repuesto Aero Soft para difusor', intencion: 'Recarga tu difusor', fotos: ['ADHIRA_0065.jpg', 'ADHIRA_0066.jpg'],
    desc: 'Aerosoles de repuesto para difusor automático, con muchos aromas.', ritual: 'Cambiá el aroma según la estación: frutales en verano, cálidos en invierno.',
    variantes: ['Bubble gum', 'Limón', 'Coco', 'Otros aromas'], tags: 'aerosol repuesto recarga difusor aero soft bubble gum chicle aromatizador' },
  { id: 'spray-peras', cat: 'aromas', nombre: 'Home spray Peras y flores blancas', intencion: 'Fresco y dulce', fotos: ['ADHIRA_0060.jpg'],
    desc: 'Aromatizante de telas y ambientes con un aroma fresco y dulce.', ritual: 'Rociá en el aire o sobre cortinas y almohadones.',
    tags: 'home spray aromatizante textil telas ambientes peras flores blancas aero soft', destacado: true },
  { id: 'spray-cafe', cat: 'aromas', nombre: 'Home spray Café & Whisky', intencion: 'Cálido y profundo', fotos: ['ADHIRA_0074.jpg', 'ADHIRA_0075.jpg'],
    desc: 'Aromatizante de telas y ambientes con notas de café tostado y whisky. Ideal para livings y locales.', ritual: 'Un par de disparos en la entrada al recibir visitas.',
    tags: 'home spray aromatizante textil telas ambientes cafe whisky aero soft calido' },
  { id: 'aromatizantes', cat: 'aromas', nombre: 'Aromatizantes Aero Soft', intencion: 'Aromas para toda la casa', fotos: ['ADHIRA_0082.jpg', 'ADHIRA_0083.jpg'],
    desc: 'Línea de aromatizantes en distintos formatos y aromas: limón, coco y muchos más.', ritual: 'Elegí un aroma por ambiente y armá la identidad de tu casa.',
    variantes: ['Limón', 'Coco', 'Otros aromas'], tags: 'aromatizante aero soft limon coco ambientes textil' },
  { id: 'varillas', cat: 'aromas', nombre: 'Difusor de varillas', intencion: 'Perfuma sin fuego', fotos: ['ADHIRA_0081.jpg'],
    desc: 'Frasco con esencia y varillas que absorben y liberan el aroma de forma continua. Sin llama ni electricidad.', ritual: 'Girá las varillas una vez por semana para renovar la intensidad.',
    tags: 'difusor varillas palitos esencia sin fuego baño habitacion regalo' },
  { id: 'esencias', cat: 'aromas', nombre: 'Esencias aromáticas', intencion: 'Para tu hornito', fotos: ['ADHIRA_0088.jpg', 'ADHIRA_0061.jpg'],
    desc: 'Esencias para hornito y difusores, en muchos aromas.', ritual: 'Poné agua en el platito del hornito y unas gotas de esencia. Encendé una vela de té abajo.',
    tags: 'esencia aceite hornito difusor aroma gotas' },

  // Accesorios
  { id: 'hornito', cat: 'accesorios', nombre: 'Hornito de cerámica', intencion: 'Ritual de domingo', fotos: ['ADHIRA_0027.jpg'],
    desc: 'Hornito de cerámica con estrellas caladas para esencias. La vela de té calienta el agua y libera el aroma.', ritual: 'Poné agua y unas gotas de esencia en el platito, encendé la vela abajo y dejalo siempre a la vista.',
    tags: 'hornito quemador esencia vela ceramica estrellas aroma' },
  { id: 'porta-bambu', cat: 'accesorios', nombre: 'Porta sahumerio de bambú', intencion: 'Estable y seguro', fotos: ['ADHIRA_0025.jpg', 'ADHIRA_0026.jpg'],
    desc: 'Torre de bambú con orificios para sostener el sahumerio y juntar las cenizas.', ritual: 'Ubicalo en una superficie estable, lejos de cortinas y de los chicos.',
    tags: 'porta sahumerio sahumador incensario bambu cenizas soporte' },
];

/* Regalos con intención (carrusel) */
const REGALOS = [
  { prod: 'ganesha-dorado', titulo: 'Ganesha', em: 'abrir caminos', texto: 'Para alguien que empieza algo nuevo: un trabajo, una casa, un proyecto.' },
  { prod: 'buda-meditando', titulo: 'Buda', em: 'calma', texto: 'Para quien necesita frenar y encontrar paz en su rincón.' },
  { prod: 'buho', titulo: 'Búho', em: 'sabiduría', texto: 'Para estudiantes, docentes o esa persona que siempre da buenos consejos.' },
  { prod: 'gato-negro', titulo: 'Gato egipcio', em: 'protección', texto: 'Para cuidar el hogar, inspirado en Bastet, la diosa protectora de la casa.' },
  { prod: 'cascada-loto', titulo: 'Cascada', em: 'pausa', texto: 'Para quien ama los momentos de calma: el humo cae como agua.' },
  { prod: 'turca', titulo: 'Lámpara turca', em: 'calidez', texto: 'Para quien busca color y luz en su casa.' },
  { prod: 'heritage', titulo: 'Sahumerio', em: 'armonía', texto: 'Un clásico para perfumar y renovar los ambientes.' },
  { prod: 'difusor-auto', titulo: 'Difusor', em: 'aroma constante', texto: 'Para la oficina o el local: perfuma solo, todo el día.' },
];

/* Rituales (pestañas) */
const RITUALES = [
  { id: 'cascada', nombre: 'Cascada de humo', foto: 'ADHIRA_0031.jpg', ante: 'El humo que cae como agua', prods: ['conos', 'cascada-loto'],
    pasos: [['Usá conos de reflujo', 'Tienen un agujero abajo: por ahí baja el humo y forma la cascada.'], ['Encendé la punta', 'Dejá que se haga brasa unos segundos y apagá la llama soplando suave.'], ['Colocalo arriba', 'Sobre el orificio de la cascada. En segundos el humo empieza a caer.'], ['Sin corrientes de aire', 'Sin viento el efecto es más lindo. Nunca la dejes sola encendida.']] },
  { id: 'anio', nombre: 'Año Nuevo', foto: 'ADHIRA_0062.jpg', ante: 'Limpiá la energía de tu hogar', prods: ['masala-nagchampa', 'porta-bambu'],
    pasos: [['Ordená y ventilá', 'Abrí ventanas y sacá lo que ya no usás.'], ['Elegí tu aroma', 'Citronela, lavanda, nag champa… el que más te guste.'], ['Prepará el sahumador', 'Un porta sahumerio estable, lejos de cortinas y de los chicos.'], ['Recorré cada ambiente', 'Del fondo de la casa hacia la puerta de entrada.'], ['Intención en cada paso', 'Pensá en lo que querés que llegue con el año nuevo.'], ['Cerrá en la entrada', 'Dejá que el sahumerio termine cerca de la puerta y agradecé.']] },
  { id: 'hornito', nombre: 'Hornito y esencia', foto: 'ADHIRA_0027.jpg', ante: 'Ritual de domingo', prods: ['hornito', 'esencias'],
    pasos: [['Agua y esencia', 'Poné agua en el platito y unas gotas de esencia.'], ['Vela de té', 'Encendé una vela de té abajo.'], ['Siempre a la vista', 'Dejá que el aroma llene el ambiente, sin perderlo de vista.']] },
  { id: 'sal', nombre: 'Lámpara de sal', foto: 'ADHIRA_0045.jpg', ante: 'Dónde ubicarla y cómo cuidarla', prods: ['sal-natural', 'sal-luna'],
    pasos: [['Elegí el lugar', 'Living, habitación o escritorio. Ni en baños ni en cocinas.'], ['Encendela seguido', 'El calor de la lamparita la mantiene seca.'], ['Limpiala en seco', 'Con un paño seco, nunca con agua.']] },
];

const LUNA = [
  { dia: '8', mes: 'dic', titulo: 'Luna nueva · intenciones', texto: 'Prendé un sahumerio, escribí tres intenciones y guardá el papel hasta la próxima luna nueva.' },
  { dia: '23', mes: 'dic', titulo: 'Luna llena · soltar', texto: 'Pasá un sahumerio de adentro hacia la puerta, escribí lo que querés dejar atrás y rompé el papel.' },
  { dia: '31', mes: 'dic', titulo: 'Año Nuevo · limpieza', texto: 'Recorré tu casa con el sahumerio y cerrá en la entrada con una intención para 2027.' },
];

const FAQ = [
  ['¿Cómo hago un pedido?', 'Sumá los productos a “Mi pedido”, completá tu nombre y tocá “Enviar pedido por WhatsApp”. Te respondemos con precio, stock y costo de envío.'],
  ['¿Hacen envíos?', 'Sí. Al mandarnos el pedido elegí “Envío” y contanos tu localidad: te pasamos el costo y los tiempos.'],
  ['¿Qué medios de pago aceptan?', () => `Aceptamos ${listaPagos()}. Elegí el que prefieras al mandar tu pedido.`],
  ['¿Venden por mayor?', 'Escribinos por WhatsApp contándonos qué necesitás y te pasamos las condiciones.'],
  ['¿Cómo uso una cascada de humo?', 'Con conos de reflujo: encendé la punta, apagá la llama, colocalo sobre el orificio y el humo cae por la figura. Mirá el ritual paso a paso más arriba.'],
  ['¿Puedo armar un regalo?', '¡Claro! Contanos para quién es en la nota del pedido o preguntale a la IA y te ayudamos a elegir.'],
];

/* =========================================================
   Utilidades
   ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
// Fotos livianas: 's' = 640 px (tarjetas), 'm' = 1400 px (ficha y visor)
const foto = (f, t = 's') => CONFIG.img + t + '/' + f.replace(/\.jpg$/i, '.webp');
const porId = id => PRODUCTOS.find(p => p.id === id);
const catDe = id => CATEGORIAS.find(c => c.id === id);
const norm = s => (s || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ');
const esc = s => (s || '').toString().replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esEscritorio = () => matchMedia('(min-width: 960px)').matches;

// Aviso flotante; con conAccion muestra el botón "Ver pedido"
function aviso(txt, conAccion = false) {
  const a = $('#aviso');
  $('#avisoTxt').textContent = txt;
  $('#avisoAccion').hidden = !conAccion;
  a.classList.add('visible');
  clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('visible'), conAccion ? 3400 : 2400);
}

function linkWp(texto = '') {
  const base = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}` : 'https://wa.me/';
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

/* =========================================================
   Buscador inteligente (sin acentos, sinónimos, tolera errores)
   ========================================================= */
const SINONIMOS = {
  incienso: 'sahumerio', inciensos: 'sahumerio', sahumerios: 'sahumerio', varilla: 'sahumerio', varillas: 'sahumerio',
  elefante: 'ganesha', lechuza: 'buho', gata: 'gato', egipto: 'egipcio', velador: 'lampara', luz: 'lampara', lamparas: 'lampara',
  perfume: 'aroma', perfumar: 'aroma', olor: 'aroma', aromas: 'aroma', aromatizador: 'aromatizante', backflow: 'cascada', humo: 'cascada',
  cascadas: 'cascada', budha: 'buda', buddha: 'buda', budas: 'buda', gatos: 'gato', figura: 'figuras', estatua: 'figuras',
  spray: 'home spray', mosquito: 'citronela', mosquitos: 'citronela', sandalo: 'sandalo', quemador: 'hornito', sahumador: 'porta',
};

const INDICE = PRODUCTOS.map(p => ({
  p,
  nombre: norm(p.nombre),
  todo: norm([p.nombre, p.intencion, catDe(p.cat).nombre, p.tags, (p.variantes || []).join(' '), p.desc].join(' ')),
}));

function distancia(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

const VACIAS = new Set('de la el los las un una unos unas para con por que y o a en mi me tu algo quiero busco tenes tienen hay del al es lo se como'.split(' '));

function buscar(q) {
  const palabras = norm(q).split(/\s+/).filter(w => w.length > 1 && !VACIAS.has(w)).map(w => SINONIMOS[w] || w);
  if (!palabras.length) return [];
  return INDICE.map(({ p, nombre, todo }) => {
    let pts = 0, aciertos = 0;
    const tokens = todo.split(/\s+/);
    for (const w of palabras) {
      let ok = false;
      if (nombre.includes(w)) { pts += 6; ok = true; }
      else if (todo.includes(w)) { pts += 3; ok = true; }
      else if (w.length > 3 && tokens.some(t => t.startsWith(w.slice(0, -1)) || (t.length > 3 && distancia(w, t) <= (w.length > 6 ? 2 : 1)))) { pts += 1.5; ok = true; }
      if (ok) aciertos++;
    }
    if (aciertos === palabras.length) pts += 4;
    return { p, pts };
  }).filter(r => r.pts > 0).sort((a, b) => b.pts - a.pts).map(r => r.p);
}

/* =========================================================
   Render: tarjetas, categorías, carruseles
   ========================================================= */
// Cuántas unidades de un producto hay en el pedido (todas sus opciones)
const enPedido = id => carrito.filter(i => i.id === id).reduce((s, i) => s + i.cant, 0);

// Botones de la tarjeta: "Sumar", "Elegir" (si tiene opciones) o el contador − n + si ya está en el pedido
function accionesTarjeta(p) {
  const n = enPedido(p.id);
  if (p.variantes) {
    return `<button class="btn-sumar ${n ? 'con-cant' : ''}" data-ver="${p.id}">${n ? `<span class="burbuja">${n}</span> Agregar otra` : '<svg><use href="#i-bolsa"/></svg> Elegir opción'}</button>`;
  }
  if (n) {
    return `<div class="paso-cant" role="group" aria-label="Cantidad en tu pedido">
      <button data-tcant="-1" data-id="${p.id}" aria-label="Quitar uno">−</button>
      <span><b>${n}</b> en pedido</span>
      <button data-tcant="1" data-id="${p.id}" aria-label="Sumar uno">+</button></div>`;
  }
  return `<button class="btn-sumar" data-sumar="${p.id}"><svg><use href="#i-bolsa"/></svg> Sumar</button>`;
}

function tarjeta(p, i = 0) {
  const [f1, f2] = p.fotos;
  return `<article class="prod" style="--i:${i % 12}" data-id="${p.id}">
    <div class="arco prod-foto" data-ver="${p.id}"${p.cat === "cascadas" || p.cat === "sahumerios" ? " data-humo=\"1\"" : ""} role="button" tabindex="0" aria-label="Ver ${esc(p.nombre)}">
      <img src="${foto(f1)}" alt="${esc(p.nombre)}" loading="lazy" decoding="async">
      ${f2 ? `<img src="${foto(f2)}" alt="" loading="lazy" decoding="async">` : ''}
      ${p.destacado ? '<span class="prod-tag">Favorito</span>' : ''}
      ${p.fotos.length > 1 ? `<span class="prod-nfotos" aria-label="${p.fotos.length} fotos"><svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="14" height="13" rx="3"/><path d="M7 3h11a3 3 0 0 1 3 3v10"/></g></svg>${p.fotos.length}</span>` : ''}
    </div>
    <div class="prod-info">
      <span class="prod-cat">${esc(catDe(p.cat).corto)}</span>
      <h3 class="prod-nombre" data-ver="${p.id}">${esc(p.nombre)}</h3>
      <p class="prod-intencion">${esc(p.intencion)}</p>
      ${p.variantes ? `<p class="prod-opciones">${p.variantes.length} opciones</p>` : ''}
      <div class="prod-acciones">
        <div class="prod-accion">${accionesTarjeta(p)}</div>
        <button class="btn-ver" data-ver="${p.id}" aria-label="Ver detalle de ${esc(p.nombre)}"><svg><use href="#i-flecha"/></svg></button>
      </div>
    </div>
  </article>`;
}

// Actualiza los botones de todas las tarjetas visibles sin redibujar la página
function refrescarTarjetas() {
  $$('.prod[data-id]').forEach(t => {
    const p = porId(t.dataset.id), caja = $('.prod-accion', t);
    if (p && caja) caja.innerHTML = accionesTarjeta(p);
  });
}

function renderCategorias() {
  $('#categoriasPista').innerHTML = CATEGORIAS.map(c => {
    const n = PRODUCTOS.filter(p => p.cat === c.id).length;
    return `<a href="#catalogo" class="cat-card" data-filtro="${c.id}">
      <div class="arco"${c.id === "cascadas" || c.id === "sahumerios" ? " data-humo=\"2\"" : ""}><img src="${foto(c.foto)}" alt="" loading="lazy"><span>${esc(c.nombre)}</span></div>
      <small>${n} ${n === 1 ? 'producto' : 'productos'}</small></a>`;
  }).join('');

  const nav = $('#lateralNav');
  nav.insertAdjacentHTML('beforeend', CATEGORIAS.map(c =>
    `<a href="#catalogo" data-filtro="${c.id}">${esc(c.nombre)} <span class="cat-n">${PRODUCTOS.filter(p => p.cat === c.id).length}</span></a>`).join(''));
  $$('.lateral-nav a').forEach((a, i) => a.style.setProperty('--i', i));

  $('#filtros').innerHTML = [`<button class="filtro activo" data-filtro="todos" role="tab">Todo <i>${PRODUCTOS.length}</i></button>`]
    .concat(CATEGORIAS.map(c => `<button class="filtro" data-filtro="${c.id}" role="tab">${esc(c.corto)} <i>${PRODUCTOS.filter(p => p.cat === c.id).length}</i></button>`)).join('');

  $$('[data-contar]').forEach(el => {
    el.dataset.contar = el.dataset.contar === '7' ? CATEGORIAS.length : PRODUCTOS.length;
  });
}

let filtroActual = 'todos', busquedaActual = '';

function renderGrilla() {
  let lista = busquedaActual ? buscar(busquedaActual) : PRODUCTOS;
  if (filtroActual !== 'todos') lista = lista.filter(p => p.cat === filtroActual);
  $('#grilla').innerHTML = lista.map(tarjeta).join('');
  $('#sinResultados').hidden = lista.length > 0;
  const info = $('#resultadoInfo');
  if (busquedaActual) info.innerHTML = `${lista.length} resultado${lista.length === 1 ? '' : 's'} para “${esc(busquedaActual)}” <button data-limpiar>Ver todo</button>`;
  else info.textContent = filtroActual === 'todos' ? `${lista.length} productos` : `${lista.length} en ${catDe(filtroActual).nombre}`;
  $$('.filtro').forEach(b => b.classList.toggle('activo', b.dataset.filtro === filtroActual));
}

function filtrar(cat) {
  filtroActual = cat; busquedaActual = ''; $('#q').value = '';
  renderGrilla();
  const activo = $(`.filtro[data-filtro="${cat}"]`);
  activo && activo.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
}

function renderDestacados() {
  $('#destacadosPista').innerHTML = PRODUCTOS.filter(p => p.destacado).map(tarjeta).join('');
}

function renderRegalos() {
  $('#regalosPista').innerHTML = REGALOS.map(r => {
    const p = porId(r.prod);
    return `<article class="regalo">
      <div class="arco" data-ver="${p.id}" data-humo="1" role="button" tabindex="0"><img src="${foto(p.fotos[0])}" alt="${esc(p.nombre)}" loading="lazy"></div>
      <h3>${esc(r.titulo)} · <em>${esc(r.em)}</em></h3>
      <p>${esc(r.texto)}</p>
      <button class="btn btn-claro" data-sumar="${p.id}"><svg><use href="#i-bolsa"/></svg> Sumar al pedido</button>
    </article>`;
  }).join('');
}

function renderRituales() {
  $('#ritualesTabs').innerHTML = RITUALES.map((r, i) => `<button class="pestana ${i ? '' : 'activo'}" data-ritual="${r.id}" role="tab">${esc(r.nombre)}</button>`).join('');
  mostrarRitual(RITUALES[0].id);
}

function mostrarRitual(id) {
  const r = RITUALES.find(x => x.id === id);
  $$('.pestana').forEach(b => b.classList.toggle('activo', b.dataset.ritual === id));
  $('#ritualPanel').innerHTML = `<button class="arco ritual-foto ritual-anim" data-humo="2" data-visor="${r.foto}" data-visor-titulo="${esc(r.nombre)}" aria-label="Ampliar foto"><img src="${foto(r.foto, 'm')}" alt="" loading="lazy"></button>
    <div class="ritual-anim">
      <p class="ante">${esc(r.ante)}</p>
      <h3 class="titulo" style="font-size:clamp(32px,4vw,46px)">${esc(r.nombre)}</h3>
      <ol class="ritual-pasos">${r.pasos.map(([t, d], i) => `<li style="--i:${i}"><div><b>${esc(t)}</b><span>${esc(d)}</span></div></li>`).join('')}</ol>
      <button class="btn btn-oscuro" data-sumar-varios="${r.prods.join(',')}"><svg><use href="#i-bolsa"/></svg> Sumar lo necesario</button>
    </div>`;
}

function renderLuna() {
  $('#lunaLista').innerHTML = LUNA.map(l => `<li><div class="luna-fecha"><b>${l.dia}</b><small>${l.mes}</small></div><div><h3>${esc(l.titulo)}</h3><p>${esc(l.texto)}</p></div></li>`).join('');
}

function renderGaleria() {
  const fotos = ['ADHIRA_0080.jpg', 'ADHIRA_0034.jpg', 'ADHIRA_0068.jpg', 'ADHIRA_0045.jpg', 'ADHIRA_0029.jpg', 'ADHIRA_0040.jpg', 'ADHIRA_0078.jpg', 'ADHIRA_0057.jpg', 'ADHIRA_0061.jpg', 'ADHIRA_0018.jpg'];
  $('#galeria').innerHTML = fotos.map((f, i) => `<button class="galeria-item" data-visor="${fotos.join(',')}" data-visor-i="${i}" data-visor-titulo="Nuestro espacio" aria-label="Ampliar foto ${i + 1}"><img src="${foto(f)}" alt="" loading="lazy"></button>`).join('');
}

// Compartir un producto: menú nativo del celular o copiar el link
async function compartir(p) {
  if (!p) return;
  const url = `${location.origin}${location.pathname}#p-${p.id}`;
  const datos = { title: `${p.nombre} · ADHIRA`, text: `${p.nombre} — ${p.intencion}`, url };
  try {
    if (navigator.share) { await navigator.share(datos); return; }
    await navigator.clipboard.writeText(url);
    aviso('Link copiado 🔗');
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    prompt('Copiá este link:', url);
  }
}

function renderFaq() {
  $('#faq').innerHTML = FAQ.map(([q, a]) => `<details class="revelar"><summary>${esc(q)}</summary><p>${esc(typeof a === 'function' ? a() : a)}</p></details>`).join('');
}

// "Efectivo, Transferencia, Mercado Pago y Tarjeta"
function listaPagos() {
  const p = CONFIG.pagos;
  return p.length > 1 ? p.slice(0, -1).join(', ') + ' y ' + p[p.length - 1] : (p[0] || '');
}

function renderPagos() {
  const caja = $('#pagos');
  if (!CONFIG.pagos.length) { caja.hidden = true; return; }
  caja.insertAdjacentHTML('beforeend', CONFIG.pagos.map((p, i) =>
    `<label class="opcion"><input type="radio" name="pago" value="${esc(p)}"${i ? '' : ' checked'}><span>${esc(p)}</span></label>`).join(''));
}

/* =========================================================
   Carruseles: deslizar con el dedo, arrastrar con el mouse, flechas y puntos
   ========================================================= */
function iniciarCarruseles() {
  $$('[data-carrusel]').forEach(car => {
    const pista = $('.carrusel-pista', car);
    const prev = $('.prev', car), next = $('.next', car);
    const paso = () => (pista.firstElementChild?.offsetWidth || 260) + 16;

    prev && prev.addEventListener('click', () => pista.scrollBy({ left: -paso() * 2 }));
    next && next.addEventListener('click', () => pista.scrollBy({ left: paso() * 2 }));

    // Puntos de posición
    const puntos = document.createElement('div');
    puntos.className = 'puntos';
    car.appendChild(puntos);

    const actualizar = () => {
      const max = pista.scrollWidth - pista.clientWidth;
      if (prev) prev.disabled = pista.scrollLeft < 8;
      if (next) next.disabled = pista.scrollLeft > max - 8;
      const n = Math.min(8, Math.max(1, Math.ceil(pista.scrollWidth / pista.clientWidth)));
      if (puntos.children.length !== n) puntos.innerHTML = '<i></i>'.repeat(n);
      const idx = max > 0 ? Math.round((pista.scrollLeft / max) * (n - 1)) : 0;
      [...puntos.children].forEach((p, i) => p.classList.toggle('on', i === idx));
      puntos.style.display = n > 1 ? '' : 'none';
    };
    pista.addEventListener('scroll', () => requestAnimationFrame(actualizar), { passive: true });
    addEventListener('resize', actualizar);
    setTimeout(actualizar, 300);

    // Arrastrar con el mouse (en el celular el deslizado es nativo)
    let x0 = 0, s0 = 0, abajo = false, movio = false;
    pista.classList.add('arrastrable');
    pista.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      abajo = true; movio = false; x0 = e.clientX; s0 = pista.scrollLeft;
    });
    addEventListener('pointermove', e => {
      if (!abajo) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 6) { movio = true; pista.classList.add('agarrado'); }
      if (movio) pista.scrollLeft = s0 - dx;
    });
    addEventListener('pointerup', () => {
      if (!abajo) return;
      abajo = false;
      pista.classList.remove('agarrado');
    });
    pista.addEventListener('click', e => { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true);
  });
}

/* =========================================================
   Paneles deslizantes (menú, pedido, asistente) y ficha
   ========================================================= */
/* Botón "atrás" del celular/navegador: cierra lo que esté abierto (foto, ficha, panel)
   en vez de salir de la página. Cada capa abierta suma un paso al historial. */
const Capas = (() => {
  const pila = [], pendientes = [];
  let ignorar = 0;
  const empujar = (nombre, url) => history.pushState({ adhira: nombre }, '', url || location.href);
  addEventListener('popstate', () => {
    if (ignorar) {
      ignorar--;
      if (!ignorar) while (pendientes.length) { const p = pendientes.shift(); empujar(p.nombre, p.url); }
      return;
    }
    const c = pila.pop();
    if (c) c.cerrar();
  });
  return {
    abrir(nombre, cerrar, url) {
      if (pila.some(c => c.nombre === nombre)) return;
      pila.push({ nombre, cerrar });
      if (ignorar) pendientes.push({ nombre, url }); else empujar(nombre, url);
    },
    // La capa se cerró con un botón: quitar su paso del historial
    cerrada(nombre) {
      const i = pila.map(c => c.nombre).lastIndexOf(nombre);
      if (i < 0) return;
      pila.splice(i, 1);
      const pend = pendientes.findIndex(p => p.nombre === nombre);
      if (pend >= 0) { pendientes.splice(pend, 1); return; }
      ignorar++; history.back();
    },
  };
})();

const velo = $('#velo');
let panelAbierto = null;

function abrirPanel(panel) {
  if (panelAbierto && panelAbierto !== panel) cerrarPanel(panelAbierto, true);
  Capas.abrir('panel', () => cerrarPanel(panelAbierto, false, true));
  panelAbierto = panel;
  panel.classList.add('abierto');
  panel.setAttribute('aria-hidden', 'false');
  document.body.classList.add('panel-abierto');
  const usaVelo = !(panel.id === 'ia' && esEscritorio());
  if (usaVelo) {
    velo.hidden = false;
    requestAnimationFrame(() => velo.classList.add('visible'));
    document.body.classList.add('bloqueado');
  }
  if (panel.id === 'menuLateral') $('#abrirMenu').setAttribute('aria-expanded', 'true');
}

function cerrarPanel(panel = panelAbierto, cambiando = false, desdeHistorial = false) {
  if (!panel) return;
  if (!cambiando && !desdeHistorial) Capas.cerrada('panel');
  panel.classList.remove('abierto');
  panel.style.transform = '';
  panel.setAttribute('aria-hidden', 'true');
  if (panel.id === 'menuLateral') $('#abrirMenu').setAttribute('aria-expanded', 'false');
  if (panelAbierto === panel) panelAbierto = null;
  if (!cambiando) {
    velo.classList.remove('visible');
    setTimeout(() => { if (!panelAbierto) velo.hidden = true; }, 450);
    document.body.classList.remove('bloqueado', 'panel-abierto');
  }
}

velo.addEventListener('click', () => cerrarPanel());

/* Gestos: deslizar para cerrar */
function deslizable(el, eje, sentido, alCerrar, zona = el) {
  // eje 'x' o 'y'; sentido -1 (izquierda/arriba) o 1 (derecha/abajo) cierra
  let ini = null, otro = 0, delta = 0, decidido = false, activo = false;
  zona.addEventListener('touchstart', e => {
    const t = e.touches[0];
    ini = eje === 'x' ? t.clientX : t.clientY; otro = eje === 'x' ? t.clientY : t.clientX;
    delta = 0; decidido = false; activo = false;
    if (eje === 'y' && zona.scrollTop > 0) ini = null; // si el contenido está scrolleado, no cerrar
  }, { passive: true });
  zona.addEventListener('touchmove', e => {
    if (ini === null) return;
    const t = e.touches[0];
    const d = (eje === 'x' ? t.clientX : t.clientY) - ini;
    const o = (eje === 'x' ? t.clientY : t.clientX) - otro;
    if (!decidido && (Math.abs(d) > 10 || Math.abs(o) > 10)) {
      decidido = true;
      activo = Math.abs(d) > Math.abs(o) && Math.sign(d) === sentido;
      if (activo) el.classList.add('arrastrando');
    }
    if (!activo) return;
    delta = Math.max(0, d * sentido);
    el.style.transform = eje === 'x' ? `translateX(${delta * sentido}px)` : `translateY(${delta}px)`;
  }, { passive: true });
  zona.addEventListener('touchend', () => {
    if (!activo) { ini = null; return; }
    el.classList.remove('arrastrando');
    const tam = eje === 'x' ? el.offsetWidth : el.offsetHeight;
    el.style.transform = '';
    if (delta > Math.min(110, tam * .28)) alCerrar();
    ini = null; activo = false;
  });
}

const menu = $('#menuLateral'), pedido = $('#panelPedido'), ia = $('#ia');
deslizable(menu, 'x', -1, () => cerrarPanel(menu));
deslizable(pedido, 'x', 1, () => cerrarPanel(pedido));
deslizable(ia, 'y', 1, () => cerrarPanel(ia), $('.ia-cab'));

// Deslizar desde el borde izquierdo abre el menú; desde el derecho, el pedido
(() => {
  let x0 = null, y0 = 0, lado = null;
  addEventListener('touchstart', e => {
    if (panelAbierto || !$('#modal').hidden) return;
    const t = e.touches[0];
    lado = t.clientX < 24 ? 'izq' : t.clientX > innerWidth - 24 ? 'der' : null;
    x0 = lado ? t.clientX : null; y0 = t.clientY;
  }, { passive: true });
  addEventListener('touchend', e => {
    if (x0 === null) return;
    const t = e.changedTouches[0], dx = t.clientX - x0, dy = Math.abs(t.clientY - y0);
    if (dy < 60) {
      if (lado === 'izq' && dx > 60) abrirPanel(menu);
      if (lado === 'der' && dx < -60) abrirPanel(pedido);
    }
    x0 = null;
  });
})();

$('#abrirMenu').addEventListener('click', () => abrirPanel(menu));
$('#abrirPedido').addEventListener('click', () => abrirPanel(pedido));

/* ---------- Ficha de producto ---------- */
const modal = $('#modal'), modalCaja = $('#modalCaja');
let fichaEstado = null;

function abrirFicha(id) {
  const p = porId(id); if (!p) return;
  fichaEstado = { id, variante: p.variantes ? p.variantes[0] : '', cant: 1 };
  const relacionados = PRODUCTOS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 8);
  const varias = p.fotos.length > 1;
  const yaTiene = enPedido(p.id);
  $('#modalCuerpo').innerHTML = `
    <div class="ficha-galeria">
      <div class="ficha-marco">
        <div class="ficha-fotos" id="fichaFotos">${p.fotos.map((f, i) => `<button class="ficha-foto" data-ampliar="${i}" aria-label="Ampliar foto ${i + 1}"><img src="${foto(f, 'm')}" alt="${esc(p.nombre)}${varias ? ` · foto ${i + 1}` : ''}" ${i ? 'loading="lazy"' : ''} decoding="async"></button>`).join('')}</div>
        ${varias ? `<button class="ficha-flecha prev" data-fpaso="-1" aria-label="Foto anterior" disabled><svg><use href="#i-flecha"/></svg></button>
        <button class="ficha-flecha next" data-fpaso="1" aria-label="Foto siguiente"><svg><use href="#i-flecha"/></svg></button>
        <span class="ficha-cuenta" id="fichaCuenta">1 / ${p.fotos.length}</span>` : ''}
        <button class="ficha-ampliar" data-ampliar="actual" aria-label="Ver en pantalla completa"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
      </div>
      ${varias ? `<div class="ficha-minis" id="fichaMinis">${p.fotos.map((f, i) => `<button class="${i ? '' : 'on'}" data-fir="${i}" aria-label="Ver foto ${i + 1}"><img src="${foto(f)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
    </div>
    <div class="ficha-info">
      <div class="ficha-meta">
        <span class="prod-cat">${esc(catDe(p.cat).nombre)}</span>
        <button class="ficha-compartir" data-compartir="${p.id}"><svg viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></g></svg> Compartir</button>
      </div>
      <h2 class="titulo" id="modalTitulo">${esc(p.nombre)}</h2>
      <p class="prod-intencion">${esc(p.intencion)}</p>
      ${yaTiene ? `<p class="ficha-ya">✓ Ya tenés ${yaTiene} en tu pedido</p>` : ''}
      <p class="texto">${esc(p.desc)}</p>
      <div class="ficha-ritual"><b>Cómo usarlo</b><p>${esc(p.ritual)}</p></div>
      ${p.variantes ? `<p class="variantes-titulo">Elegí una opción</p><div class="variantes">${p.variantes.map((v, i) => `<button class="variante ${i ? '' : 'activo'}" data-variante="${esc(v)}" aria-pressed="${i ? 'false' : 'true'}">${esc(v)}</button>`).join('')}</div>` : ''}
      <div class="ficha-cant">
        <div class="cantidad"><button data-fcant="-1" aria-label="Menos">−</button><span id="fichaCant">1</span><button data-fcant="1" aria-label="Más">+</button></div>
        <button class="btn btn-oscuro" id="fichaSumar"><svg><use href="#i-bolsa"/></svg> Sumar al pedido</button>
      </div>
      <a class="btn btn-claro btn-ancho ficha-consultar" target="_blank" rel="noopener" href="${linkWp(`Hola ADHIRA! Quería consultar por: ${p.nombre}`)}"><svg><use href="#i-wp"/></svg> Consultar por WhatsApp</a>
    </div>
    ${relacionados.length ? `<div class="ficha-relacionados"><h4>También te puede gustar</h4>
      <div class="carrusel-pista">${relacionados.map(r => `<button class="mini" data-ver="${r.id}"><img src="${foto(r.fotos[0])}" alt="" loading="lazy"><span>${esc(r.nombre)}</span></button>`).join('')}</div></div>` : ''}`;

  // Cambiar de foto: deslizando, con flechas o tocando una miniatura
  const fotosEl = $('#fichaFotos');
  fichaEstado.foto = 0;
  fotosEl.addEventListener('scroll', () => {
    const i = Math.round(fotosEl.scrollLeft / fotosEl.clientWidth);
    if (i === fichaEstado.foto) return;
    fichaEstado.foto = i;
    marcarFotoFicha(i, p.fotos.length);
  }, { passive: true });

  if (!modal.classList.contains('visible')) {
    clearTimeout(cerrarFicha.t);
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('visible'));
    document.body.classList.add('bloqueado');
    Capas.abrir('ficha', () => cerrarFicha(true), '#p-' + id);
  } else {
    history.replaceState(history.state, '', '#p-' + id);   // pasar de una ficha a otra
  }
  modalCaja.scrollTop = 0;
}

function marcarFotoFicha(i, total) {
  const cuenta = $('#fichaCuenta'); if (cuenta) cuenta.textContent = `${i + 1} / ${total}`;
  $$('#fichaMinis button').forEach((b, j) => b.classList.toggle('on', i === j));
  const mini = $(`#fichaMinis [data-fir="${i}"]`);
  if (mini) mini.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  const prev = $('.ficha-flecha.prev', modal), next = $('.ficha-flecha.next', modal);
  if (prev) prev.disabled = i === 0;
  if (next) next.disabled = i === total - 1;
}

function irAFotoFicha(i) {
  const el = $('#fichaFotos'); if (!el) return;
  el.scrollTo({ left: i * el.clientWidth, behavior: reducido ? 'auto' : 'smooth' });
}

function cerrarFicha(desdeHistorial = false) {
  if (!modal.classList.contains('visible')) return;
  modal.classList.remove('visible');
  cerrarFicha.t = setTimeout(() => { modal.hidden = true; }, 450);
  if (!panelAbierto) document.body.classList.remove('bloqueado');
  if (!desdeHistorial) Capas.cerrada('ficha');
}

modal.addEventListener('click', e => {
  if (e.target === modal || e.target.closest('[data-cerrar]')) return cerrarFicha();
  const p = porId(fichaEstado.id);
  const paso = e.target.closest('[data-fpaso]');
  if (paso) return irAFotoFicha(Math.max(0, Math.min(p.fotos.length - 1, fichaEstado.foto + Number(paso.dataset.fpaso))));
  const mini = e.target.closest('[data-fir]');
  if (mini) return irAFotoFicha(Number(mini.dataset.fir));
  const amp = e.target.closest('[data-ampliar]');
  if (amp) return abrirVisor(p.fotos, amp.dataset.ampliar === 'actual' ? fichaEstado.foto : Number(amp.dataset.ampliar), p.nombre);
  const v = e.target.closest('[data-variante]');
  if (v) { fichaEstado.variante = v.dataset.variante; $$('.variante', modal).forEach(b => { b.classList.toggle('activo', b === v); b.setAttribute('aria-pressed', b === v); }); }
  const c = e.target.closest('[data-fcant]');
  if (c) { fichaEstado.cant = Math.max(1, Math.min(99, fichaEstado.cant + Number(c.dataset.fcant))); $('#fichaCant').textContent = fichaEstado.cant; }
  if (e.target.closest('#fichaSumar')) {
    sumar(fichaEstado.id, fichaEstado.variante, fichaEstado.cant, $('#fichaFotos img'));
    cerrarFicha();
  }
});
deslizable(modalCaja, 'y', 1, cerrarFicha);

/* =========================================================
   Visor de fotos a pantalla completa
   deslizar = cambiar · doble toque = acercar · pellizcar = zoom · deslizar abajo = cerrar
   ========================================================= */
const visor = $('#visor'), vEsc = $('#visorEscenario'), vPista = $('#visorPista');
const V = { fotos: [], i: 0, zoom: 1, x: 0, y: 0 };

function abrirVisor(fotos, i = 0, titulo = '') {
  V.fotos = fotos;
  $('#visorTitulo').textContent = titulo;
  vPista.innerHTML = fotos.map((f, j) => `<div class="visor-slide"><img src="${foto(f, 'm')}" alt="${esc(titulo)} · foto ${j + 1}" draggable="false" decoding="async"></div>`).join('');
  $('#visorMinis').innerHTML = fotos.length > 1 ? fotos.map((f, j) => `<button data-vir="${j}" aria-label="Ver foto ${j + 1}"><img src="${foto(f)}" alt=""></button>`).join('') : '';
  visor.classList.toggle('una', fotos.length < 2);
  clearTimeout(cerrarVisor.t);
  visor.hidden = false;
  requestAnimationFrame(() => visor.classList.add('visible'));
  document.body.classList.add('bloqueado', 'visor-abierto');
  Capas.abrir('visor', () => cerrarVisor(true));
  irVisor(i, false);
  setTimeout(() => $('#visorAyuda').classList.add('oculta'), 3500);
}

function cerrarVisor(desdeHistorial = false) {
  if (!visor.classList.contains('visible')) return;
  if (!desdeHistorial) Capas.cerrada('visor');
  document.body.classList.remove('visor-abierto');
  visor.classList.remove('visible');
  cerrarVisor.t = setTimeout(() => { visor.hidden = true; $('#visorAyuda').classList.remove('oculta'); }, 350);
  if (modal.classList.contains('visible')) irAFotoFicha(V.i);           // la ficha queda en la misma foto
  else if (!panelAbierto) document.body.classList.remove('bloqueado');
}

function aplicarZoom(anim = true) {
  const img = $$('.visor-slide img', vPista)[V.i]; if (!img) return;
  img.style.transition = anim ? 'transform .3s var(--ease)' : 'none';
  img.style.transform = `translate(${V.x}px, ${V.y}px) scale(${V.zoom})`;
  visor.classList.toggle('con-zoom', V.zoom > 1);
}

function sinZoom() {
  $$('.visor-slide img', vPista).forEach(im => { im.style.transform = ''; });
  V.zoom = 1; V.x = 0; V.y = 0; visor.classList.remove('con-zoom');
}

function irVisor(i, anim = true) {
  const n = V.fotos.length;
  V.i = Math.max(0, Math.min(n - 1, i));
  sinZoom();
  vPista.style.transition = anim && !reducido ? 'transform .45s var(--ease)' : 'none';
  vPista.style.transform = `translateX(${-V.i * 100}%)`;
  $('#visorCuenta').textContent = n > 1 ? `${V.i + 1} / ${n}` : '';
  $('#visorPrev').disabled = V.i === 0;
  $('#visorNext').disabled = V.i === n - 1;
  $$('#visorMinis button').forEach((b, j) => b.classList.toggle('on', j === V.i));
  const m = $(`#visorMinis [data-vir="${V.i}"]`);
  if (m) m.scrollIntoView({ inline: 'center', block: 'nearest', behavior: anim ? 'smooth' : 'auto' });
}

// Acercar/alejar en el punto tocado
function alternarZoom(cx, cy) {
  if (V.zoom > 1) { V.zoom = 1; V.x = 0; V.y = 0; }
  else {
    const r = vEsc.getBoundingClientRect();
    V.zoom = 2.5;
    V.x = (r.left + r.width / 2 - cx) * 1.5;
    V.y = (r.top + r.height / 2 - cy) * 1.5;
  }
  aplicarZoom();
}

(() => {
  const punteros = new Map();
  let ini = null, pinza = null, modo = null, ultimoToque = 0, ultimoX = 0, ultimoY = 0;

  vEsc.addEventListener('pointerdown', e => {
    if (e.target.closest('.visor-flecha')) return;
    vEsc.setPointerCapture(e.pointerId);
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (punteros.size === 2) {
      const [a, b] = [...punteros.values()];
      pinza = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: V.zoom };
      modo = 'pinza';
    } else {
      ini = { x: e.clientX, y: e.clientY, vx: V.x, vy: V.y, t: Date.now() };
      modo = null;
    }
  });

  vEsc.addEventListener('pointermove', e => {
    if (!punteros.has(e.pointerId)) return;
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (modo === 'pinza' && punteros.size === 2) {
      const [a, b] = [...punteros.values()];
      V.zoom = Math.max(1, Math.min(4, pinza.zoom * Math.hypot(a.x - b.x, a.y - b.y) / pinza.d));
      aplicarZoom(false);
      return;
    }
    if (!ini) return;
    const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
    if (!modo && Math.hypot(dx, dy) > 8) modo = V.zoom > 1 ? 'mover' : (Math.abs(dx) > Math.abs(dy) ? 'pasar' : 'cerrar');
    if (modo === 'mover') { V.x = ini.vx + dx; V.y = ini.vy + dy; aplicarZoom(false); }
    if (modo === 'pasar') {
      const borde = (V.i === 0 && dx > 0) || (V.i === V.fotos.length - 1 && dx < 0) ? .35 : 1;
      vPista.style.transition = 'none';
      vPista.style.transform = `translateX(calc(${-V.i * 100}% + ${dx * borde}px))`;
    }
    if (modo === 'cerrar' && dy > 0) {
      vPista.style.transition = 'none';
      vPista.style.transform = `translateX(${-V.i * 100}%) translateY(${dy}px) scale(${1 - Math.min(dy, 300) / 1500})`;
      visor.style.setProperty('--fondo', Math.max(.35, 1 - dy / 400));
    }
  });

  const soltar = e => {
    if (!punteros.has(e.pointerId)) return;
    punteros.delete(e.pointerId);
    if (modo === 'pinza') { if (punteros.size < 2) { modo = 'mover-fin'; if (V.zoom < 1.05) { sinZoom(); } } return; }
    if (!ini) return;
    const dx = e.clientX - ini.x, dy = e.clientY - ini.y, rapido = Date.now() - ini.t < 250;
    visor.style.removeProperty('--fondo');
    if (modo === 'pasar') {
      if (dx < -60 || (rapido && dx < -25)) irVisor(V.i + 1);
      else if (dx > 60 || (rapido && dx > 25)) irVisor(V.i - 1);
      else irVisor(V.i);
    } else if (modo === 'cerrar') {
      if (dy > 110) cerrarVisor(); else irVisor(V.i);
    } else if (!modo) {
      // Toque simple o doble toque
      const ahora = Date.now();
      if (ahora - ultimoToque < 300 && Math.hypot(e.clientX - ultimoX, e.clientY - ultimoY) < 40) {
        alternarZoom(e.clientX, e.clientY); ultimoToque = 0;
      } else {
        ultimoToque = ahora; ultimoX = e.clientX; ultimoY = e.clientY;
        // Un toque fuera de la foto (sin zoom) cierra
        const tocoFoto = e.target.tagName === 'IMG';
        if (!tocoFoto && V.zoom === 1) setTimeout(() => { if (ultimoToque === ahora) cerrarVisor(); }, 310);
      }
    }
    ini = null; modo = null;
  };
  vEsc.addEventListener('pointerup', soltar);
  vEsc.addEventListener('pointercancel', soltar);

  // Rueda del mouse: zoom
  vEsc.addEventListener('wheel', e => {
    e.preventDefault();
    V.zoom = Math.max(1, Math.min(4, V.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15)));
    if (V.zoom === 1) { V.x = 0; V.y = 0; }
    aplicarZoom();
  }, { passive: false });
})();

$('#visorPrev').addEventListener('click', () => irVisor(V.i - 1));
$('#visorNext').addEventListener('click', () => irVisor(V.i + 1));
$('#visorCerrar').addEventListener('click', cerrarVisor);
$('#visorMinis').addEventListener('click', e => { const b = e.target.closest('[data-vir]'); if (b) irVisor(Number(b.dataset.vir)); });
document.addEventListener('keydown', e => {
  if (visor.hidden) return;
  if (e.key === 'ArrowRight') irVisor(V.i + 1);
  if (e.key === 'ArrowLeft') irVisor(V.i - 1);
  if (e.key === 'Escape') { e.stopImmediatePropagation(); cerrarVisor(); }
}, true);

/* =========================================================
   Pedido (se guarda en el navegador)
   ========================================================= */
let carrito = [];
try { carrito = JSON.parse(localStorage.getItem('adhira-pedido')) || []; } catch { carrito = []; }
carrito = carrito.filter(i => porId(i.id));

const guardar = () => localStorage.setItem('adhira-pedido', JSON.stringify(carrito));

function sumar(id, variante = '', cant = 1, origen = null) {
  const p = porId(id); if (!p) return;
  if (!variante && p.variantes) variante = p.variantes[0];
  const it = carrito.find(i => i.id === id && i.variante === variante);
  if (it) it.cant += cant; else carrito.push({ id, variante, cant });
  guardar(); renderPedido();
  volar(origen, p);
  Humo.bocanada(origen);
  if (navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(12);
  aviso(`Sumaste ${p.nombre}${variante ? ' · ' + variante : ''}`, true);
}

// Cambia la cantidad de un producto sin opciones desde su tarjeta
function cambiarDesdeTarjeta(id, delta) {
  const it = carrito.find(i => i.id === id);
  if (!it) return delta > 0 && sumar(id);
  it.cant += delta;
  if (it.cant < 1) carrito.splice(carrito.indexOf(it), 1);
  guardar(); renderPedido();
}

function volar(origen, p) {
  const destino = $('#abrirPedido');
  const c = $('#contador');
  const pegar = () => { c.classList.remove('salta'); void c.offsetWidth; c.classList.add('salta'); };
  if (!origen || reducido) return pegar();
  const r = origen.getBoundingClientRect(), d = destino.getBoundingClientRect();
  const img = document.createElement('img');
  img.src = foto(p.fotos[0]); img.className = 'volando';
  const tam = 70;
  Object.assign(img.style, { width: tam + 'px', height: tam + 'px', left: r.left + r.width / 2 - tam / 2 + 'px', top: r.top + r.height / 2 - tam / 2 + 'px' });
  document.body.appendChild(img);
  requestAnimationFrame(() => {
    const dx = d.left + d.width / 2 - (r.left + r.width / 2), dy = d.top + d.height / 2 - (r.top + r.height / 2);
    img.style.transform = `translate(${dx}px, ${dy}px) scale(.25)`;
    img.style.opacity = '.4';
  });
  setTimeout(() => { img.remove(); pegar(); }, 820);
}

function renderPedido() {
  const total = carrito.reduce((s, i) => s + i.cant, 0);
  $('#contador').textContent = total;
  $('#contador').classList.toggle('vacio', total === 0);
  $('#pedidoVacio').hidden = carrito.length > 0;
  $('#pedidoForm').hidden = carrito.length === 0;
  $$('.pasos-pedido li')[2]?.classList.toggle('on', carrito.length > 0);
  $('#pedidoResumen').textContent = total ? `${total} ${total === 1 ? 'producto' : 'productos'} · ${carrito.length} ${carrito.length === 1 ? 'artículo' : 'artículos'}` : '';
  $('#pedidoLista').innerHTML = carrito.map((it, idx) => {
    const p = porId(it.id);
    return `<div class="item" data-idx="${idx}">
      <button class="item-foto" data-ver="${p.id}" aria-label="Ver ${esc(p.nombre)}"><img src="${foto(p.fotos[0])}" alt=""></button>
      <div><b>${esc(p.nombre)}</b>${it.variante ? `<small>${esc(it.variante)}</small>` : `<small>${esc(catDe(p.cat).corto)}</small>`}</div>
      <div class="cantidad"><button data-cant="-1" aria-label="${it.cant === 1 ? 'Quitar' : 'Menos'}">${it.cant === 1 ? '<svg viewBox="0 0 24 24" style="width:16px;height:16px"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg>' : '−'}</button><span>${it.cant}</span><button data-cant="1" aria-label="Más">+</button></div>
      <button class="item-quitar" data-quitar aria-label="Quitar"><svg><use href="#i-x"/></svg></button>
    </div>`;
  }).join('');

  // Barra inferior del celular
  const barra = $('#barraPedido');
  barra.hidden = total === 0;
  $('#barraCant').textContent = total;
  $('#barraFotos').innerHTML = carrito.slice(-3).map(it => `<img src="${foto(porId(it.id).fotos[0])}" alt="">`).join('');
  document.body.classList.toggle('con-pedido', total > 0);

  refrescarTarjetas();
}

function quitar(idx) {
  const el = $(`.item[data-idx="${idx}"]`);
  if (el) el.classList.add('saliendo');
  setTimeout(() => { carrito.splice(idx, 1); guardar(); renderPedido(); }, el ? 300 : 0);
}

$('#pedidoLista').addEventListener('click', e => {
  const item = e.target.closest('.item'); if (!item) return;
  const idx = Number(item.dataset.idx);
  const b = e.target.closest('[data-cant]');
  if (b) {
    carrito[idx].cant += Number(b.dataset.cant);
    if (carrito[idx].cant < 1) return quitar(idx);
    guardar(); renderPedido();
  }
  if (e.target.closest('[data-quitar]')) quitar(idx);
});

// Deslizar un producto a la izquierda lo quita
(() => {
  let x0 = 0, el = null, dx = 0;
  const lista = $('#pedidoLista');
  lista.addEventListener('touchstart', e => { el = e.target.closest('.item'); x0 = e.touches[0].clientX; dx = 0; }, { passive: true });
  lista.addEventListener('touchmove', e => {
    if (!el) return;
    dx = Math.min(0, e.touches[0].clientX - x0);
    el.style.transition = 'none'; el.style.transform = `translateX(${dx}px)`; el.style.opacity = 1 + dx / 300;
  }, { passive: true });
  lista.addEventListener('touchend', () => {
    if (!el) return;
    el.style.transition = ''; el.style.transform = ''; el.style.opacity = '';
    if (dx < -110) quitar(Number(el.dataset.idx));
    el = null;
  });
  // que deslizar un ítem no cierre el panel
  lista.addEventListener('touchmove', e => e.stopPropagation(), { passive: true });
})();

$('#esRegalo').addEventListener('change', e => {
  $('#regaloMsj').hidden = !e.target.checked;
  if (e.target.checked) setTimeout(() => $('#regaloMsj textarea').focus(), 50);
});
$('#barraPedido').addEventListener('click', () => abrirPanel(pedido));
$('#avisoAccion').addEventListener('click', () => { $('#aviso').classList.remove('visible'); if (!modal.hidden) cerrarFicha(); abrirPanel(pedido); });

// Recordar nombre y localidad para la próxima vez
(() => {
  const f = $('#pedidoForm');
  try {
    const g = JSON.parse(localStorage.getItem('adhira-datos') || '{}');
    if (g.nombre) f.nombre.value = g.nombre;
    if (g.zona) f.zona.value = g.zona;
  } catch {}
  f.addEventListener('change', () => localStorage.setItem('adhira-datos', JSON.stringify({ nombre: f.nombre.value, zona: f.zona.value })));
})();

$('#vaciarPedido').addEventListener('click', () => {
  if (!confirm('¿Vaciar el pedido?')) return;
  carrito = []; guardar(); renderPedido();
});

$('#pedidoForm').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const lineas = carrito.map(it => {
    const p = porId(it.id);
    return `• ${it.cant} × ${p.nombre}${it.variante ? ` (${it.variante})` : ''}`;
  });
  const msj = [
    '¡Hola ADHIRA! 🌿 Quiero hacer este pedido:',
    '',
    ...lineas,
    '',
    `Nombre: ${d.get('nombre')}`,
    d.get('zona') ? `Localidad: ${d.get('zona')}` : null,
    `Entrega: ${d.get('entrega')}`,
    d.get('pago') ? `Pago: ${d.get('pago')}` : null,
    d.get('regalo') ? '🎁 Es para regalo' : null,
    d.get('regalo') && d.get('tarjeta') ? `Mensaje de la tarjeta: "${d.get('tarjeta')}"` : null,
    d.get('nota') ? `Nota: ${d.get('nota')}` : null,
    '',
    '¿Me confirman precio y disponibilidad? ¡Gracias!',
  ].filter(l => l !== null).join('\n');
  window.open(linkWp(msj), '_blank', 'noopener');
  aviso('Abrimos WhatsApp con tu pedido');
});

/* =========================================================
   Asistente ADHIRA con IA (motor local de intenciones + catálogo)
   ========================================================= */
const INTENCIONES = [
  { claves: ['hola', 'buenas', 'buen dia', 'buenas tardes', 'que tal'], r: () => ({
      txt: '¡Hola! 🌿 Soy el asistente de ADHIRA. Contame qué buscás o para qué momento, y te recomiendo.',
      chips: ['Un regalo', 'Algo para relajarme', 'Limpiar la energía', 'Perfumar la casa'] }) },
  { general: true, claves: ['regalo', 'regalar', 'cumple', 'cumpleanos', 'navidad', 'amigo invisible', 'para mi mama', 'para mi novia', 'obsequio'], r: () => ({
      txt: 'Nos encantan los <b>regalos con intención</b> 🎁. ¿Para quién es? Mientras tanto, estos son los más elegidos para regalar:',
      prods: ['buda-meditando', 'ganesha-dorado', 'cascada-loto', 'turca', 'buho', 'heritage'],
      chips: ['Alguien que empieza algo nuevo', 'Alguien que estudia', 'Alguien estresado', 'Para la casa nueva'] }) },
  { claves: ['empieza', 'nuevo trabajo', 'comienzo', 'proyecto', 'abrir caminos', 'obstaculo', 'emprendimiento', 'negocio'], r: () => ({
      txt: 'Para nuevos comienzos, <b>Ganesha</b>: en la tradición hindú abre caminos y aparta los obstáculos. Ideal para la entrada o el escritorio.',
      prods: ['ganesha-dorado', 'ganesha-blanco', 'cascada-ganesha'] }) },
  { claves: ['estudia', 'estudiante', 'docente', 'maestra', 'maestro', 'profesor', 'sabiduria', 'concentrar', 'foco', 'escritorio'], r: () => ({
      txt: 'El <b>búho</b> simboliza la sabiduría y la intuición: un clásico para el escritorio o la biblioteca. Sumale una lámpara de sal para una luz que descansa la vista.',
      prods: ['buho', 'sal-vidrio', 'sal-cuenco'] }) },
  { claves: ['relaj', 'calma', 'estres', 'ansiedad', 'paz', 'meditar', 'meditacion', 'yoga', 'tranquil', 'nervios'], r: () => ({
      txt: 'Para bajar el ritmo te recomiendo una <b>cascada de humo</b> (el humo cae como agua, hipnotiza), un <b>Buda</b> para tu rincón y un incienso de masala.',
      prods: ['cascada-buda', 'cascada-loto', 'buda-meditando', 'masala-nagchampa'],
      chips: ['¿Cómo se usa la cascada?', 'Algo para dormir mejor'] }) },
  { claves: ['dormir', 'sueno', 'insomnio', 'noche', 'habitacion', 'dormitorio', 'mesa de luz', 'velador'], r: () => ({
      txt: 'Para la habitación, una <b>lámpara de sal</b> encendida un rato antes de dormir da una luz cálida y tenue. Lejos de baños y cocinas.',
      prods: ['sal-natural', 'sal-luna', 'sal-gota', 'buda-pensador'] }) },
  { claves: ['proteger', 'proteccion', 'energia', 'mala onda', 'envidia', 'limpieza', 'limpiar', 'purificar', 'casa nueva', 'mudanza'], r: () => ({
      txt: 'Para cuidar la energía del hogar: el <b>gato egipcio</b> (inspirado en Bastet, protectora de la casa) en la entrada, y un sahumerio para recorrer cada ambiente del fondo hacia la puerta.',
      prods: ['gato-negro', 'gato-blanco', 'sugandh', 'porta-bambu'],
      chips: ['Ritual de Año Nuevo', 'Ver sahumerios'] }) },
  { claves: ['cascada', 'backflow', 'reflujo', 'como se usa', 'como funciona', 'cono'], r: () => ({
      txt: '<b>Cascada de humo, paso a paso:</b><br>1. Usá <b>conos de reflujo</b> (tienen un agujero abajo).<br>2. Encendé la punta y apagá la llama soplando suave.<br>3. Colocalo sobre el orificio: el humo cae por la figura.<br>4. Sin corrientes de aire, y nunca la dejes sola encendida.',
      prods: ['conos', 'cascada-loto', 'cascada-buda', 'cascada-dorada'] }) },
  { claves: ['perfumar', 'olor', 'aroma', 'oler rico', 'ambiente', 'aromatizar', 'oficina', 'local', 'comercio', 'consultorio'], r: () => ({
      txt: 'Para perfumar sin estar pendiente, el <b>difusor automático</b> perfuma solo todo el día. Para telas y almohadones, un <b>home spray</b>. Y sin fuego, el <b>difusor de varillas</b>.',
      prods: ['difusor-auto', 'spray-peras', 'spray-cafe', 'varillas', 'aerosol'] }) },
  { claves: ['luna', 'luna nueva', 'luna llena', 'intencion', 'manifestar', 'soltar'], r: () => ({
      txt: 'En diciembre: <b>luna nueva el 8</b> (ritual de intenciones) y <b>luna llena el 23</b> (ritual de soltar). Necesitás un sahumerio, una vela y papel.',
      prods: ['sal-luna', 'masala-nagchampa', 'heritage'], ir: '#luna' }) },
  { claves: ['ano nuevo', '2027', 'fin de ano', 'renovar'], r: () => ({
      txt: '<b>Ritual de Año Nuevo:</b> ordená y ventilá, elegí tu aroma, recorré la casa del fondo hacia la puerta con una intención en cada paso, y cerrá en la entrada agradeciendo el año.',
      prods: ['sugandh', 'masala-nagchampa', 'porta-bambu', 'ganesha-dorado'], ir: '#rituales' }) },
  { claves: ['mosquito', 'bicho', 'citronela', 'verano', 'patio', 'jardin'], r: () => ({
      txt: 'Para el verano y el patio, los sahumerios <b>Sugandh de citronela</b> son los más pedidos.', prods: ['sugandh', 'porta-bambu'] }) },
  { claves: ['hornito', 'esencia', 'vela'], r: () => ({
      txt: '<b>Hornito y esencia:</b> agua en el platito + unas gotas de esencia, vela de té abajo, y siempre a la vista.', prods: ['hornito', 'esencias'] }) },
  { claves: ['precio', 'cuanto sale', 'cuanto cuesta', 'valor', 'costo', 'lista de precios'], r: () => ({
      txt: 'Los precios te los pasamos actualizados por WhatsApp 💬. Sumá lo que te guste a <b>Mi pedido</b> y mandalo: te respondemos con precio y stock.', chips: ['Ver mi pedido', 'Escribir por WhatsApp'] }) },
  { claves: ['cuanto sale el envio', 'costo de envio', 'cuanto cuesta el envio', 'envio', 'envios', 'mandan', 'llega', 'delivery', 'retiro', 'retirar', 'direccion', 'donde estan', 'horario'], r: () => ({
      txt: 'Hacemos envíos 📦. Al mandar tu pedido elegí “Envío” o “Retiro” y contanos tu localidad: te confirmamos costo y tiempos por WhatsApp.', chips: ['Ver mi pedido', 'Escribir por WhatsApp'] }) },
  { claves: ['pago', 'pagar', 'tarjeta', 'transferencia', 'efectivo', 'mercado pago', 'cuotas'], r: () => ({
      txt: `Aceptamos <b>${esc(listaPagos())}</b> 💳. Elegí el que prefieras al mandar tu pedido.`, chips: ['Ver mi pedido'] }) },
  { claves: ['mayor', 'mayorista', 'revender', 'reventa', 'por cantidad'], r: () => ({
      txt: '¿Querés revender? Escribinos por WhatsApp contando qué necesitás y te pasamos las condiciones.', chips: ['Escribir por WhatsApp'] }) },
  { claves: ['cuidar', 'limpiar la lampara', 'humedad', 'se moja', 'transpira'], r: () => ({
      txt: '<b>Cuidado de la lámpara de sal:</b> limpiala con un paño seco (nunca con agua) y encendela seguido: el calor la mantiene seca. Evitá baños y cocinas.', prods: ['sal-natural'] }) },
  { claves: ['gracias', 'genial', 'buenisimo', 'perfecto', 'joya'], r: () => ({
      txt: '¡Gracias a vos! 🌿 Cuando quieras, mandanos tu pedido por WhatsApp.', chips: ['Ver mi pedido'] }) },
];

const CHIPS_ACCION = {
  'Un regalo': 'Quiero un regalo',
  'Alguien que empieza algo nuevo': 'regalo para alguien que empieza un proyecto',
  'Alguien que estudia': 'regalo para alguien que estudia',
  'Alguien estresado': 'algo para relajarse y calma',
  'Para la casa nueva': 'protección para la casa nueva',
  'Algo para relajarme': 'algo para relajarme',
  'Limpiar la energía': 'limpiar la energía de la casa',
  'Perfumar la casa': 'perfumar la casa',
  '¿Cómo se usa la cascada?': 'cómo se usa la cascada',
  'Algo para dormir mejor': 'algo para dormir',
  'Ritual de Año Nuevo': 'ritual de año nuevo',
  'Ver sahumerios': 'sahumerios',
};

function responder(pregunta) {
  const q = ' ' + norm(pregunta) + ' ';
  if (/escribir por whatsapp/.test(q)) { window.open(linkWp('Hola ADHIRA! Tengo una consulta 🌿'), '_blank', 'noopener'); return { txt: 'Te abrí WhatsApp para que nos escribas 💬' }; }
  if (/ver mi pedido/.test(q)) { setTimeout(() => abrirPanel(pedido), 400); return { txt: 'Te muestro tu pedido 👜' }; }

  // 1) intención con más coincidencias
  let mejor = null, mejorPts = 0;
  for (const it of INTENCIONES) {
    const pts = it.claves.reduce((s, k) => s + (q.includes(norm(k)) ? k.length : 0), 0) * (it.general ? .5 : 1);
    if (pts > mejorPts) { mejor = it; mejorPts = pts; }
  }
  // 2) productos del catálogo que coinciden con lo escrito
  const encontrados = buscar(pregunta).slice(0, 6);

  if (mejor) {
    const r = mejor.r();
    if (encontrados.length && r.prods) {
      // mezclar lo que coincide con la búsqueda delante de la recomendación
      const ids = [...new Set([...encontrados.slice(0, 2).map(p => p.id), ...r.prods])];
      if (/ganesha|buda|buho|gato|cascada|lampara|turca|spray|difusor|sahumerio|incienso|sal/.test(q)) r.prods = ids.slice(0, 6);
    }
    return r;
  }
  if (encontrados.length) {
    return { txt: `Encontré ${encontrados.length === 1 ? 'esto' : 'estas opciones'} en nuestro catálogo 🌿 Tocá la foto para ver el detalle:`, prods: encontrados.map(p => p.id) };
  }
  return { txt: 'Mmm, no lo encontré en el catálogo 🤔. Podés escribirnos por WhatsApp y te ayudamos, o probá con algo como “regalo para relajarse” o “lámpara de sal”.', chips: ['Escribir por WhatsApp', 'Un regalo', 'Perfumar la casa'] };
}

const iaMensajes = $('#iaMensajes');

function mensaje(html, quien = 'bot') {
  const m = document.createElement('div');
  m.className = `msj msj-${quien}`;
  m.innerHTML = html;
  iaMensajes.appendChild(m);
  iaMensajes.scrollTo({ top: iaMensajes.scrollHeight, behavior: 'smooth' });
  return m;
}

function bloqueExtra(r) {
  if (r.prods && r.prods.length) {
    const c = document.createElement('div');
    c.className = 'ia-productos';
    c.innerHTML = r.prods.map(porId).filter(Boolean).map((p, i) => `<div class="ia-prod" style="animation-delay:${i * 70}ms">
      <img src="${foto(p.fotos[0])}" alt="${esc(p.nombre)}" data-ver="${p.id}" loading="lazy">
      <b>${esc(p.nombre)}</b><button data-sumar="${p.id}">+ Sumar</button></div>`).join('');
    iaMensajes.appendChild(c);
  }
  if (r.chips && r.chips.length) {
    const c = document.createElement('div');
    c.className = 'ia-chips';
    c.innerHTML = r.chips.map(ch => `<button data-chip="${esc(ch)}">${esc(ch)}</button>`).join('');
    iaMensajes.appendChild(c);
  }
  if (r.ir) setTimeout(() => { if (!esEscritorio()) cerrarPanel(ia); document.querySelector(r.ir).scrollIntoView({ behavior: 'smooth' }); }, 1600);
  iaMensajes.scrollTo({ top: iaMensajes.scrollHeight, behavior: 'smooth' });
}

function preguntarIA(texto) {
  texto = (texto || '').trim(); if (!texto) return;
  mensaje(esc(texto), 'yo');
  const escr = mensaje('<span class="escribiendo"><i></i><i></i><i></i></span>');
  escr.style.padding = '0';
  const r = responder(CHIPS_ACCION[texto] || texto);
  setTimeout(() => {
    escr.remove();
    mensaje(r.txt);
    bloqueExtra(r);
  }, reducido ? 50 : 650 + Math.min(900, r.txt.length * 4));
}

let iaIniciada = false;
function abrirIA(pregunta = '') {
  abrirPanel(ia);
  if (!iaIniciada) {
    iaIniciada = true;
    const r = INTENCIONES[0].r();
    mensaje(r.txt); bloqueExtra(r);
  }
  if (pregunta) preguntarIA(pregunta);
  else if (esEscritorio()) setTimeout(() => $('#iaInput').focus(), 400);
}

$('#iaForm').addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('#iaInput');
  preguntarIA(inp.value); inp.value = '';
});

iaMensajes.addEventListener('click', e => {
  const ch = e.target.closest('[data-chip]');
  if (ch) { ch.parentElement.remove(); preguntarIA(ch.dataset.chip); }
});

// Atajos fijos sobre el campo de texto
$('#iaAtajos').addEventListener('click', e => {
  const b = e.target.closest('[data-atajo]');
  if (b) preguntarIA(b.dataset.atajo);
});

// Empezar la conversación de nuevo
$('#iaReiniciar').addEventListener('click', () => {
  iaMensajes.innerHTML = '';
  const r = INTENCIONES[0].r();
  mensaje(r.txt); bloqueExtra(r);
});

/* =========================================================
   Buscador del encabezado: sugerencias en vivo + IA
   ========================================================= */
const q = $('#q'), sug = $('#sugerencias');
let sugIdx = -1;

const pareceePregunta = t => /\?|^(que|qué|como|cómo|cual|cuál|quiero|necesito|busco|algo|tienen|hacen|para|recomend)/i.test(t.trim()) || t.trim().split(/\s+/).length >= 4;

const MAS_BUSCADOS = ['Ganesha', 'Lámpara de sal', 'Cascada', 'Buda', 'Sahumerios', 'Difusor'];

function mostrarSugerencias() {
  const t = q.value.trim();
  if (!t) {
    // Campo vacío: búsquedas populares + preguntas para la IA
    sug.innerHTML = `<p class="sug-titulo">Más buscados</p>
      <div class="sug-chips">${MAS_BUSCADOS.map(b => `<button type="button" data-buscar="${esc(b)}">${esc(b)}</button>`).join('')}</div>
      <p class="sug-titulo">Preguntale a la IA</p>
      ${['¿Qué regalo para alguien que estudia?', '¿Cómo se usa una cascada de humo?', 'Algo para dormir mejor'].map(pr =>
        `<button type="button" class="sug sug-ia" data-preguntar="${esc(pr)}"><span class="sug-ic"><svg><use href="#i-ia"/></svg></span><span><b>${esc(pr)}</b></span></button>`).join('')}`;
    sug.hidden = false; sugIdx = -1;
    return;
  }
  const res = buscar(t).slice(0, 5);
  sug.innerHTML = res.map(p => `<button type="button" class="sug" data-ver="${p.id}" role="option">
      <img src="${foto(p.fotos[0])}" alt=""><span><b>${esc(p.nombre)}</b><small>${esc(catDe(p.cat).corto)} · ${esc(p.intencion)}</small></span></button>`).join('')
    + `<button type="button" class="sug sug-ia" data-preguntar role="option"><span class="sug-ic"><svg><use href="#i-ia"/></svg></span>
       <span><b>Preguntarle a la IA</b><small>“${esc(t)}”</small></span></button>`;
  sug.hidden = false; sugIdx = -1;
}

q.addEventListener('input', mostrarSugerencias);
q.addEventListener('focus', mostrarSugerencias);
q.addEventListener('keydown', e => {
  const items = $$('.sug', sug);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    sugIdx = (sugIdx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items.forEach((it, i) => it.classList.toggle('activa', i === sugIdx));
  } else if (e.key === 'Escape') { sug.hidden = true; q.blur(); }
  else if (e.key === 'Enter' && sugIdx >= 0) { e.preventDefault(); items[sugIdx].click(); }
});

$('#buscador').addEventListener('submit', e => {
  e.preventDefault();
  const t = q.value.trim(); if (!t) return;
  sug.hidden = true; q.blur();
  if (pareceePregunta(t) || buscar(t).length === 0) { abrirIA(t); q.value = ''; return; }
  busquedaActual = t; filtroActual = 'todos';
  renderGrilla();
  $('#catalogo').scrollIntoView({ behavior: 'smooth' });
});

$('#btnIA').addEventListener('click', () => {
  const t = q.value.trim();
  sug.hidden = true; q.value = '';
  abrirIA(t);
});

sug.addEventListener('click', e => {
  const pr = e.target.closest('[data-preguntar]');
  if (pr) { const t = pr.dataset.preguntar || q.value; sug.hidden = true; q.value = ''; abrirIA(t); return; }
  const b = e.target.closest('[data-buscar]');
  if (b) {
    sug.hidden = true; q.value = b.dataset.buscar;
    busquedaActual = b.dataset.buscar; filtroActual = 'todos';
    renderGrilla(); $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  }
});

document.addEventListener('click', e => { if (!e.target.closest('.buscador-wrap')) sug.hidden = true; });

/* =========================================================
   Clicks globales (delegación)
   ========================================================= */
document.addEventListener('click', e => {
  // Fotos sueltas que se abren en el visor (galería, rituales, comunidad)
  const vf = e.target.closest('[data-visor]');
  if (vf) {
    const lista = vf.dataset.visor.split(',');
    return abrirVisor(lista, Number(vf.dataset.visorI || 0), vf.dataset.visorTitulo || 'ADHIRA');
  }

  const tc = e.target.closest('[data-tcant]');
  if (tc) return cambiarDesdeTarjeta(tc.dataset.id, Number(tc.dataset.tcant));

  const comp = e.target.closest('[data-compartir]');
  if (comp) return compartir(porId(comp.dataset.compartir));

  const ver = e.target.closest('[data-ver]');
  if (ver) { e.preventDefault(); sug.hidden = true; return abrirFicha(ver.dataset.ver); }

  const s = e.target.closest('[data-sumar]');
  if (s) {
    const origen = s.closest('.prod, .regalo, .ia-prod')?.querySelector('img') || s;
    const p = porId(s.dataset.sumar);
    if (p && p.variantes && !s.closest('.ia-prod')) return abrirFicha(p.id);   // con opciones: elegir primero
    sumar(s.dataset.sumar, '', 1, origen);
    if (s.closest('.ia-prod')) { s.textContent = '✓ Sumado'; s.disabled = true; }
    return;
  }

  const sv = e.target.closest('[data-sumar-varios]');
  if (sv) { sv.dataset.sumarVarios.split(',').forEach((id, i) => setTimeout(() => sumar(id, '', 1, sv), i * 250)); return; }

  const f = e.target.closest('[data-filtro]');
  if (f) {
    if (f.tagName === 'A') e.preventDefault();
    filtrar(f.dataset.filtro);
    if (panelAbierto === menu) cerrarPanel(menu);
    if (f.tagName === 'A') $('#catalogo').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (e.target.closest('[data-limpiar]')) { busquedaActual = ''; renderGrilla(); return; }

  const rt = e.target.closest('[data-ritual]');
  if (rt) return mostrarRitual(rt.dataset.ritual);

  if (e.target.closest('[data-abrir-ia]')) { if (panelAbierto === menu) cerrarPanel(menu, true); return abrirIA(); }

  const cerrar = e.target.closest('[data-cerrar]');
  if (cerrar && cerrar.closest('.lateral, .ia')) { cerrarPanel(cerrar.closest('.lateral, .ia')); return; }

  // Enlaces del menú lateral: cerrar y navegar
  const enlace = e.target.closest('.lateral a[href^="#"]');
  if (enlace) cerrarPanel(menu);
});

// Abrir ficha con Enter en elementos con rol botón
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-ver][role=button]')) abrirFicha(e.target.dataset.ver);
  if (e.key === 'Escape') { if (modal.classList.contains('visible')) cerrarFicha(); else if (panelAbierto) cerrarPanel(); }
});

/* Enlaces de WhatsApp */
$$('[data-wp]').forEach(a => {
  a.href = linkWp('¡Hola ADHIRA! 🌿 Quería hacer una consulta.');
  a.target = '_blank'; a.rel = 'noopener';
});

/* =========================================================
   Movimiento: revelar al scrollear, parallax, contadores, header
   ========================================================= */
function iniciarMovimiento() {
  const io = new IntersectionObserver(ents => ents.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.revelar').forEach(el => io.observe(el));

  // contadores
  const ioC = new IntersectionObserver(ents => ents.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, fin = Number(el.dataset.contar), t0 = performance.now();
    const paso = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso); ioC.unobserve(el);
  }), { threshold: .6 });
  $$('[data-contar]').forEach(el => ioC.observe(el));

  // scroll: barra de progreso, header y parallax
  const prog = $('#progreso'), header = $('#header'), par = $$('[data-parallax]');
  const navLinks = $$('.nav-desktop a');
  const secciones = navLinks.map(a => $(a.getAttribute('href')));
  let tick = false;
  addEventListener('scroll', () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      header.classList.toggle('scrolled', y > 10);
      if (!reducido) par.forEach(el => { el.style.translate = `0 ${y * Number(el.dataset.parallax)}px`; });
      let activo = -1;
      secciones.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 200) activo = i; });
      navLinks.forEach((a, i) => a.classList.toggle('activo', i === activo));
      tick = false;
    });
  }, { passive: true });

  // brillo que sigue al puntero en los botones
  document.addEventListener('pointermove', e => {
    const b = e.target.closest && e.target.closest('.btn'); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', `${e.clientX - r.left}px`); b.style.setProperty('--y', `${e.clientY - r.top}px`);
  });

  // el botón de WhatsApp se presenta unos segundos
  const wp = $('.flotante-wp');
  setTimeout(() => wp.classList.add('expandido'), 2800);
  setTimeout(() => wp.classList.remove('expandido'), 7500);
}

/* Altura real del header para el scroll a secciones */
function medirHeader() {
  document.documentElement.style.setProperty('--header-h', $('#header').offsetHeight + 'px');
}

/* =========================================================
   HUMITOS: hilos de humo que salen de distintas partes de la página
   (fotos del inicio, cascadas, sahumerios, regalos, rituales, luna y pie)
   ========================================================= */
const Humo = (() => {
  const capa = document.createElement('div');
  capa.className = 'capa-humo';
  capa.setAttribute('aria-hidden', 'true');
  document.body.appendChild(capa);

  const visibles = new Set();
  const io = new IntersectionObserver(ents => ents.forEach(en => {
    en.isIntersecting ? visibles.add(en.target) : visibles.delete(en.target);
  }), { threshold: .25 });
  const registrados = new WeakSet();
  let activos = 0;
  const maximo = () => (innerWidth < 640 ? 9 : 18);
  const az = (a, b) => a + Math.random() * (b - a);

  // Traza un hilo de humo al azar que ondula hacia arriba
  function trazo() {
    const p = [az(-16, 16), az(-18, 18), az(-14, 14), az(-20, 20), az(-12, 12), az(-22, 22)].map(n => n.toFixed(1));
    return `M0 0 C ${p[0]} -22, ${p[1]} -38, ${p[2] / 2} -62 S ${p[3]} -100, ${p[4]} -124 S ${p[5]} -150, ${p[4] / 2} -168`;
  }

  // Suelta un humito en una posición de la página (coordenadas del documento)
  function soltar(x, y, { claro = false, fuerte = 1 } = {}) {
    if (activos >= maximo() || document.hidden) return;
    activos++;
    const h = document.createElement('div');
    h.className = 'humito';
    const alto = az(140, 230) * fuerte;
    const dur = az(5, 8.5);
    h.style.cssText = `left:${x}px;top:${y - alto}px;--h:${alto}px;--w:${alto * .26}px;--dur:${dur}s;--dx:${az(-30, 30)}px;--sube:${az(50, 120)}px;--rot:${az(-10, 10)}deg;--op:${az(.6, .95)};--grosor:${az(2, 3.2)};--blur:${az(0, 1.2)}px;--color:${claro ? 'rgba(232, 238, 226, .75)' : 'var(--salvia)'}`;
    h.innerHTML = `<svg viewBox="-30 -170 60 175" preserveAspectRatio="none"><path d="${trazo()}"/><path d="${trazo()}" style="animation-delay:.4s"/></svg>`;
    capa.appendChild(h);
    setTimeout(() => { h.remove(); activos--; }, dur * 1000 + 600);
  }

  // Humo desde la parte de arriba de un elemento
  function desde(el, fuerte = 1) {
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    const claro = !!el.closest('.seccion-bosque, .pie');
    soltar(r.left + scrollX + r.width * az(.3, .7), r.top + scrollY + r.height * az(.05, .25), { claro, fuerte });
  }

  function registrar() {
    $$('[data-humo]').forEach(el => {
      if (registrados.has(el)) return;
      registrados.add(el); io.observe(el);
      el.addEventListener('pointerenter', () => { desde(el, 1.1); setTimeout(() => desde(el, 1.1), 250); });
    });
  }

  // Cada tanto, cada fuente visible puede largar un humito
  setInterval(() => {
    visibles.forEach(el => {
      if (!el.isConnected) return visibles.delete(el);
      const intensidad = Number(el.dataset.humo) || 1;
      if (Math.random() < .16 * intensidad) desde(el);
    });
  }, 700);

  // Lo que se dibuja después (catálogo, rituales…) se registra solo
  let pendiente = false;
  new MutationObserver(() => {
    if (pendiente) return; pendiente = true;
    requestAnimationFrame(() => { pendiente = false; registrar(); });
  }).observe(document.querySelector('main'), { childList: true, subtree: true });
  registrar();

  // Bocanada de humo al sumar al pedido
  function bocanada(el) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const b = document.createElement('div');
    b.className = 'bocanada';
    b.style.left = r.left + r.width / 2 + 'px';
    b.style.top = r.top + r.height / 2 + 'px';
    b.innerHTML = Array.from({ length: 9 }, (_, i) => {
      const ang = -Math.PI / 2 + az(-1.3, 1.3), dist = az(30, 80);
      return `<i style="--x:${(Math.cos(ang) * dist).toFixed(0)}px;--y:${(Math.sin(ang) * dist - 20).toFixed(0)}px;--d:${(i * .03).toFixed(2)}s"></i>`;
    }).join('');
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 1400);
  }

  // Humo que sube sobre el logo del encabezado
  const lh = $('.logo-humo');
  if (lh) lh.innerHTML = '<svg viewBox="-15 -40 30 42"><path d="M0 0 C -6 -8, 6 -14, 0 -22 S -5 -32, 3 -40"/><path d="M2 0 C 8 -9, -4 -15, 2 -24 S 7 -33, -1 -40"/></svg>';

  return { soltar, desde, bocanada };
})();

/* =========================================================
   RUEDA DE PRODUCTOS del inicio
   Uno queda adelante y el resto sigue la ronda por detrás.
   ========================================================= */
const Rueda = (() => {
  const IDS = ['cascada-loto', 'ganesha-dorado', 'sal-luna', 'turca', 'buho', 'buda-meditando', 'cascada-buda', 'gato-negro', 'heritage', 'sal-natural', 'buda-bebe', 'difusor-auto'];
  const prods = IDS.map(porId).filter(Boolean);
  const rueda = $('#rueda'), cont = $('#ruedaItems');
  if (!rueda || !prods.length) return null;

  cont.innerHTML = prods.map((p, i) => `<button class="rueda-item" data-ri="${i}" aria-label="${esc(p.nombre)}"><img src="${foto(p.fotos[0], i < 2 ? 'm' : 's')}" alt="" ${i > 3 ? 'loading="lazy"' : ''} decoding="async"></button>`).join('');
  const items = $$('.rueda-item', cont);
  const n = prods.length, paso = 360 / n;
  let ang = 0, objetivo = 0, frente = -1, visible = true, proximoGiro = performance.now() + 3200, ultimoHumo = 0;
  let arrastre = null;

  function actualizarInfo() {
    const p = prods[frente], info = $('#ruedaInfo');
    info.classList.add('cambia');
    setTimeout(() => {
      $('#ruedaCat').textContent = catDe(p.cat).corto;
      $('#ruedaNombre').textContent = p.nombre;
      info.classList.remove('cambia');
    }, 180);
    items.forEach((el, i) => { el.classList.toggle('frente', i === frente); el.tabIndex = i === frente ? 0 : -1; });
  }

  function dibujar() {
    const W = rueda.clientWidth, H = rueda.clientHeight;
    const R = Math.min(W * (W < 640 ? .36 : .44), 330);   // radio horizontal de la ronda
    const alto = Math.min(H * .15, 70);                     // los de atrás quedan más arriba, como una ronda vista de frente
    items.forEach((el, i) => {
      const a = (i * paso - ang) * Math.PI / 180;
      const x = Math.sin(a) * R;
      const z = Math.cos(a);                    // 1 = adelante, -1 = atrás
      const k = (z + 1) / 2;
      const s = .42 + .58 * k;
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${((z - 1) * alto).toFixed(1)}px) scale(${s.toFixed(3)})`;
      el.style.zIndex = String(Math.round(k * 100));
      el.style.opacity = (.3 + .7 * k).toFixed(3);
      el.style.filter = k > .97 ? 'none' : `blur(${((1 - k) * 2.4).toFixed(2)}px) saturate(${(.55 + .45 * k).toFixed(2)})`;
    });
    const f = ((Math.round(ang / paso) % n) + n) % n;
    if (f !== frente) { frente = f; actualizarInfo(); }
  }

  function bucle(t) {
    if (visible && !document.hidden) {
      if (!arrastre && t > proximoGiro) { objetivo += paso; proximoGiro = t + 3200; }
      if (!arrastre) ang += (objetivo - ang) * .07;
      dibujar();
      // Humito que sale del producto de adelante
      if (t - ultimoHumo > 1400 && Math.abs(objetivo - ang) < 1) { ultimoHumo = t; Humo.desde(items[frente], 1.1); }
    }
    requestAnimationFrame(bucle);
  }

  const girar = d => { objetivo = Math.round(objetivo / paso) * paso + d * paso; proximoGiro = performance.now() + 6000; };
  const irA = i => {
    // camino más corto hasta el producto i
    let d = ((i * paso - objetivo) % 360 + 540) % 360 - 180;
    objetivo += d; proximoGiro = performance.now() + 6000;
  };

  // Arrastrar con el dedo o el mouse
  rueda.addEventListener('pointerdown', e => {
    if (e.target.closest('.rueda-info')) return;
    arrastre = { x: e.clientX, ang, t: performance.now(), movio: false, id: e.pointerId, ultX: e.clientX, ultT: performance.now(), vel: 0 };
  });
  addEventListener('pointermove', e => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    const dx = e.clientX - arrastre.x;
    if (Math.abs(dx) > 6 && !arrastre.movio) { arrastre.movio = true; rueda.classList.add('agarrada'); try { rueda.setPointerCapture(e.pointerId); } catch {} }
    if (!arrastre.movio) return;
    const ahora = performance.now();
    arrastre.vel = (e.clientX - arrastre.ultX) / Math.max(1, ahora - arrastre.ultT);
    arrastre.ultX = e.clientX; arrastre.ultT = ahora;
    ang = arrastre.ang - dx * (paso / (rueda.clientWidth * .3));
    objetivo = ang;
  });
  const soltar = e => {
    if (!arrastre || e.pointerId !== arrastre.id) return;
    const a = arrastre; arrastre = null;
    rueda.classList.remove('agarrada');
    if (a.movio) {
      const impulso = -a.vel * 180 * (paso / (rueda.clientWidth * .3));
      objetivo = Math.round((ang + impulso) / paso) * paso;
      proximoGiro = performance.now() + 6000;
      rueda.dataset.recienArrastrada = '1';
      setTimeout(() => delete rueda.dataset.recienArrastrada, 50);
    }
  };
  addEventListener('pointerup', soltar);
  addEventListener('pointercancel', soltar);

  rueda.addEventListener('click', e => {
    if (rueda.dataset.recienArrastrada) return;
    const it = e.target.closest('.rueda-item');
    if (!it) return;
    const i = Number(it.dataset.ri);
    if (i === frente) abrirFicha(prods[i].id); else irA(i);
  });
  rueda.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); girar(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); girar(-1); }
  });
  rueda.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') proximoGiro = Infinity; });
  rueda.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') proximoGiro = performance.now() + 2000; });
  $('#ruedaPrev').addEventListener('click', () => girar(-1));
  $('#ruedaNext').addEventListener('click', () => girar(1));
  $('#ruedaVer').addEventListener('click', () => abrirFicha(prods[frente].id));

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(rueda);
  dibujar();
  requestAnimationFrame(bucle);
  return { girar, irA };
})();

/* =========================================================
   Inicio
   ========================================================= */
renderCategorias();
renderDestacados();
renderGrilla();
renderRegalos();
renderRituales();
renderLuna();
renderGaleria();
renderFaq();
renderPagos();
renderPedido();
iniciarCarruseles();
iniciarMovimiento();
medirHeader();
addEventListener('resize', medirHeader);
$('#anio').textContent = new Date().getFullYear();

// Volver arriba: aparece después de bajar un poco
(() => {
  const b = $('#arriba');
  b.hidden = false;
  addEventListener('scroll', () => b.classList.toggle('visible', scrollY > 700), { passive: true });
  b.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
})();

// Abrir una ficha desde un enlace compartido: index.html#p-ganesha-blanco
if (location.hash.startsWith('#p-')) {
  const id = location.hash.slice(3);
  history.replaceState(null, '', location.pathname);   // así "atrás" vuelve a la página, no al link
  setTimeout(() => abrirFicha(id), 900);
}

addEventListener('load', () => setTimeout(() => $('#loader').classList.add('listo'), reducido ? 0 : 900));
setTimeout(() => $('#loader').classList.add('listo'), 3500); // por si alguna imagen tarda
