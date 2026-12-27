/* PROBADOR «Pruébatela»: el cliente sube su foto y desliza entre las camisas.
   Se enciende en datos.js con CATALOGO.probador = la dirección del buzón. Vacío = no aparece ningún botón.
   Solo entra quien trae el código que da la tienda, después de ver en persona o por videollamada que es mayor de edad. El código lo revisa el buzón.
   GET  {buzón}/estado                    { abierto }: si la PC de la tienda está encendida y libre
   POST {buzón}/codigo                    cabecera x-codigo; 204 si sirve
   POST {buzón}/pedido?camisa=88&yo=<id>  cabecera x-codigo y la foto en JPG de 1024x1280; responde la misma foto con esa camisa, en JPG
   Errores: 401 el código no existe o venció, 410 ya se gastó o es de otra foto, 429 demasiados códigos equivocados,
   422 no se ve una sola persona, 451 el control de edad no la aceptó, 503 apagado u ocupado, 504 tardó demasiado. */
if (window.CATALOGO?.probador && document.getElementById('ficha')) {
const C = window.CATALOGO, DEMO = window.PROBADOR_DEMO, $ = id => document.getElementById(id);
const soles = n => 'S/\u00a0' + n, foto = id => `/camisas/img/${id}.webp`;
const mide = (e, d = {}) => { try { gtag('event', e, d); } catch { /* sin medición */ } };
const BASE = '88';

document.body.insertAdjacentHTML('beforeend', `<dialog id="probador" aria-labelledby="p-tit">
<button class="cer" id="p-cerrar" type="button" aria-label="Cerrar">×</button>
<section class="pr" id="p-1"><h2 id="p-tit" tabindex="-1">Mírate con la camisa puesta</h2>
  <p>Pide tu código, sube una foto tuya y desliza entre las camisas para ver cómo se te ven.</p>
  <p>Te lo damos en una videollamada corta por WhatsApp o en la tienda: <b>Jr. San Cristóbal 1580, tienda 314, La Victoria, Lima.</b> Es solo para mayores de edad, sirve para una foto y vence el mismo día.</p>
  <div class="bts" id="p-pidecod"><a class="bt sec" target="_blank" rel="noopener" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent('Hola, quiero probarme una camisa en la página. ¿Me hacen una videollamada para darme el código?')}">Pedir mi código por WhatsApp</a></div>
  <label for="p-cod">Tu código<input id="p-cod" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12"></label>
  <ul><li>De frente, con los brazos abajo</li><li>Que se vea de la cabeza a la cintura</li><li>Tú solo en la foto y con buena luz</li></ul>
  <label class="ok"><input type="checkbox" id="p-ok"><span>Soy mayor de edad, salgo yo en la foto y acepto que la procesen con inteligencia artificial solo para estimar mi edad y hacer esta prueba. <a href="/privacidad.html" target="_blank">Qué pasa con mi foto</a></span></label>
  <p role="alert" id="p-err1" hidden></p>
  <div class="bts"><button class="bt" id="p-elige" type="button">Elegir mi foto</button></div>
  <input type="file" id="p-foto" accept="image/*" tabindex="-1" aria-hidden="true">
  <div id="p-demo"></div>
</section>
<section class="pr" id="p-2" hidden><h2 tabindex="-1">Acomoda tu foto</h2>
  <p>Mueve la foto con el dedo hasta que tu cabeza y tu cintura entren en el cuadro.</p>
  <div class="marco" id="p-marco"><canvas id="p-lienzo" width="1024" height="1280"></canvas><svg viewBox="0 0 80 100" fill="none" stroke="#fff" stroke-width=".7" stroke-dasharray="2 1.6" opacity=".8" aria-hidden="true"><ellipse cx="40" cy="19" rx="10" ry="13"/><path d="M12 84c1-28 3-43 17-47l22 0c14 4 16 19 17 47"/></svg></div>
  <label for="p-zoom">Acercar<input type="range" id="p-zoom" min="1" max="4" step=".01" value="1"></label>
  <p role="alert" id="p-err2" hidden></p>
  <div class="bts"><button class="bt sec" id="p-otra2" type="button">Cambiar foto</button><button class="bt" id="p-viste" type="button">Ponerme la camisa</button></div>
</section>
<section class="pr" id="p-3" hidden><h2 tabindex="-1">Poniéndote la camisa…</h2>
  <div class="espera" id="p-fondo"><i></i></div><p id="p-estado" aria-live="polite"></p>
  <div class="bts"><button class="bt sec" id="p-cancela" type="button">Cancelar</button></div>
</section>
<section class="ver" id="p-4" hidden>
  <div class="vista"><img id="p-a" alt=""><img id="p-b" alt=""><b id="p-raya"></b><div id="p-pista" tabindex="0" role="region" aria-label="Desliza para cambiar de camisa"></div>
    <button class="ir" id="p-ant" type="button" aria-label="Camisa anterior">‹</button><button class="ir" id="p-sig" type="button" aria-label="Camisa siguiente">›</button>
    <button class="bt" id="p-pide" type="button" hidden>Probármela</button></div>
  <div class="lado"><h2 id="p-nombre" tabindex="-1"></h2><p><b id="p-precio"></b> <span id="p-num" aria-live="polite"></span></p>
    <p role="alert" id="p-err4" hidden></p>
    <div id="p-tira"></div>
    <div class="bts"><button class="bt" id="p-quiero" type="button">La quiero</button><button class="bt sec" id="p-otra4" type="button">Otra foto</button></div>
    <p class="nota">Imagen hecha con IA sobre tu foto. Muestra cómo se ve la camisa, no la talla: esa la confirmamos por WhatsApp.</p></div>
</section></dialog>`);
$('f-pedir').insertAdjacentHTML('beforebegin', '<button class="bt sec" id="f-probar" type="button">Pruébatela con tu foto</button>');

// Apartado de la portada: una muestra que cambia de camisa sola, como se desliza en el probador.
document.querySelector('.tit')?.insertAdjacentHTML('afterend', `<section class="invita" aria-labelledby="i-tit"><div><h2 id="i-tit">Mírate con la camisa puesta</h2><p>Pide tu código por WhatsApp o en la tienda y desliza entre los ${C.modelos.length} modelos con tu propia foto.</p><button class="bt" id="i-abre" type="button">Probarme una camisa</button><p id="i-nota" hidden>Ahora está descansando. Vuelve en un rato.</p></div><div class="muestra" aria-hidden="true">${['34', '63', '90', '48', '30'].map(id => `<img src="${foto(id)}" width="400" height="500" alt="">`).join('')}<b></b></div></section>`);

// Primero las que salen al instante, después las que se piden una por una.
const facil = m => m.id === BASE || window.COLORES[m.id];
const M = [...C.modelos.filter(facil), ...C.modelos.filter(m => !facil(m))], lugar = id => M.findIndex(m => m.id === id);
let pedida = '57', img, vista = { k: 1, x: 0, y: 0 }, original, tela, hechas = {}, puestas = {}, act = -1, turno = 0, control, demo = '', reloj;

let codigo = ''; // solo vive en esta página
const pasa = n => {
  for (const i of [1, 2, 3, 4]) $('p-' + i).hidden = i !== n;
  for (const e of $('probador').querySelectorAll('[role=alert]')) e.hidden = true;
  $('probador').scrollTop = 0; $('p-' + n).querySelector('h2').focus({ preventScroll: true });
};
const avisa = (n, t) => { const e = $('p-err' + n); e.textContent = t; e.hidden = !t; };
const abre = id => { pedida = id; $('ficha').close(); $('probador').showModal(); if (tela) { pasa(4); arma(); ve(lugar(id)); } else { pasa(1); atiende(); } mide('probador_abre', { modelo: id }); };
const atiende = async () => { // se pregunta antes de pedirle la foto
  if (C.probador === 'demo') return; let si = false;
  try { si = (await (await fetch(C.probador + '/estado', { signal: AbortSignal.timeout(8000) })).json()).abierto; } catch { /* sin respuesta: cerrado */ }
  $('p-elige').disabled = !si; $('p-pidecod').hidden = !si; if (!$('p-1').hidden) avisa(1, si ? '' : 'El probador está descansando en este momento. Intenta más tarde o pide tu camisa por WhatsApp.');
};
if ($('i-abre')) {
  $('i-abre').onclick = () => abre('57');
  const caja = document.querySelector('.muestra'), F = [...caja.querySelectorAll('img')]; let n = 0, giro;
  const gira = () => { const de = F[n], a = F[n = (n + 1) % F.length]; for (const f of F) f.className = f === de ? 'de' : ''; caja.classList.remove('pasa'); void caja.offsetWidth; a.className = 'a'; caja.classList.add('pasa'); };
  F[0].className = 'de';
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) new IntersectionObserver(([e]) => { clearInterval(giro); if (e.isIntersecting) giro = setInterval(gira, 2600); }).observe(caja); // solo se mueve si se ve
  if (C.probador !== 'demo') fetch(C.probador + '/estado').then(r => r.json()).then(e => { $('i-nota').hidden = e.abierto || e.espera > 0; }).catch(() => { $('i-nota').hidden = false; });
}
const cierra = () => { para(); $('probador').close(); };
const para = () => { turno++; control?.abort(); clearInterval(reloj); };

