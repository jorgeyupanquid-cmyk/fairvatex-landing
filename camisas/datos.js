/* DATOS DEL CATÁLOGO: lo único que hay que editar para cambiar camisas, precios, tallas y medidas.
   Lo que no está escrito aquí, la página no lo inventa: sin precio dice «Precio por WhatsApp».
   Para poner precio a un modelo: agregar { precio: 0 } al final de su línea. */
window.CATALOGO = {
  whatsapp: '51915081257',

  // Tallas que se pueden elegir, en letras y en número (cuello). Un modelo con otras tallas lleva las suyas: { tallas: { letras: ['M'], numeros: ['16'] } }
  tallas: { letras: ['S', 'M', 'L', 'XL'], numeros: ['14', '14½', '15', '15½', '16', '16½', '17'] },

  // Precio por mayor: desde cuántas unidades y a cuánto cada una. Ejemplo: { desde: 12, precio: 0 }
  mayor: [],

  // Medidas en cm de la camisa extendida. Ejemplo: { talla: '16', cuello: 0, pecho: 0, largo: 0, manga: 0 }
  medidas: [],

  // [número de modelo, nombre, color, tipo, extras]. El número es también el nombre de su foto: img/57.webp
  modelos: [
    ['57', 'Blanca clásica', 'blanco', 'lisa'],
    ['48', 'Celeste a rayas finas', 'celeste', 'rayas'],
    ['34', 'Azul marino', 'azul', 'lisa'],
    ['29', 'Celeste, cuello blanco', 'celeste', 'cuello'],
    ['35', 'Guinda', 'rojo', 'lisa'],
    ['49', 'Azul a rayas blancas', 'azul', 'rayas'],
    ['03', 'Gris jaspeada', 'gris', 'lisa'],
    ['22', 'Rosada a rayas, cuello blanco', 'rosado', 'cuello'],
    ['37', 'Celeste a rayas azules', 'celeste', 'rayas'],
    ['53', 'Negra a rayitas', 'oscuro', 'rayas'],
    ['15', 'Lila', 'lila', 'lisa'],
    ['06', 'Turquesa, tela diagonal', 'verde', 'lisa'],
    ['54', 'Marrón a rayas', 'marron', 'rayas'],
    ['01', 'Celeste claro, manga corta', 'celeste', 'lisa'],
    ['51', 'Azul noche, cuello blanco', 'oscuro', 'cuello'],
    ['44', 'Blanca a rayas grises', 'gris', 'rayas'],
    ['11', 'Coral', 'rojo', 'lisa'],
    ['08', 'Verde menta', 'verde', 'lisa'],
    ['50', 'A rayas de colores', 'rojo', 'rayas'],
    ['41', 'Blanca lisa', 'blanco', 'lisa'],
    ['47', 'Celeste a rayas oscuras', 'celeste', 'rayas'],
    ['16', 'Azul noche', 'azul', 'lisa'],
    ['25', 'Rosada, cuello blanco', 'rosado', 'cuello'],
    ['56', 'Vino a rayas', 'rojo', 'rayas'],
    ['38', 'Celeste cielo', 'celeste', 'lisa'],
    ['26', 'Morada a rayas', 'lila', 'rayas'],
    ['27', 'Beige', 'marron', 'lisa'],
    ['45', 'Verde a rayas blancas', 'verde', 'rayas'],
    ['13', 'Rosada', 'rosado', 'lisa'],
    ['24', 'Lavanda, cuello blanco', 'lila', 'cuello'],
    ['55', 'Gris oscura a rayas', 'oscuro', 'rayas'],
    ['19', 'Celeste pálido', 'celeste', 'lisa'],
    ['33', 'Melón a rayas finas', 'rojo', 'rayas'],
    ['30', 'Turquesa', 'verde', 'lisa'],
    ['02', 'Gris perla, cuello con botones', 'gris', 'lisa'],
    ['23', 'Turquesa a rayas, cuello blanco', 'verde', 'cuello'],
    ['10', 'Azul lavanda, tela diagonal', 'lila', 'lisa'],
    ['17', 'Marrón oscuro a rayitas', 'oscuro', 'rayas'],
    ['04', 'Rosado fuerte', 'rosado', 'lisa'],
    ['40', 'Turquesa claro a rayas finas', 'verde', 'rayas'],
    ['31', 'Marfil', 'blanco', 'lisa'],
    ['42', 'Verde limón', 'verde', 'lisa'],
    ['52', 'Morado oscuro a rayas', 'oscuro', 'rayas'],
    ['05', 'Celeste turquesa, tela diagonal', 'celeste', 'lisa'],
    ['18', 'Rosado pálido', 'rosado', 'lisa'],
    ['32', 'Lavanda a rayas finas', 'lila', 'rayas'],
    ['14', 'Palo de rosa', 'marron', 'lisa'],
    ['36', 'Verde agua, cuello redondo', 'verde', 'lisa'],
    ['09', 'Lila pálido, tela diagonal', 'lila', 'lisa'],
    ['21', 'Blanco hueso', 'blanco', 'lisa'],
    ['07', 'Rosado lila, tela diagonal', 'rosado', 'lisa'],
    ['46', 'Crema', 'blanco', 'lisa'],
    ['39', 'Rosado bebé', 'rosado', 'lisa'],
    ['28', 'Blanca, tela fina', 'blanco', 'lisa']
  ].map(([id, nombre, color, tipo, mas]) => ({ id, nombre, color, tipo, ...mas }))
};
