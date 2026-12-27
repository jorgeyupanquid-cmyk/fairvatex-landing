/* PROBADOR: cuentas de imagen. Todo ocurre en el teléfono del cliente.
   Se parte de UNA imagen: el cliente con la camisa fucsia (N.º 88). El fucsia se separa de casi cualquier pared;
   de esa camisa se guarda la luz y la sombra, y encima se pone el color de cada camisa lisa. */
window.TELA = (() => {
  const W = 720, H = 900, N = W * H, FUCSIA = [203, 67, 115]; // color de la 88 en el catálogo
  const lienzo = document.createElement('canvas'); lienzo.width = W; lienzo.height = H;
  const X = lienzo.getContext('2d', { willReadFrequently: true });
  const lee = src => new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => { const k = Math.max(W / i.naturalWidth, H / i.naturalHeight), w = i.naturalWidth * k, h = i.naturalHeight * k; X.drawImage(i, (W - w) / 2, (H - h) / 2, w, h); ok(X.getImageData(0, 0, W, H)); };
    i.onerror = () => no(new Error('imagen')); i.src = src;
  });
  const url = im => { X.putImageData(im, 0, 0); return lienzo.toDataURL('image/jpeg', .88); };
  const luz = (d, i) => .3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2];
  const crece = (m, n) => { for (; n--;) { const b = m.slice(); for (let i = W; i < N - W; i++) if (!m[i] && (m[i - 1] || m[i + 1] || m[i - W] || m[i + W])) b[i] = 1; m = b; } return m; };
  const suaviza = (a, r) => { // promedio en caja, en dos pasadas
    const pasa = (e, s, largo, otro, paso, salto) => { for (let y = 0; y < otro; y++) { let t = 0, n = 0; const o = y * salto; for (let x = 0; x < r && x < largo; x++) { t += e[o + x * paso]; n++; } for (let x = 0; x < largo; x++) { if (x + r < largo) { t += e[o + (x + r) * paso]; n++; } if (x - r - 1 >= 0) { t -= e[o + (x - r - 1) * paso]; n--; } s[o + x * paso] = t / n; } } };
    const b = new Float32Array(N), c = new Float32Array(N); pasa(a, b, W, H, 1, W); pasa(b, c, H, W, W, 1); return c;
  };

  // Dónde está la camisa fucsia: la mancha más grande de ese color, sin huecos.
  const busca = d => {
    const m = new Uint8Array(N), lab = new Int32Array(N), pila = [];
    for (let i = 0, j = 0; i < N; i++, j += 4) { const r = d[j], g = d[j + 1], b = d[j + 2]; m[i] = r - g > 26 && b - g > 5 && b > r * .27 && g < r * .6 ? 1 : 0; }
    let c = 0, mayor = 0, cual = 0;
    const vecinos = (p, f) => { const x = p % W; if (x) f(p - 1); if (x < W - 1) f(p + 1); if (p >= W) f(p - W); if (p < N - W) f(p + W); };
    for (let s = 0; s < N; s++) if (m[s] && !lab[s]) {
      let n = 0; c++; lab[s] = c; pila.push(s);
      while (pila.length) { n++; vecinos(pila.pop(), q => { if (m[q] && !lab[q]) { lab[q] = c; pila.push(q); } }); }
      if (n > mayor) { mayor = n; cual = c; }
    }
    if (mayor < N * .06) throw new Error('sin-camisa');
    const k = new Uint8Array(N), v = new Uint8Array(N); for (let i = 0; i < N; i++) k[i] = lab[i] === cual ? 1 : 0;
    for (let s = 0; s < N; s++) if (!k[s] && !v[s]) {
      const z = [s]; let borde = false; v[s] = 1; pila.push(s);
      while (pila.length) { const p = pila.pop(), x = p % W; if (!x || x === W - 1 || p < W || p >= N - W) borde = true; vecinos(p, q => { if (!k[q] && !v[q]) { v[q] = 1; pila.push(q); if (z.length < 4000) z.push(q); } }); }
      if (borde || z.length > 3500) continue;
      let r = 0, g = 0; for (const p of z) { r += d[4 * p]; g += d[4 * p + 1]; }
      if (z.length < 500 || g < r * .5) for (const p of z) k[p] = 1; // costuras, botones y sombras de la misma camisa
    }
    // Sombras muy cerradas de la misma tela (axilas, pliegues): rojo oscuro pegado a la camisa. La piel y la madera no son tan rojas.
    let frente = []; for (let i = 0; i < N; i++) if (k[i]) frente.push(i);
    for (let n = 0; n < 40 && frente.length; n++) { const sig = []; for (const p of frente) vecinos(p, q => { const r = d[4 * q], g = d[4 * q + 1]; if (!k[q] && r - g > 24 && g < r * .42) { k[q] = 1; sig.push(q); } }); frente = sig; }
    // Brillos claros de la tela (el filo de un puño): rosado que tira a fucsia. La piel tira a naranja.
    frente = []; for (let i = 0; i < N; i++) if (k[i]) frente.push(i);
    for (let n = 0; n < 14 && frente.length; n++) { const sig = []; for (const p of frente) vecinos(p, q => { const r = d[4 * q], g = d[4 * q + 1], b = d[4 * q + 2]; if (!k[q] && r - g > 34 && b - g > (r - g) * .3 && b < r - 8) { k[q] = 1; sig.push(q); } }); frente = sig; }
    return k;
  };

  // Devuelve a la imagen generada todo lo que no debía cambiar: cara, manos y fondo salen de la foto original.
  const conserva = (foto, gen, camisa) => {
    const a = foto.data, b = gen.data, gris = d => { const g = new Float32Array(N); for (let i = 0; i < N; i++) g[i] = luz(d, 4 * i); return g; }, ga = gris(a), gb = gris(b);
    let mejor = 1e9, mx = 0, my = 0;
    for (let dy = -4; dy < 5; dy++) for (let dx = -4; dx < 5; dx++) { let t = 0; for (let y = 8; y < H - 8; y += 5) for (let x = 8; x < W - 8; x += 5) t += Math.min(40, Math.abs(ga[y * W + x] - gb[(y + dy) * W + x + dx])); if (t < mejor) { mejor = t; mx = dx; my = dy; } }
    const o = new ImageData(new Uint8ClampedArray(b), W, H), corre = (x, y) => Math.max(0, Math.min(H - 1, y - my)) * W + Math.max(0, Math.min(W - 1, x - mx));
    const dif = new Float32Array(N); for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const j = 4 * i, q = 4 * corre(x, y); dif[i] = Math.max(Math.abs(b[j] - a[q]), Math.abs(b[j + 1] - a[q + 1]), Math.abs(b[j + 2] - a[q + 2])); }
    const s = suaviza(dif, 4), fija = suaviza(Float32Array.from(crece(camisa, 7)), 3), al = new Float32Array(N);
    for (let i = 0; i < N; i++) al[i] = Math.max(0, Math.min(1, (30 - s[i]) / 14)) * (1 - Math.min(1, fija[i] * 1.6));
    const f = suaviza(al, 2);
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const k = f[i] * (1 - Math.min(1, fija[i] * 1.6)); if (!k) continue; const j = 4 * i, q = 4 * corre(x, y); for (let c = 0; c < 3; c++) o.data[j + c] = b[j + c] * (1 - k) + a[q + c] * k; }
    return o;
  };

  // Prepara la base: camisa separada, luz de la tela y luz del lugar.
  const prepara = (foto, gen) => {
    const nucleo = busca(gen.data), base = conserva(foto, gen, nucleo), d = base.data;
    const inv = m => m.map(x => x ? 0 : 1), dentro = inv(crece(inv(nucleo), 2)), fuera = inv(crece(nucleo, 4)), cerca = crece(nucleo, 3), centro = inv(crece(inv(nucleo), 1));
    // Color de la tela y del fondo a cada lado del borde: con los dos se sabe cuánta camisa hay en cada punto y no queda filo rojizo.
    const color = m => { const p = suaviza(Float32Array.from(m), 7), c = [0, 1, 2].map(q => { const e = new Float32Array(N); for (let i = 0; i < N; i++) if (m[i]) e[i] = d[4 * i + q]; return suaviza(e, 7); }); return (i, q) => p[i] > .004 ? c[q][i] / p[i] : -1; };
    const F = color(dentro), B = color(fuera), lu = [], can = [[], [], []];
    for (let i = 0; i < N; i += 5) if (dentro[i]) { lu.push(luz(d, 4 * i)); for (let c = 0; c < 3; c++) can[c].push(d[4 * i + c]); }
    const med = a => a.sort((x, y) => x - y)[a.length * .55 | 0], ref = med(lu), v = can.map(med);
    const sombra = new Uint8Array(N), alfa = new Uint8Array(N), fondo = new ImageData(new Uint8ClampedArray(d), W, H), z = fondo.data;
    for (let i = 0; i < N; i++) {
      if (!cerca[i]) continue; let a = 1, s = luz(d, 4 * i) / ref;
      if (!centro[i]) {
        const f = [0, 1, 2].map(q => F(i, q)), b = [0, 1, 2].map(q => B(i, q));
        if (f[0] < 0 || b[0] < 0) a = nucleo[i] ? 1 : 0;
        else { let x = 0, y = 0; for (let q = 0; q < 3; q++) { x += (d[4 * i + q] - b[q]) * (f[q] - b[q]); y += (f[q] - b[q]) ** 2; } a = y ? Math.max(0, Math.min(1, x / y)) : 1; if (nucleo[i]) a = Math.max(a, .6); if (a < .08) a = 0; if (a) { s = Math.min(s, luz(f, 0) / ref); for (let q = 0; q < 3; q++) z[4 * i + q] = b[q]; } }
      }
      sombra[i] = Math.min(255, s * 120); alfa[i] = a * 255;
    }
    return { base, fondo, nucleo, sombra, alfa, luz: Math.max(.78, Math.min(1, luz(v, 0) / luz(FUCSIA, 0))) };
  };

  // Pone un color liso, adaptado a la luz de la foto.
  const tinte = (p, color) => {
    const claro = Math.min(...color) / 255, k = p.luz + (1 - p.luz) * .65 * claro, tibio = p.luz < .93 ? [1, .972, .94] : [1, 1, 1], c = color.map((z, i) => z * k * tibio[i]);
    const o = new ImageData(new Uint8ClampedArray(p.fondo.data), W, H), d = o.data, osc = 1 - luz(c, 0) / 255, t = [];
    for (let v = 0; v < 256; v++) { const s = v / 120, g = Math.pow(s, .45 + .8 * osc), e = osc * Math.max(0, s - .93) * 70; t.push(c.map(z => z * g + e)); }
    for (let i = 0, j = 0; i < N; i++, j += 4) { const a = p.alfa[i] / 255; if (a) { const q = t[p.sombra[i]]; d[j] = d[j] * (1 - a) + q[0] * a; d[j + 1] = d[j + 1] * (1 - a) + q[1] * a; d[j + 2] = d[j + 2] * (1 - a) + q[2] * a; } }
    return url(o);
  };
  return { W, H, lee, url, prepara, conserva, tinte };
})();