// ---------- 1. Elegir foto
// El código se revisa apenas está completo: así, al tocar «Elegir mi foto», el celular abre las fotos sin esperar.
let bueno = '', turnoCod = 0;
const limpio = () => $('p-cod').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
const revisa = async () => {
  const t = limpio(), v = ++turnoCod; if (t === bueno && t) return true; bueno = ''; if (t.length !== 8) return false;
  let r; try { r = (await fetch(C.probador + '/codigo', { method: 'POST', headers: { 'x-codigo': t }, signal: AbortSignal.timeout(10000) })).status; } catch { r = 0; }
  if (v !== turnoCod) return false; if (r === 204) { bueno = t; avisa(1, ''); return true; } avisa(1, falla(r).aviso); return false;
};
$('p-cod').oninput = () => { avisa(1, ''); revisa(); };
$('p-elige').onclick = async () => {
  if (C.probador !== 'demo' && (!bueno || limpio() !== bueno)) { if (limpio().length !== 8) { avisa(1, 'Escribe el código de 8 letras y números que te dimos.'); return $('p-cod').focus(); } if (!await revisa()) return $('p-cod').focus(); }
  if (!$('p-ok').checked) { avisa(1, 'Marca la casilla de arriba para continuar.'); $('p-ok').focus(); return; }
  codigo = bueno; $('p-foto').click();
};
$('p-ok').onchange = () => avisa(1, '');
$('p-foto').onchange = () => { const f = $('p-foto').files[0]; $('p-foto').value = ''; if (f) { const u = URL.createObjectURL(f); carga(u).finally(() => URL.revokeObjectURL(u)); } };
const carga = (u, de = '') => new Promise(ok => {
  const i = new Image();
  i.onload = () => {
    if (Math.min(i.naturalWidth, i.naturalHeight) < 400) { avisa(1, 'Esa foto es muy pequeña. Elige una más grande.'); return ok(); }
    img = i; demo = de; vista = { k: 1, x: 0, y: 0 }; $('p-zoom').value = 1; pasa(2); encuadra(); ok();
  };
  i.onerror = () => { avisa(1, 'No pudimos abrir esa foto. Prueba con otra, en JPG o PNG.'); ok(); };
  i.src = u;
});

