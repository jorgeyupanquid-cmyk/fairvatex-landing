/* DATOS DEL CATÁLOGO: lo único que hay que editar para cambiar camisas, precios, tallas y medidas.
   Lo que no está escrito aquí, la página no lo inventa: sin precio dice «Precio por WhatsApp».
   El precio sale del tipo de camisa (ver «precios»). Un modelo con otro precio lleva el suyo: { precio: 0 } al final de su línea. */
window.CATALOGO = {
  whatsapp: '51938635131',

  // Probador «Pruébatela». Vacío: no aparece. Encendido: la dirección del buzón (ver camisas/probador.js)
  probador: 'https://fairvatex-probador.fairvatex.workers.dev',

  // Registro de tallas: qué talla pide cada cliente, sus medidas si acepta y cómo le quedó. Vacío: no se guarda nada.
  registro: 'https://fairvatex-tallas.fairvatex.workers.dev',

  // Tallas: cada letra con sus números de cuello. Un modelo con otras tallas lleva las suyas: { tallas: [['M', ['15']]] }
  tallas: [['XXS', ['12', '12½']], ['XS', ['13', '13½']], ['S', ['14', '14½']], ['M', ['15', '15½']], ['L', ['16', '16½']], ['XL', ['17']]],

  // Si cambian, cambiar también el título, la descripción y el texto de index.html (es lo que lee Google).
  // Precio por unidad en soles, según el tipo: un solo color, y oxford, rayas o diseños (dicho por el dueño el 26-12-2026)
  precios: { lisa: 30, rayas: 40, cuadros: 40, cuello: 40, oxford: 40 },

  // Precio por mayor: desde cuántas unidades y a cuánto cada una. Ejemplo: { desde: 12, precio: 0 }
  mayor: [],

  // Medidas en cm de la camisa extendida. Ejemplo: { talla: '16', cuello: 0, pecho: 0, largo: 0, manga: 0 }
  medidas: [],

  // [número de modelo, nombre, color, tipo, extras]. El número es también el nombre de su foto: img/57.webp
  modelos: [
    ['57', 'Blanca clásica', 'blanco', 'lisa'],
    ['48', 'Celeste a rayas finas', 'celeste', 'rayas'],
    ['63', 'Azul noche a cuadros grandes, manga corta', 'azul', 'cuadros', { manga: 'corta' }],
    ['34', 'Azul marino', 'azul', 'lisa'],
    ['83', 'Azul a rayas blancas anchas', 'azul', 'rayas'],
    ['29', 'Celeste, cuello blanco', 'celeste', 'cuello'],
    ['69', 'Turquesa claro, cuello blanco', 'verde', 'cuello'],
    ['35', 'Guinda', 'rojo', 'lisa'],
    ['94', 'Negra', 'oscuro', 'lisa'],
    ['49', 'Azul a rayas blancas', 'azul', 'rayas'],
    ['90', 'Roja', 'rojo', 'lisa'],
    ['76', 'Azul acero oxford', 'azul', 'lisa', { tela: 'oxford' }],
    ['03', 'Gris oxford', 'gris', 'lisa', { tela: 'oxford' }],
    ['22', 'Rosada a rayas, cuello blanco', 'rosado', 'cuello'],
    ['85', 'Blanca y rosada a cuadros azules', 'rosado', 'cuadros'],
    ['60', 'Blanca a cuadros guinda y azul, manga corta', 'blanco', 'cuadros', { manga: 'corta' }],
    ['37', 'Celeste a rayas azules', 'celeste', 'rayas'],
    ['17', 'Negra a rayitas', 'oscuro', 'rayas'],
    ['84', 'Turquesa a rayas blancas, manga corta', 'verde', 'rayas', { manga: 'corta' }],
    ['78', 'Blanca a rayas gris oscuro', 'blanco', 'rayas'],
    ['15', 'Lila', 'lila', 'lisa'],
    ['06', 'Turquesa, tela diagonal', 'verde', 'lisa'],
    ['91', 'Azulino', 'azul', 'lisa'],
    ['64', 'Lavanda y verde a cuadros grandes, manga corta', 'lila', 'cuadros', { manga: 'corta' }],
    ['54', 'Marrón a rayas', 'marron', 'rayas'],
    ['81', 'Morada a rayitas blancas', 'lila', 'rayas'],
    ['01', 'Celeste claro, manga corta', 'celeste', 'lisa', { manga: 'corta' }],
    ['73', 'Blanca oxford, cuello con botones, manga corta', 'blanco', 'lisa', { manga: 'corta', tela: 'oxford' }],
    ['51', 'Azul noche, cuello blanco', 'oscuro', 'cuello'],
    ['87', 'Blanca a rayas verde limón', 'verde', 'rayas'],
    ['44', 'Blanca a rayas grises', 'gris', 'rayas'],
    ['77', 'Azul a rayas celestes, manga corta', 'azul', 'rayas', { manga: 'corta' }],
    ['11', 'Coral', 'rojo', 'lisa'],
    ['88', 'Fucsia', 'rosado', 'lisa'],
    ['08', 'Verde menta', 'verde', 'lisa'],
    ['68', 'Melocotón oxford, cuello con botones, manga corta', 'rojo', 'lisa', { manga: 'corta', tela: 'oxford' }],
    ['50', 'A rayas de colores', 'rojo', 'rayas'],
    ['96', 'Amarilla', 'amarillo', 'lisa'],
    ['41', 'Blanca lisa', 'blanco', 'lisa'],
    ['58', 'Gris oscuro a cuadros, manga corta', 'gris', 'cuadros', { manga: 'corta' }],
    ['47', 'Celeste a rayas oscuras', 'celeste', 'rayas'],
    ['86', 'Rosada a rayas blancas', 'rosado', 'rayas'],
    ['16', 'Azul noche', 'azul', 'lisa'],
    ['70', 'Celeste oxford', 'celeste', 'lisa', { tela: 'oxford' }],
    ['25', 'Rosada, cuello blanco', 'rosado', 'cuello'],
    ['89', 'Verde esmeralda', 'verde', 'lisa'],
    ['56', 'Vino a rayas', 'rojo', 'rayas'],
    ['79', 'Blanca a rayas de colores, manga corta', 'blanco', 'rayas', { manga: 'corta' }],
    ['38', 'Celeste cielo', 'celeste', 'lisa'],
    ['26', 'Morada a rayas', 'lila', 'rayas'],
    ['82', 'Blanca a rayas verde olivo, manga corta', 'blanco', 'rayas', { manga: 'corta' }],
    ['62', 'Beige y azul a cuadros, manga corta', 'azul', 'cuadros', { manga: 'corta' }],
    ['27', 'Beige', 'marron', 'lisa'],
    ['45', 'Verde a rayas blancas', 'verde', 'rayas'],
    ['66', 'Lila oxford, cuello con botones, manga corta', 'lila', 'lisa', { manga: 'corta', tela: 'oxford' }],
    ['13', 'Rosada', 'rosado', 'lisa'],
    ['24', 'Lavanda, cuello blanco', 'lila', 'cuello'],
    ['59', 'Gris a rayitas finas', 'gris', 'rayas'],
    ['93', 'Magenta', 'lila', 'lisa'],
    ['55', 'Gris oscura a rayas', 'oscuro', 'rayas'],
    ['19', 'Celeste pálido', 'celeste', 'lisa'],
    ['95', 'Crema vainilla', 'amarillo', 'lisa'],
    ['61', 'Celeste a cuadros, manga corta', 'celeste', 'cuadros', { manga: 'corta' }],
    ['33', 'Melón a rayas finas', 'rojo', 'rayas'],
    ['30', 'Turquesa', 'verde', 'lisa'],
    ['71', 'Rosado claro, botones ocultos', 'rosado', 'lisa'],
    ['02', 'Gris perla, cuello con botones, manga corta', 'gris', 'lisa', { manga: 'corta' }],
    ['23', 'Turquesa a rayas, cuello blanco', 'verde', 'cuello'],
    ['75', 'Gris verdoso oxford, cuello con botones, manga corta', 'gris', 'lisa', { manga: 'corta', tela: 'oxford' }],
    ['10', 'Azul lavanda, tela diagonal', 'lila', 'lisa'],
    ['80', 'Blanca a rayitas negras y grises', 'gris', 'rayas'],
    ['04', 'Rosado fuerte', 'rosado', 'lisa'],
    ['40', 'Turquesa claro a rayas finas', 'verde', 'rayas'],
    ['92', 'Rosado suave', 'rosado', 'lisa'],
    ['72', 'Celeste oxford, cuello con botones, manga corta', 'celeste', 'lisa', { manga: 'corta', tela: 'oxford' }],
    ['31', 'Marfil', 'blanco', 'lisa'],
    ['42', 'Verde limón', 'verde', 'lisa'],
    ['65', 'Turquesa claro', 'verde', 'lisa'],
    ['52', 'Morado oscuro a rayas', 'oscuro', 'rayas'],
    ['05', 'Celeste turquesa, tela diagonal', 'celeste', 'lisa'],
    ['74', 'Rosado muy pálido oxford, cuello con botones', 'rosado', 'lisa', { tela: 'oxford' }],
    ['18', 'Rosado pálido', 'rosado', 'lisa'],
    ['32', 'Lavanda a rayas finas', 'lila', 'rayas'],
    ['67', 'Gris claro oxford', 'gris', 'lisa', { tela: 'oxford' }],
    ['14', 'Palo de rosa', 'marron', 'lisa'],
    ['36', 'Verde agua, cuello redondo, manga corta', 'verde', 'lisa', { manga: 'corta' }],
    ['09', 'Lila pálido, tela diagonal', 'lila', 'lisa'],
    ['21', 'Blanco hueso', 'blanco', 'lisa'],
    ['07', 'Rosado lila, tela diagonal', 'rosado', 'lisa'],
    ['46', 'Crema', 'blanco', 'lisa'],
    ['39', 'Rosado bebé', 'rosado', 'lisa'],
    ['28', 'Blanca, tela fina, manga corta', 'blanco', 'lisa', { manga: 'corta' }]
  ].map(([id, nombre, color, tipo, mas]) => ({ id, nombre, color, tipo, ...mas }))
};
for (const m of window.CATALOGO.modelos) m.precio ??= window.CATALOGO.precios[m.tela || m.tipo];
