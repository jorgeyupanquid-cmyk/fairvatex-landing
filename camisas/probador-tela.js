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
  // Con la foto original al lado, lo que sigue igual que antes no es camisa nueva: pared rosada, pantalón rojo, cuello.
  const busca = (d, foto) => {
    const igual = new Uint8Array(N);
    if (foto) { const e = new Float32Array(N); for (let i = 0, j = 0; i < N; i++, j += 4) e[i] = Math.max(Math.abs(d[j] - foto[j]), Math.abs(d[j + 1] - foto[j + 1]), Math.abs(d[j + 2] - foto[j + 2])); const s = suaviza(e, 2); for (let i = 0; i < N; i++) igual[i] = s[i] < Math.max(8, Math.min(20, d[4 * i] * .16)) ? 1 : 0; }
    const m = new Uint8Array(N), lab = new Int32Array(N), pila = [], fucsia = i => { const r = d[4 * i], g = d[4 * i + 1], b = d[4 * i + 2]; return r - g > 26 && b - g > 5 && b > r * .27 && g < r * .6; };
    // Cuánto tira a fucsia esta tela con la luz de la foto. Con un foco cálido tira menos, y los límites bajan con ella (u).
    const q50 = []; for (let i = 0; i < N; i += 7) if (!igual[i] && d[4 * i] > 90 && fucsia(i)) q50.push((d[4 * i + 2] - d[4 * i + 1]) / (d[4 * i] - d[4 * i + 1]));
    const h = q50.sort((a, b) => a - b)[q50.length >> 1] || .36, u = Math.max(.3, Math.min(1, h / .3));
    for (let i = 0; i < N; i++) { const r = d[4 * i], g = d[4 * i + 1]; m[i] = fucsia(i) && !(igual[i] && (d[4 * i + 2] - g < (r - g) * .24 * u || g > r * .48)) ? 1 : 0; }
    // Pared rosada: sus tonos se parecen a los brillos de la tela, así que no se buscan brillos y solo vale el fucsia pleno.
    const rosa = (e, j) => e[j] - e[j + 1] > 34 && e[j + 2] - e[j + 1] > (e[j] - e[j + 1]) * .18 && e[j + 2] < e[j] - 8 && e[j + 1] > e[j] * .5;
    let pared = 0; if (foto) { let n = 0, z = 0; for (let i = 0; i < N; i += 5) if (!m[i]) { n++; if (rosa(foto, 4 * i)) z++; } pared = z > n * .12; }
    if (pared) for (let i = 0; i < N; i++) if (d[4 * i + 1] > d[4 * i] * .5) m[i] = 0;
    // Un rojo de al lado (un pantalón) tira a fucsia menos que la tela. Si ya estaba en la foto, cerca de él se es más estricto. La piel en sombra no cuenta: tira a naranja.
    const tono = (i, q) => d[4 * i + 2] - d[4 * i + 1] < (d[4 * i] - d[4 * i + 1]) * h * q; let ajeno = 0;
    if (foto) { const z = new Float32Array(N); let n = 0; for (let i = 0; i < N; i++) { const r = d[4 * i], g = d[4 * i + 1]; if (igual[i] && r > 70 && r - g > 50 && g < r * .45 && d[4 * i + 2] - g > (r - g) * .08 && tono(i, .8)) { z[i] = 1; n++; } } if (n > N * .006) ajeno = suaviza(z, 26); }
    const rojo = i => ajeno && ajeno[i] > .01 && d[4 * i] > 60 ? tono(i, .8) : d[4 * i] > 130 && tono(i, .66);
    for (let i = 0; i < N; i++) if (m[i] && rojo(i)) m[i] = 0;
    let c = 0, mayor = 0, cual = 0;
    const vecinos = (p, f) => { const x = p % W; if (x) f(p - 1); if (x < W - 1) f(p + 1); if (p >= W) f(p - W); if (p < N - W) f(p + W); };
    for (let s = 0; s < N; s++) if (m[s] && !lab[s]) {
      let n = 0; c++; lab[s] = c; pila.push(s);
      while (pila.length) { n++; vecinos(pila.pop(), q => { if (m[q] && !lab[q]) { lab[q] = c; pila.push(q); } }); }
      if (n > mayor) { mayor = n; cual = c; }
    }
    if (mayor < N * .06) throw new Error('sin-camisa');
    const k = new Uint8Array(N); for (let i = 0; i < N; i++) k[i] = lab[i] === cual ? 1 : 0;
    const tapa = () => { const v = new Uint8Array(N); for (let s = 0; s < N; s++) if (!k[s] && !v[s]) {
      const z = [s]; let borde = false; v[s] = 1; pila.push(s);
      while (pila.length) { const p = pila.pop(), x = p % W; if (!x || x === W - 1 || p < W || p >= N - W) borde = true; vecinos(p, q => { if (!k[q] && !v[q]) { v[q] = 1; pila.push(q); if (z.length < 4000) z.push(q); } }); }
      if (borde || z.length > 3500) continue;
      let r = 0, g = 0; for (const p of z) { r += d[4 * p]; g += d[4 * p + 1]; }
      if (z.length < 500 || g < r * .5) for (const p of z) k[p] = 1; // costuras, botones y sombras de la misma camisa
    } };
    tapa();
    // Sombras muy cerradas de la misma tela (axilas, pliegues): rojo oscuro pegado a la camisa. La piel y la madera no son tan rojas.
    let frente = []; for (let i = 0; i < N; i++) if (k[i]) frente.push(i);
    for (let n = 0; n < 40 && frente.length; n++) { const sig = []; for (const p of frente) vecinos(p, q => { const r = d[4 * q], g = d[4 * q + 1]; if (!k[q] && !igual[q] && !rojo(q) && r - g > 10 && g < r * .42 && (g < r * .3 || d[4 * q + 2] - g > (g - r) * .06)) { k[q] = 1; sig.push(q); } }); frente = sig; }
    // Brillos claros de la tela (el filo de un puño): rosado que tira a fucsia. La piel tira a naranja.
    frente = []; for (let i = 0; i < N; i++) if (k[i]) frente.push(i);
    for (let n = 0; n < (pared ? 0 : 60) && frente.length; n++) { const sig = []; for (const p of frente) vecinos(p, q => { const r = d[4 * q], g = d[4 * q + 1], b = d[4 * q + 2]; if (!k[q] && !igual[q] && (n < 14 && r - g > 34 && b - g > (r - g) * .3 * u && b < r - 8 || r - g > 20 && r - g > r * .46 && g > r * .3 && b - g > (r - g) * (h * .5 - .08))) { k[q] = 1; sig.push(q); } }); frente = sig; }
    // Puntas sueltas del mismo tono, oscuras o apagadas, pegadas al borde.
    frente = []; for (let i = 0; i < N; i++) if (k[i]) frente.push(i);
    for (let n = 0; n < (pared ? 0 : 6) && frente.length; n++) { const sig = []; for (const p of frente) vecinos(p, q => { const r = d[4 * q], g = d[4 * q + 1], b = d[4 * q + 2]; if (!k[q] && !igual[q] && r - g > 16 && b - g > (r - g) * .25 * u && g < r * .78) { k[q] = 1; sig.push(q); } }); frente = sig; }
    tapa(); const liso = suaviza(Float32Array.from(k), 2); for (let i = 0; i < N; i++) { const r = d[4 * i], g = d[4 * i + 1]; k[i] = liso[i] > .5 || k[i] && liso[i] > .2 && r - g > 24 && g < r * .55 && d[4 * i + 2] - g > (r - g) * .22 * u ? 1 : 0; } // borde parejo, sin dientes; las puntas finas del cuello se quedan
    k.pared = pared; return k;
  };

  // La imagen generada llega algo corrida o estirada: se lleva al lugar exacto de la foto, sin mirar la zona de la camisa.
  // Si aun así el fondo o la persona no coinciden, la imagen no sirve y no se muestra.
  const gris = d => { const g = new Float32Array(N); for (let i = 0; i < N; i++) g[i] = luz(d, 4 * i); return g; };
  const alinea = (foto, gen, camisa) => {
    const ga = suaviza(gris(foto.data), 1), gb = suaviza(gris(gen.data), 1), tapa = crece(camisa, 14), P = [];
    for (let y = 14; y < H - 14; y += 6) for (let x = 14; x < W - 14; x += 6) if (!tapa[y * W + x]) P.push(x, y);
    const error = (q, paso = 2) => { let t = 0, n = 0; for (let k = 0; k < P.length; k += paso) { const x = P[k], y = P[k + 1], u = Math.round((x - W / 2) * q[2] + W / 2 + q[0]), v = Math.round((y - H / 2) * q[3] + H / 2 + q[1]); if (u < 0 || v < 0 || u >= W || v >= H) { t += 40; n++; continue; } t += Math.min(40, Math.abs(ga[y * W + x] - gb[v * W + u])); n++; } return t / n; };
    let q = [0, 0, 1, 1], e = error(q);
    for (let dy = -20; dy <= 20; dy += 4) for (let dx = -20; dx <= 20; dx += 4) { const r = [dx, dy, 1, 1], z = error(r, 6); if (z < e) { e = z; q = r; } } e = error(q);
    for (const s of [[4, .016], [2, .008], [1, .004], [.5, .002], [.25, .001]]) for (let v = 0, sigue = true; sigue && v < 12; v++) { sigue = false; for (let c = 0; c < 4; c++) for (const g of [-1, 1]) { const r = [...q]; r[c] += g * s[c >> 1]; if (Math.abs(r[2] - 1) > .06 || Math.abs(r[3] - 1) > .06) continue; const z = error(r); if (z < e - 1e-4) { e = z; q = r; sigue = true; } } }
    const o = new ImageData(W, H), d = gen.data;
    for (let y = 0, j = 0; y < H; y++) for (let x = 0; x < W; x++, j += 4) {
      const u = Math.max(0, Math.min(W - 1.001, (x - W / 2) * q[2] + W / 2 + q[0])), v = Math.max(0, Math.min(H - 1.001, (y - H / 2) * q[3] + H / 2 + q[1])), x0 = u | 0, y0 = v | 0, fx = u - x0, fy = v - y0, i = 4 * (y0 * W + x0);
      for (let c = 0; c < 3; c++) o.data[j + c] = (d[i + c] * (1 - fx) + d[i + 4 + c] * fx) * (1 - fy) + (d[i + 4 * W + c] * (1 - fx) + d[i + 4 * W + 4 + c] * fx) * fy; o.data[j + 3] = 255;
    }
    return { im: o, q };
  };
  // Qué parte de lo que no es camisa quedó distinta a la foto (0 a 1).
  const distinto = (foto, gen, camisa) => {
    const a = foto.data, b = gen.data, tapa = crece(camisa, 26), dif = new Float32Array(N); let n = 0, m = 0;
    for (let i = 0, j = 0; i < N; i++, j += 4) dif[i] = (Math.abs(a[j] - b[j]) + Math.abs(a[j + 1] - b[j + 1]) + Math.abs(a[j + 2] - b[j + 2])) / 3;
    const s = suaviza(dif, 6); for (let i = 0; i < N; i += 7) if (!tapa[i]) { n++; if (s[i] > 32) m++; } return n ? m / n : 1;
  };
  // La cara, aparte: es una zona chica y con el resto igual pasaría sin verse. Se mira justo encima del cuello de la camisa.
  const cara = (foto, gen, camisa) => {
    const a = foto.data, b = gen.data; let x0 = W, x1 = 0, n = 0; for (let i = 0; i < N; i++) if (camisa[i]) { const x = i % W; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; }
    let y0 = 0, v = 0, sx = 0, sn = 0; for (; y0 < H && v < n * .012; y0++) for (let x = 0; x < W; x++) if (camisa[y0 * W + x]) { v++; sx += x; sn++; }
    const cx = sx / sn, an = Math.min(x1 - x0, 420), ga = suaviza(gris(a), 2), gb = suaviza(gris(b), 2), ma = suaviza(ga, 22), mb = suaviza(gb, 22); let t = 0, m = 0;
    // Se comparan los rasgos (cada punto contra su alrededor), no el brillo general.
    for (let y = Math.max(0, y0 - an * .62 | 0); y < y0; y += 2) for (let x = Math.max(0, cx - an * .24 | 0); x < Math.min(W, cx + an * .24); x += 2) { const i = y * W + x; if (camisa[i]) continue; const p = ga[i] - ma[i], q = gb[i] - mb[i]; t += Math.abs(p - q); m += (Math.abs(p) + Math.abs(q)) / 2; }
    return m ? t / m : 0;
  };
  const revisa = (foto, gen, camisa) => { const p = distinto(foto, gen, camisa); if (p > .2 || cara(foto, gen, camisa) > .62) throw new Error('distinta'); return p; };

  // Devuelve a la imagen generada todo lo que no debía cambiar: cara, manos y fondo salen de la foto original.
  // Donde estaba la ropa anterior y ya no está, manda la imagen generada: si no, queda su silueta en la pared.
  const repone = (foto, gen, camisa) => {
    const a = foto.data, b = gen.data, o = new ImageData(new Uint8ClampedArray(b), W, H), dif = new Float32Array(N);
    for (let i = 0, j = 0; i < N; i++, j += 4) dif[i] = Math.max(Math.abs(b[j] - a[j]), Math.abs(b[j + 1] - a[j + 1]), Math.abs(b[j + 2] - a[j + 2]));
    const s = suaviza(dif, 4), otra = suaviza(Float32Array.from(s, (v, i) => v > 30 && !camisa[i] ? 1 : 0), 26), fija = suaviza(Float32Array.from(crece(camisa, 7)), 3), al = new Float32Array(N);
    for (let i = 0; i < N; i++) al[i] = Math.max(0, Math.min(1, (30 - s[i]) / 14)) * (1 - Math.max(0, Math.min(1, (otra[i] - .03) / .07))) * (1 - Math.min(1, fija[i] * 1.6));
    const f = suaviza(al, 2);
    for (let i = 0, j = 0; i < N; i++, j += 4) { const k = f[i] * (1 - Math.min(1, fija[i] * 1.6)); if (k) for (let c = 0; c < 3; c++) o.data[j + c] = b[j + c] * (1 - k) + a[j + c] * k; }
    return o;
  };
  const conserva = (foto, gen, camisa) => { const g = alinea(foto, gen, camisa).im; revisa(foto, g, camisa); return repone(foto, g, camisa); };

  // Prepara la base: camisa separada, luz de la tela y luz del lugar.
  const prepara = (foto, gen) => {
    const recta = alinea(foto, gen, busca(gen.data)).im, nucleo = busca(recta.data, foto.data); revisa(foto, recta, nucleo);
    const base = repone(foto, recta, nucleo), d = new Uint8ClampedArray(base.data);
    // El fucsia se refleja en la piel y la pared de al lado: se quita ese tinte, salvo que ya estuviera en la foto.
    const lado = crece(nucleo, 14), fuc = (e, i) => Math.max(0, Math.min(e[i] - e[i + 1], e[i + 2] - e[i + 1]));
    for (let i = 0, j = 0; i < N; i++, j += 4) if (lado[i] && !nucleo[i]) { // con pared rosada, solo en barba, pelo y otras cosas sin color
      const q = foto.data, e = nucleo.pared && Math.max(q[j], q[j + 1], q[j + 2]) - Math.min(q[j], q[j + 1], q[j + 2]) > 34 ? 0 : Math.max(0, fuc(d, j) - fuc(q, j));
      if (e) { d[j] -= e; d[j + 2] -= e; } }
    // También se quita el filo rojizo: junto a la camisa, la piel y la pared no pueden ser más rojas que un poco más allá.
    if (!nucleo.pared) {
      const a = foto.data, cambia = j => Math.max(Math.abs(d[j] - a[j]), Math.abs(d[j + 1] - a[j + 1]), Math.abs(d[j + 2] - a[j + 2])), anillo = crece(nucleo, 16), ancho = crece(anillo, 40);
      for (let i = 0; i < N; i++) if (ancho[i] && !anillo[i] && cambia(4 * i) > 26) anillo[i] = 1; // la piel que antes tapaba la otra ropa
      const lejos = crece(ancho, 14), M = Float32Array.from(lejos, (v, i) => v && !anillo[i] ? 1 : 0), p = suaviza(M, 28), C = [0, 1, 2].map(q => suaviza(M.map((v, i) => v * d[4 * i + q]), 28));
      for (let i = 0, j = 0; i < N; i++, j += 4) if (anillo[i] && !nucleo[i] && p[i] > .002 && cambia(j) > 12) {
        const c = C.map(x => x[i] / p[i]), L = luz(d, j) / (.3 * c[0] + .59 * c[1] + .11 * c[2] + 1), piel = a[j] > 60 && a[j + 1] > a[j] * .5 && a[j + 1] < a[j] * .82 && a[j + 2] < a[j + 1], suyo = piel ? (a[j] - a[j + 1]) / luz(a, j) * luz(d, j) * 1.12 : 1e9, e = d[j] - d[j + 1] - Math.max(6, Math.min((c[0] - c[1]) * L * 1.04, suyo));
        if (e > 0) { d[j] -= e * .66; d[j + 1] += e * .34; const z = d[j + 2] - d[j + 1] - Math.max(0, (c[2] - c[1]) * L); if (z > 0) d[j + 2] -= z; }
      }
    }
    // Motas de la tela fucsia que quedaron fuera del contorno (la punta del cuello, de dos o tres puntos): se cubren con el fondo.
    const anexo = crece(nucleo, 9), g8 = base.data, h8 = foto.data, mota = crece(anexo.map((v, i) => { if (!v || nucleo[i]) return 0; const r = g8[4 * i], g = g8[4 * i + 1], b = g8[4 * i + 2]; return r - g > 22 && g < r * .5 && b - g > (g - r) * .2 && Math.abs(r - h8[4 * i]) + Math.abs(g - h8[4 * i + 1]) + Math.abs(b - h8[4 * i + 2]) > 70 ? 1 : 0; }), 1).map((v, i) => v && !nucleo[i] ? 1 : 0);
    const inv = m => m.map(x => x ? 0 : 1), dentro = inv(crece(inv(nucleo), 2)), cerca = crece(nucleo, 10), fuera = inv(crece(nucleo, 4)).map((v, i) => v && !mota[i] ? 1 : 0);
    // Color de la tela y del fondo a cada lado del borde, lo más cerca posible: el cuello pasa de claro a sombra en pocos puntos.
    const color = (m, r) => { const p = suaviza(Float32Array.from(m), r), c = [0, 1, 2].map(q => { const e = new Float32Array(N); for (let i = 0; i < N; i++) if (m[i]) e[i] = d[4 * i + q]; return suaviza(e, r); }); return (i, q) => p[i] > .004 ? c[q][i] / p[i] : -1; };
    const doble = (m, r) => { const x = color(m, r), y = color(m, 7); return (i, q) => { const v = x(i, q); return v < 0 ? y(i, q) : v; }; };
    const F = doble(dentro, 2), B = doble(fuera, 4), cubre = suaviza(Float32Array.from(nucleo), 1), hondo = suaviza(Float32Array.from(dentro), 1), resto = suaviza(Float32Array.from(crece(nucleo, 3), (v, i) => v || mota[i] ? 1 : 0), 1), lu = [], can = [[], [], []];
    for (let i = 0; i < N; i += 5) if (dentro[i]) { lu.push(luz(d, 4 * i)); for (let c = 0; c < 3; c++) can[c].push(d[4 * i + c]); }
    const med = a => a.sort((x, y) => x - y)[a.length * .55 | 0], ref = med(lu), v = can.map(med);
    const sombra = new Uint8Array(N), alfa = new Uint8Array(N), fondo = new ImageData(new Uint8ClampedArray(d), W, H), z = fondo.data;
    for (let i = 0; i < N; i++) {
      if (!cerca[i]) continue; let a = 1, s = luz(d, 4 * i) / ref;
      if (hondo[i] < .999) {
        const f = [0, 1, 2].map(q => F(i, q)), b = [0, 1, 2].map(q => B(i, q));
        if (f[0] < 0 || b[0] < 0) a = nucleo[i] ? 1 : 0;
        else {
          let x = 0, y = 0; for (let q = 0; q < 3; q++) { x += (d[4 * i + q] - b[q]) * (f[q] - b[q]); y += (f[q] - b[q]) ** 2; }
          // Si tela y fondo se parecen (cuello en sombra), el color no dice cuánta camisa hay: manda el contorno, que es parejo.
          const fia = Math.max(0, Math.min(1, (Math.sqrt(y) - 70) / 70)), mide = y ? Math.max(0, Math.min(1, x / y)) : 1; let m = Math.min(cubre[i] * 1.9, Math.max(mide, cubre[i] > .5 ? .6 : 0)); a = cubre[i] * (1 - fia) + m * fia; if (a < .04) a = 0;
          // En el borde el punto viene mezclado con lo de atrás: la luz sale de la tela de más adentro y el fondo, de más afuera.
          s = s * hondo[i] + luz(f, 0) / ref * (1 - hondo[i]);
          for (let q = 0; q < 3; q++) z[4 * i + q] = d[4 * i + q] * (1 - resto[i]) + b[q] * resto[i];
        }
      }
      sombra[i] = Math.min(255, s * 120); alfa[i] = a * 255;
    }
    // Luz cálida: solo si la propia tela perdió azul. Una foto apenas oscura no vuelve crema a la camisa blanca.
    return { foto, base, fondo, nucleo, sombra, alfa, calor: Math.max(0, Math.min(1, (.53 - v[2] / v[0]) / .06)), luz: Math.max(.78, Math.min(1, luz(v, 0) / luz(FUCSIA, 0))) };
  };

  // Raíz de una matriz 3x3 simétrica (e = .5) o su inversa (e = -.5).
  const raiz = (A, e) => {
    A = A.map(f => [...f]); const V = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
    for (let n = 0; n < 12; n++) for (const [p, q] of [[0, 1], [0, 2], [1, 2]]) {
      if (Math.abs(A[p][q]) < 1e-9) continue; const g = .5 * Math.atan2(2 * A[p][q], A[p][p] - A[q][q]), c = Math.cos(g), s = Math.sin(g);
      for (let k = 0; k < 3; k++) { const a = A[k][p], b = A[k][q]; A[k][p] = c * a + s * b; A[k][q] = c * b - s * a; }
      for (let k = 0; k < 3; k++) { const a = A[p][k], b = A[q][k]; A[p][k] = c * a + s * b; A[q][k] = c * b - s * a; }
      for (let k = 0; k < 3; k++) { const a = V[k][p], b = V[k][q]; V[k][p] = c * a + s * b; V[k][q] = c * b - s * a; }
    }
    return [0, 1, 2].map(i => [0, 1, 2].map(j => { let t = 0; for (let k = 0; k < 3; k++) t += V[i][k] * V[j][k] * Math.pow(Math.max(1, A[k][k]), e); return t; }));
  };
  const por = (A, B) => A.map(f => [0, 1, 2].map(j => f[0] * B[0][j] + f[1] * B[1][j] + f[2] * B[2][j]));
  const reparto = P => { const n = P.length / 3, m = [0, 0, 0], S = [[90, 0, 0], [0, 90, 0], [0, 0, 90]]; for (let k = 0; k < P.length; k++) m[k % 3] += P[k] / n; for (let k = 0; k < P.length; k += 3) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) S[i][j] += (P[k + i] - m[i]) * (P[k + j] - m[j]) / n; return { m, S }; };

  // La imagen generada trae el dibujo de la camisa, pero con colores más claros o vivos: se llevan a los de la foto del catálogo.
  // Los tonos que no son de la tela (piel, pantalón, cuello blanco) casi no se mueven.
  const iguala = (im, p, catalogo, corta) => {
    const d = im.data, c = catalogo.data, A = [], B = []; let x0 = W, x1 = 0, y0 = H, y1 = 0;
    for (let i = 0; i < N; i++) if (p.nucleo[i]) { const x = i % W, y = i / W | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const dentro = crece(p.nucleo.map(x => x ? 0 : 1), 5), an = x1 - x0, al = y1 - y0;
    const piel = new Uint8Array(N);
    if (corta) { // brazos descubiertos: el tono medio de la zona es el de la mano o el cuello, no el de la tela
      const s = [0, 1, 2].map(q => { const e = new Float32Array(N); for (let i = 0; i < N; i++) e[i] = d[4 * i + q]; return suaviza(e, 7); }), K = [], T = [], borde = crece(p.nucleo, 22);
      for (let i = 0; i < N; i += 3) { const r = s[0][i], g = s[1][i], b = s[2][i]; if (borde[i] && !p.nucleo[i] && r - g > 14 && g >= b - 4 && r > 60 && r < g * 2.1) K.push(r, g, b); const x = i % W, y = i / W | 0; if (!dentro[i] && x > x0 + an * .4 && x < x1 - an * .28 && y > y0 + al * .5 && y < y1 - al * .1) T.push(r, g, b); }
      if (K.length > 60 && T.length) { const k = reparto(K).m, m = reparto(T).m, tono = v => { const t = v[0] + v[1] + v[2] + 1; return [v[0] / t, v[2] / t]; }, a = tono(k), z = tono(m); for (let i = 0; i < N; i++) if (p.nucleo[i]) { const v = tono([s[0][i], s[1][i], s[2][i]]); if (Math.hypot(v[0] - a[0], v[1] - a[1]) < Math.hypot(v[0] - z[0], v[1] - z[1])) piel[i] = 1; } }
    }
    for (let i = 0; i < N; i += 3) { const x = i % W, y = i / W | 0; if (!dentro[i] && !piel[i] && x > x0 + an * .3 && x < x1 - an * .15 && y > y0 + al * .22 && y < y1 - al * .08) A.push(d[4 * i], d[4 * i + 1], d[4 * i + 2]); }
    for (let y = H * .5 | 0; y < H * .84; y += 2) for (let x = W * .36 | 0; x < W * .74; x += 2) { const j = 4 * (y * W + x); B.push(c[j], c[j + 1], c[j + 2]); }
    if (A.length < 3000) return im;
    const a = reparto(A), b = reparto(B); let n = 0, u = 0, w = 0; for (let i = 0; i < N; i += 3) if (!dentro[i]) { const s = p.sombra[i] / 120; n++; u += s; w += s * s; }
    const sv = Math.max(0, w / n - (u / n) ** 2), claro = Math.min(...b.m) / 255, k = p.luz + (1 - p.luz) * .65 * claro, m = b.m.map(v => v * k), S = b.S.map((f, i) => f.map((v, j) => v * k * k + sv * m[i] * m[j]));
    const r1 = raiz(a.S, .5), r2 = raiz(a.S, -.5), M = por(por(r2, raiz(por(por(r1, S), r1), .5)), r2), I = por(r2, r2);
    // La zona viene de la manga larga: en una corta incluye pared y brazo. Lo que sigue igual que en la foto no es tela y no se toca.
    const h = p.foto.data, e8 = new Float32Array(N); for (let i = 0, j = 0; i < N; i++, j += 4) e8[i] = Math.max(Math.abs(d[j] - h[j]), Math.abs(d[j + 1] - h[j + 1]), Math.abs(d[j + 2] - h[j + 2]));
    const s8 = suaviza(e8, 8), s2 = suaviza(e8, 1); let quieto = Uint8Array.from(s8, v => v < 16 ? 1 : 0);
    for (let n = 0; n < 16; n++) { const b = quieto.slice(); for (let i = W; i < N - W; i++) if (!quieto[i] && s2[i] < 20 && (quieto[i - 1] || quieto[i + 1] || quieto[i - W] || quieto[i + W])) b[i] = 1; quieto = b; }
    const f = suaviza(Float32Array.from(p.nucleo, (v, i) => v && !piel[i] && !quieto[i] ? 1 : 0), 2), o = new ImageData(new Uint8ClampedArray(d), W, H);
    for (let i = 0, j = 0; i < N; i++, j += 4) if (f[i] > .02) {
      const v = [d[j] - a.m[0], d[j + 1] - a.m[1], d[j + 2] - a.m[2]]; let e = 0; for (let q = 0; q < 3; q++) for (let z = 0; z < 3; z++) e += v[q] * I[q][z] * v[z];
      const peso = f[i] * .9 * Math.exp(-Math.max(0, e - 9) / 8);
      for (let q = 0; q < 3; q++) { const g = M[q][0] * v[0] + M[q][1] * v[1] + M[q][2] * v[2] + m[q] - d[j + q]; o.data[j + q] = d[j + q] + Math.max(-60, Math.min(60, g)) * peso; }
    }
    return o;
  };

  // Pone un color liso, adaptado a la luz de la foto.
  const tinte = (p, color) => {
    const claro = Math.min(...color) / 255, k = p.luz + (1 - p.luz) * .65 * claro, tibio = [1, 1 - .028 * p.calor, 1 - .06 * p.calor], c = color.map((z, i) => z * k * tibio[i]);
    const o = new ImageData(new Uint8ClampedArray(p.fondo.data), W, H), d = o.data, osc = 1 - luz(c, 0) / 255, t = [];
    const blanda = Math.max(0, Math.min(1, (.35 - osc) / .15)); // en telas claras los brillos se comprimen para que se vean los pliegues
    for (let v = 0; v < 256; v++) { const s = v / 120, g0 = Math.pow(s, .45 + .8 * osc), g = g0 > .88 ? g0 * (1 - blanda) + (.88 + .14 * (1 - Math.exp(-(g0 - .88) / .14))) * blanda : g0, e = osc * Math.max(0, s - .93) * 70; t.push(c.map(z => z * g + e)); }
    for (let i = 0, j = 0; i < N; i++, j += 4) { const a = p.alfa[i] / 255; if (a) { const q = t[p.sombra[i]]; d[j] = d[j] * (1 - a) + q[0] * a; d[j + 1] = d[j + 1] * (1 - a) + q[1] * a; d[j + 2] = d[j + 2] * (1 - a) + q[2] * a; } }
    return url(o);
  };
  return { W, H, lee, url, prepara, conserva, tinte, iguala, alinea, distinto, cara, busca };
})();