// ---------- 2. Encuadrar
const L = $('p-lienzo'), G = L.getContext('2d');
const encuadra = () => {
  const k = Math.max(1024 / img.naturalWidth, 1280 / img.naturalHeight) * vista.k, w = img.naturalWidth * k, h = img.naturalHeight * k;
  vista.x = Math.max(-(w - 1024) / 2, Math.min((w - 1024) / 2, vista.x)); vista.y = Math.max(-(h - 1280) / 2, Math.min((h - 1280) / 2, vista.y));
  G.drawImage(img, (1024 - w) / 2 + vista.x, (1280 - h) / 2 + vista.y, w, h);
};
const dedos = new Map(); let sep = 0;
$('p-marco').onpointerdown = e => { $('p-marco').setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); sep = 0; };
$('p-marco').onpointermove = e => {
  const a = dedos.get(e.pointerId); if (!a) return; const f = 1024 / $('p-marco').clientWidth;
  vista.x += (e.clientX - a[0]) * f / dedos.size; vista.y += (e.clientY - a[1]) * f / dedos.size; dedos.set(e.pointerId, [e.clientX, e.clientY]);
  if (dedos.size === 2) { const [p, q] = [...dedos.values()], s = Math.hypot(p[0] - q[0], p[1] - q[1]); if (sep) acerca(vista.k * s / sep); sep = s; }
  encuadra();
};
$('p-marco').onpointerup = $('p-marco').onpointercancel = e => { dedos.delete(e.pointerId); sep = 0; };
const acerca = k => { const n = Math.max(1, Math.min(4, k)), r = n / vista.k; vista.k = n; vista.x *= r; vista.y *= r; $('p-zoom').value = n; };
$('p-zoom').oninput = () => { acerca(+$('p-zoom').value); encuadra(); };
$('p-marco').addEventListener('wheel', e => { e.preventDefault(); acerca(vista.k * (e.deltaY < 0 ? 1.08 : .93)); encuadra(); }, { passive: false });

