/* DATOS DEL CATÁLOGO: lo único que hay que editar para cambiar precios, tallas y medidas.
   null = todavía no lo sabemos. La página nunca inventa: pone «Precio por WhatsApp» o esconde la sección. */
window.CATALOGO = {
  whatsapp: '51915081257',

  // Precio por mayor: desde cuántas unidades y a cuánto cada una. Ejemplo: { desde: 12, precio: 0 }
  mayor: [],

  // Medidas en cm de la camisa extendida. Ejemplo: { talla: '16', cuello: 0, pecho: 0, largo: 0, manga: 0 }
  medidas: [],

  modelos: [
    { id: 'blanca', nombre: 'Blanca clásica', detalle: 'Textura diagonal fina', tipo: 'lisa', precio: null, tallas: null },
    { id: 'celeste-rayas-finas', nombre: 'Celeste, rayas finas', detalle: 'Raya delgada y pareja', tipo: 'rayas', precio: null, tallas: null, puesta: 'modelo-celeste' },
    { id: 'azul-marino', nombre: 'Azul marino', detalle: 'Lisa, botones oscuros', tipo: 'lisa', precio: null, tallas: null },
    { id: 'cuello-blanco', nombre: 'Cuello y puños blancos', detalle: 'Celeste con rayita fina', tipo: 'rayas', precio: null, tallas: null },
    { id: 'azul-rayas-blancas', nombre: 'Azul, rayas blancas', detalle: 'Botones azules', tipo: 'rayas', precio: null, tallas: null },
    { id: 'guinda', nombre: 'Guinda', detalle: 'Lisa, botones al tono', tipo: 'lisa', precio: null, tallas: null },
    { id: 'celeste-rayas-marcadas', nombre: 'Celeste, rayas azules', detalle: 'Raya oscura bien marcada', tipo: 'rayas', precio: null, tallas: null },
    { id: 'marron-rayas', nombre: 'Marrón a rayas', detalle: 'Raya clara, botones marrones', tipo: 'rayas', precio: null, tallas: null }
  ],

  // Otros colores que se ven en las fotos de la tienda (24-12-2026)
  otros: [
    ['Lila', '#b9afe0'], ['Rosado', '#eda3b8'], ['Turquesa', '#2ba9b8'], ['Coral', '#ee7f6c'],
    ['Verde menta', '#a5dcbc'], ['Verde limón', '#bfd48f'], ['Beige', '#e2cdbb'], ['Crema', '#f0eadf'],
    ['Melón a rayas', '#f3c39f'], ['Gris', '#a9adb5'], ['Negra a rayas', '#2a2730'], ['Morada a rayas', '#a98bbd']
  ]
};
