// Escribe el catálogo dentro de index.html y excelente.html, para que lo lean Google y las IA que no ejecutan JavaScript.
// Correrlo cada vez que cambie camisas/datos.js:  node pintar-catalogo.js
const fs = require('fs'), W = 'https://www.fairvatex.com'; global.window = {}; eval(fs.readFileSync(__dirname + '/camisas/datos.js', 'utf8'));
const C = window.CATALOGO, soles = n => 'S/ ' + n.toFixed(2).replace(/\.00$/, '');
for (const [pag, marca, L] of [['index.html', 'Duvalier', C.modelos], ['excelente.html', 'Excelente', C.excelente]]) {
  const f = __dirname + '/' + pag; let s = fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  // igual que pinta() en camisas/app.js
  const rej = L.map((m, i) => `<button type="button" data-m="${m.id}"><img src="/camisas/img/${m.id}.webp" alt="Camisa ${marca} ${m.nombre.toLowerCase()}" width="640" height="800"${i > 3 ? ' loading="lazy"' : ''}><h2>${m.nombre}</h2><p>Modelo ${m.id} · <b>${soles(m.precio)}</b></p></button>`).join('\n');
  const tot = marca === 'Excelente' ? `${L.length} colores, todos a ${soles(C.precios.lisa)}. Tallas S a XL, manga larga. Toca uno y pídelo por WhatsApp.` : `${L.length} modelos de camisas de vestir. Un solo color: ${soles(C.precios.lisa)}. Oxford, a rayas y con diseño: ${soles(C.precios.rayas)}. Toca una y pídela por WhatsApp.`;
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: `Camisas ${marca} para hombre`, numberOfItems: L.length, itemListElement: L.map((m, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', name: `Camisa ${marca} ${m.nombre.toLowerCase()}`, sku: m.id, image: `${W}/camisas/img/${m.id}.webp`, brand: { '@type': 'Brand', name: marca }, offers: { '@type': 'Offer', price: m.precio, priceCurrency: 'PEN', url: `${W}/${pag === 'index.html' ? '' : pag}` } } })) };
  const pon = (re, t) => { if (!re.test(s)) throw Error(pag + ' ' + re); s = s.replace(re, () => t); };
  pon(/<div class="rej" id="rejilla">[\s\S]*?<\/div>/, `<div class="rej" id="rejilla">${rej}</div>`);
  pon(/<p id="total">[\s\S]*?<\/p>/, `<p id="total">${tot.replace(/S\/ /g, 'S/&nbsp;')}</p>`);
  s = s.replace(/<script type="application\/ld\+json" id="lista">[\s\S]*?<\/script>\n/, ''); pon(/<\/head>/, `<script type="application/ld+json" id="lista">${JSON.stringify(ld)}</script>\n</head>`);
  fs.writeFileSync(f, s); console.log(pag, L.length, 'camisas', s.length, 'bytes');
}