// ---------- 3. Pedir la imagen
const MENSAJES = { 401: 'Ese código no sirve. Revísalo o pídenos uno nuevo: vence el mismo día.', 410: 'Este código ya se usó con otra foto o se acabaron sus pruebas. Pídenos otro.', 451: 'Con esta foto no pudimos hacer la prueba. Escríbenos por WhatsApp o ven a la tienda: te ayudamos con el modelo y la talla.', 422: 'No distinguimos bien a la persona. Usa una foto de frente, de la cabeza a la cintura.', 429: 'Hubo demasiados códigos equivocados. Espera una hora o escríbenos por WhatsApp.', 503: 'El probador está ocupado. Intenta de nuevo en unos minutos.', 504: 'Tardó demasiado. Intenta de nuevo en unos minutos: tu código sigue valiendo.', demo: 'Esta copia todavía no viste fotos nuevas. Usa una de las fotos de prueba.', demo2: 'En esta copia solo están la N.º 48 y la N.º 85. Las demás salen cuando se conecte el servicio.' };
const DISTINTA = 'Esta vez la imagen no salió bien. Inténtalo de nuevo.', motivo = e => e.aviso || ({ 'sin-camisa': MENSAJES[422], distinta: DISTINTA }[e.message]) || falla().aviso;
const falla = c => Object.assign(new Error('probador'), { aviso: MENSAJES[c] || 'No pudimos ponerte la camisa. Revisa tu internet e intenta otra vez.' });
const genera = async (camisa, señal) => {
  if (C.probador === 'demo') {
    if (!demo) throw falla('demo'); const d = DEMO.find(d => d.id === demo); if (!d.camisas.includes(camisa)) throw falla('demo2');
    await new Promise(r => setTimeout(r, 1200)); return `/camisas/demo/${demo}-${camisa}.jpg`;
  }
  let r; const mio = control, corte = setTimeout(() => mio?.abort(), 255000);
  try {
    r = await fetch(`${C.probador}/pedido?camisa=${camisa}&yo=${yo()}`, { method: 'POST', headers: { 'content-type': 'image/jpeg', 'x-codigo': codigo }, body: enviada, signal: señal }); if (!r.ok) throw falla(r.status);
    const b = await r.blob(); if (!/^image\//.test(b.type)) throw falla(); return URL.createObjectURL(b);
  }
  catch (e) { if (señal.aborted) fetch(`${C.probador}/cancela?yo=${yo()}`, { method: 'POST', keepalive: true }).catch(() => {}); throw e.aviso ? e : falla(); } finally { clearTimeout(corte); }
};
let enviada;
// Número al azar para contar las pruebas del día. No dice quién es.
const yo = () => { let v = ''; try { v = localStorage.getItem('probador') || ''; if (!v) localStorage.setItem('probador', v = crypto.randomUUID()); } catch { /* navegación privada */ } return v || (yo.v ??= crypto.randomUUID()); };
const cuenta = () => { const t0 = Date.now(), pon = () => { const s = Math.round((Date.now() - t0) / 1000); $('p-estado').textContent = s < 90 ? 'Suele tardar alrededor de un minuto. Es una sola espera: después deslizas entre todas las lisas.' : 'Está tardando más de lo normal, hasta unos 4 minutos. No cierres la página.'; }; clearInterval(reloj); pon(); reloj = setInterval(pon, 5000); };
// Con muy poca luz la inteligencia artificial inventa otra cara. Se mira también lo más claro de la zona, para no confundir una piel oscura con una foto oscura.
const oscura = () => {
  const c = document.createElement('canvas'); c.width = 80; c.height = 100; const x = c.getContext('2d'); x.drawImage(L, 0, 0, 80, 100); const d = x.getImageData(20, 4, 40, 44).data, v = [];
  for (let i = 0; i < d.length; i += 4) v.push(.3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2]); v.sort((a, b) => a - b); return v.reduce((a, b) => a + b) / v.length < 60 && v[v.length * .95 | 0] < 120;
};
const viste = async () => {
  if (oscura()) { avisa(2, 'Tu foto está muy oscura. Tómate otra con más luz, de frente a una ventana o una lámpara.'); return mide('probador_oscura'); }
  para(); const yo = turno; control = new AbortController();
  const vista = L.toDataURL('image/jpeg', .9); $('p-fondo').style.backgroundImage = `url(${vista})`; pasa(3); cuenta();
  try {
    enviada = await (await fetch(vista)).blob(); const [f, g] = [await TELA.lee(vista), await genera(BASE, control.signal).then(TELA.lee)]; if (yo !== turno) return;
    const t = TELA.prepara(f, g);
    original = f; tela = t; hechas = {}; puestas = {}; clearInterval(reloj); pasa(4); arma(); ve(lugar(pedida)); mide('probador_listo');
    if (!facil(M[lugar(pedida)])) prueba();
  } catch (e) { if (yo !== turno) return; clearInterval(reloj); pasa(2); avisa(2, motivo(e)); mide('probador_falla'); }
};
$('p-viste').onclick = viste; $('p-cancela').onclick = () => { para(); pasa(2); };
const nueva = () => { para(); if (tela) { $('p-cod').value = codigo = bueno = ''; } tela = null; act = -1; pasa(1); atiende(); }; $('p-otra2').onclick = nueva; $('p-otra4').onclick = nueva;

