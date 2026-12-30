// Un código QR para una dirección corta: modo de bytes, corrección M, versiones 1 a 6 (hasta 106 letras).
//   qr(texto)   filas de 0 y 1
//   qrSVG(texto)   el mismo código, como un solo trazo

const EXP = [], LOG = [];
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x = x << 1 ^ (x > 127 ? 0x11d : 0); }
const por = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
const generador = (n) => { let g = [1]; for (let i = 0; i < n; i++) g = [...g, 0].map((c, j) => c ^ por(g[j - 1] ?? 0, EXP[i])); return g; };
const resto = (datos, n) => { const g = generador(n), r = [...datos, ...Array(n).fill(0)]; datos.forEach((_, i) => { const c = r[i]; g.forEach((k, j) => { r[i + j] ^= por(k, c); }); }); return r.slice(datos.length); };

// Por versión: bloques, bytes de datos y bytes de corrección de cada bloque
const M = [null, [1, 16, 10], [1, 28, 16], [1, 44, 26], [2, 32, 18], [2, 43, 24], [4, 27, 16]];
const MASCARAS = [(f, c) => (f + c) % 2, (f) => f % 2, (f, c) => c % 3, (f, c) => (f + c) % 3, (f, c) => ((f >> 1) + Math.floor(c / 3)) % 2,
  (f, c) => f * c % 2 + f * c % 3, (f, c) => (f * c % 2 + f * c % 3) % 2, (f, c) => ((f + c) % 2 + f * c % 3) % 2];

export function qr(texto) {
  const bytes = [...new TextEncoder().encode(texto)], v = M.findIndex((m) => m && m[0] * m[1] >= bytes.length + 2);
  if (v < 0) throw new Error('La dirección es demasiado larga para este código QR.');
  const [bloques, porBloque, correccion] = M[v], n = 17 + 4 * v, cabe = bloques * porBloque;

  let bits = `0100${bytes.length.toString(2).padStart(8, '0')}${bytes.map((b) => b.toString(2).padStart(8, '0')).join('')}`;
  bits = `${bits}0000`.slice(0, cabe * 8);
  bits = bits.padEnd(Math.ceil(bits.length / 8) * 8, '0');
  const datos = bits.match(/.{8}/g).map((b) => parseInt(b, 2));
  for (let i = 0; datos.length < cabe; i++) datos.push(i % 2 ? 0x11 : 0xec);
  const partes = Array.from({ length: bloques }, (_, i) => datos.slice(i * porBloque, (i + 1) * porBloque)), sumas = partes.map((p) => resto(p, correccion));
  const cadena = [partes, sumas].flatMap((l) => l[0].flatMap((_, i) => l.map((b) => b[i]))).map((b) => b.toString(2).padStart(8, '0')).join('');

  // Lo fijo: las tres esquinas, el cuadro de alineación, las líneas de puntos y el sitio de la información de formato
  const base = Array.from({ length: n }, () => Array(n).fill(null));
  const cuadro = (f, c, r) => { for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (base[f + i]?.[c + j] !== undefined) { const d = Math.max(Math.abs(i), Math.abs(j)); base[f + i][c + j] = r === 2 ? Number(d !== 1) : Number(d !== 2 && d !== 4); } };
  for (const [f, c] of [[3, 3], [3, n - 4], [n - 4, 3]]) cuadro(f, c, 4);
  if (v > 1) cuadro(n - 7, n - 7, 2);
  for (let i = 8; i < n - 8; i++) base[6][i] = base[i][6] = Number(i % 2 === 0);
  const formato = [[], []];
  for (let i = 0; i < 15; i++) {
    formato[0].push(i < 6 ? [i, 8] : i < 8 ? [i + 1, 8] : i === 8 ? [8, 7] : [8, 14 - i]);
    formato[1].push(i < 8 ? [8, n - 1 - i] : [n - 15 + i, 8]);
  }
  formato.flat().forEach(([f, c]) => { base[f][c] = 0; });
  base[n - 8][8] = 1;

  const llenar = (mascara) => {
    const q = base.map((f) => [...f]);
    let k = 0;
    for (let c = n - 1, sube = true; c > 0; c -= 2, sube = !sube) {
      if (c === 6) c = 5;
      for (let i = 0; i < n; i++) for (const cc of [c, c - 1]) {
        const f = sube ? n - 1 - i : i;
        if (base[f][cc] === null) q[f][cc] = Number(cadena[k++] ?? 0) ^ Number(MASCARAS[mascara](f, cc) === 0);
      }
    }
    let r = mascara; // 00 = corrección M
    for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9 ? 0x537 : 0);
    const info = (mascara << 10 | r) ^ 0x5412;
    formato.forEach((l) => l.forEach(([f, c], i) => { q[f][c] = info >> i & 1; }));
    return q;
  };
  // La máscara que deja menos manchas y menos dibujos que se confundan con las esquinas
  const multa = (q) => {
    let total = 0, negros = 0;
    for (const filas of [q, q[0].map((_, c) => q.map((f) => f[c]))]) for (const fila of filas) {
      const s = fila.join('');
      for (const [m] of s.matchAll(/0{5,}|1{5,}/g)) total += m.length - 2;
      total += 40 * [...s.matchAll(/(?=10111010000|00001011101)/g)].length;
    }
    q.forEach((f, i) => f.forEach((b, j) => { negros += b; if (i && j && b === f[j - 1] && b === q[i - 1][j] && b === q[i - 1][j - 1]) total += 3; }));
    return total + 10 * Math.floor(Math.abs(negros / n / n * 20 - 10));
  };
  return MASCARAS.map((_, i) => llenar(i)).reduce((a, b) => (multa(b) < multa(a) ? b : a));
}

export function qrSVG(texto) {
  const q = qr(texto), n = q.length;
  const trazo = q.map((f, y) => [...f.join('').matchAll(/1+/g)].map((m) => `M${m.index + 4} ${y + 4.5}h${m[0].length}`).join('')).join('');
  return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path stroke="#0b1a40" d="${trazo}"/></svg>`;
}