// ---------- 4. Deslizar entre camisas
const P = $('p-pista'), T = $('p-tira'), A = $('p-a'), B = $('p-b');
P.innerHTML = M.map(() => '<i></i>').join('');
T.innerHTML = M.map((m, i) => `<button type="button" data-i="${i}" aria-label="N.º ${m.id} ${m.nombre}"><img src="${foto(m.id)}" loading="lazy" width="128" height="160" alt=""></button>`).join('');
const ancho = () => P.scrollWidth / M.length; // el ancho real, con decimales: clientWidth redondea y a la camisa 50 ya se nota
const lista = m => facil(m) || hechas[m.id];
const src = i => { const m = M[i]; if (m.id === BASE) return puestas[m.id] ??= TELA.url(tela.base); if (facil(m)) return puestas[m.id] ??= TELA.tinte(tela, window.COLORES[m.id]); return hechas[m.id] || foto(m.id); };
const pon = (e, i) => { const s = src(i); if (e.dataset.s !== M[i].id + !!lista(M[i])) { e.dataset.s = M[i].id + !!lista(M[i]); e.src = s; } };
const arma = () => { act = -1; delete A.dataset.s; delete B.dataset.s; };
const dibuja = () => {
  if (!tela || $('p-4').hidden || !P.clientWidth) return;
  const p = Math.max(0, Math.min(M.length - 1, P.scrollLeft / ancho())), i = Math.floor(p + .01), f = Math.max(0, p - i);
  pon(A, i); if (i + 1 < M.length && f) pon(B, i + 1);
  B.style.clipPath = `inset(0 0 0 ${100 - f * 100}%)`; $('p-raya').style.left = 100 - f * 100 + '%'; $('p-raya').style.opacity = f > .01 && f < .99 ? 1 : 0;
  const n = Math.round(p); if (n !== act) elige(n);
};
const elige = n => {
  act = n; const m = M[n], ya = lista(m); avisa(4, '');
  $('p-nombre').textContent = m.nombre; $('p-precio').textContent = m.precio == null ? '' : soles(m.precio); $('p-num').textContent = `N.º ${m.id}, ${n + 1} de ${M.length}`;
  A.alt = ya ? `Tu foto con la camisa ${m.nombre.toLowerCase()}` : `Camisa ${m.nombre.toLowerCase()}, todavía sin probar`;
  $('p-ant').disabled = !n; $('p-sig').disabled = n === M.length - 1; $('p-pide').hidden = !!ya; if (!ocupado) $('p-pide').textContent = 'Probármela';
  T.querySelector('[aria-current]')?.removeAttribute('aria-current'); const b = T.children[n]; b.setAttribute('aria-current', 'true');
  T.scrollTo({ left: b.offsetLeft - T.clientWidth / 2 + 31, top: b.offsetTop - T.clientHeight / 2 + 40, behavior: 'smooth' });
  setTimeout(() => { if (act === n && tela) for (const k of [n + 1, n - 1]) if (M[k] && facil(M[k])) src(k); }, 90);
};
// Movimiento propio: el suave del navegador tarda un segundo y a veces ignora el toque.
let meta = -1, cuadro;
const quieta = () => { cancelAnimationFrame(cuadro); meta = -1; P.style.scrollSnapType = ''; };
const ve = (i, s) => {
  quieta();
  if (!s || matchMedia('(prefers-reduced-motion:reduce)').matches) { P.scrollTo({ left: i * ancho(), behavior: 'instant' }); return dibuja(); }
  meta = i; P.style.scrollSnapType = 'none'; const de = P.scrollLeft, t0 = performance.now();
  const paso = t => { const k = Math.max(0, Math.min(1, (t - t0) / 320)); P.scrollLeft = de + (i * ancho() - de) * (1 - (1 - k) ** 3); if (k < 1) cuadro = requestAnimationFrame(paso); else { quieta(); P.scrollTo({ left: i * ancho(), behavior: 'instant' }); dibuja(); } };
  cuadro = requestAnimationFrame(paso);
};
const mueve = d => { const i = (meta < 0 ? act : meta) + d; if (M[i]) ve(i, 1); };
P.addEventListener('pointerdown', quieta);
let ocupado = false;
const prueba = async () => { // una camisa a rayas, a cuadros o de manga corta: su propia imagen
  if (ocupado) return; const m = M[act], yo = turno; if (!m || lista(m)) return;
  ocupado = true; control = new AbortController(); $('p-pide').textContent = 'Poniéndotela, cerca de un minuto…'; $('p-pide').disabled = true; avisa(4, '');
  try {
    const [g, k] = await Promise.all([genera(m.id, control.signal).then(TELA.lee), TELA.lee(foto(m.id)).catch(() => null)]); if (yo !== turno) return;
    const recta = TELA.conserva(original, g, tela.nucleo);
    hechas[m.id] = TELA.url(k ? TELA.iguala(recta, tela, k, m.manga === 'corta') : recta); mide('probador_una', { modelo: m.id });
  } catch (e) { if (yo === turno && M[act] === m) avisa(4, motivo(e)); }
  finally { ocupado = false; $('p-pide').disabled = false; $('p-pide').textContent = 'Probármela'; if (yo === turno && M[act] === m && hechas[m.id]) { $('p-pide').hidden = true; delete A.dataset.s; act = -1; dibuja(); } }
};
$('p-pide').onclick = prueba;
P.addEventListener('scroll', dibuja, { passive: true });
T.onclick = e => { const b = e.target.closest('[data-i]'); if (b) ve(+b.dataset.i); };
$('p-ant').onclick = () => mueve(-1); $('p-sig').onclick = () => mueve(1);
$('probador').addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !$('p-4').hidden) { e.preventDefault(); mueve(d); } });
new ResizeObserver(() => { if (act >= 0) ve(act); }).observe(P);
$('p-quiero').onclick = () => { const m = M[act]; mide('probador_quiero', { modelo: m.id }); cierra(); window.abreFicha(m.id, true); };
$('p-cerrar').onclick = cierra; $('probador').addEventListener('cancel', para);
$('f-probar').onclick = () => abre($('ficha').dataset.m);

if (C.probador === 'demo') {
  $('p-demo').innerHTML = `<p><b>Fotos de prueba</b></p><div class="vis">${DEMO.map(d => `<button type="button" data-d="${d.id}">${d.nombre}</button>`).join('')}</div>`;
  $('p-demo').onclick = e => { const b = e.target.closest('[data-d]'); if (b) carga(`/camisas/demo/${b.dataset.d}.jpg`, b.dataset.d); };
}
}
