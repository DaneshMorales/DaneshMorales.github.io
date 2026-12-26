// Un lienzo que escribe SVG. Entiende la parte de la API de <canvas> que usan las escenas de estatico/js/,
// así que la figura fija y la animada salen del mismo código: la fija es un instante de la otra.

const r1 = (n) => Math.round(n * 10) / 10 + 0; // + 0 convierte −0 en 0

export function lienzoSVG() {
  let d = '', guion = '', salida = '';
  const comunes = () => (c.globalAlpha < 1 ? ` opacity="${Math.round(c.globalAlpha * 100) / 100}"` : '');
  const c = {
    fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, lineCap: 'butt', lineJoin: 'miter', globalAlpha: 1, textAlign: 'start',
    beginPath() { d = ''; },
    closePath() { d += 'z'; },
    moveTo(x, y) { d += `M${r1(x)} ${r1(y)}`; },
    lineTo(x, y) { d += `${d ? 'L' : 'M'}${r1(x)} ${r1(y)}`; },
    rect(x, y, w, h) { d += `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}z`; },
    roundRect(x, y, w, h, r) {
      const a = (dx, dy) => `a${r1(r)} ${r1(r)} 0 0 1 ${r1(dx)} ${r1(dy)}`;
      d += `M${r1(x + r)} ${r1(y)}h${r1(w - 2 * r)}${a(r, r)}v${r1(h - 2 * r)}${a(-r, r)}h${r1(2 * r - w)}${a(-r, -r)}v${r1(2 * r - h)}${a(r, -r)}z`;
    },
    arc(x, y, r, desde, hasta, alReves = false) { c.ellipse(x, y, r, r, 0, desde, hasta, alReves); },
    // Sin giro de los ejes: las escenas no lo usan.
    ellipse(x, y, rx, ry, _, desde, hasta, alReves = false) {
      const total = alReves ? desde - hasta : hasta - desde, sentido = alReves ? 0 : 1;
      const en = (a) => `${r1(x + rx * Math.cos(a))} ${r1(y + ry * Math.sin(a))}`, arco = `A${r1(rx)} ${r1(ry)} 0`;
      d += `${d && !/z$/.test(d) ? 'L' : 'M'}${en(desde)}`;
      if (total >= 2 * Math.PI - 1e-6) d += `${arco} 1 ${sentido} ${en(desde + Math.PI)}${arco} 1 ${sentido} ${en(desde)}`;
      else d += `${arco} ${total > Math.PI ? 1 : 0} ${sentido} ${en(hasta)}`;
    },
    setLineDash(l) { guion = l.join(' '); },
    fill() { if (d) salida += `<path fill="${c.fillStyle}"${comunes()} d="${d}"/>`; },
    stroke() {
      if (!d) return;
      salida += `<path fill="none" stroke="${c.strokeStyle}" stroke-width="${r1(c.lineWidth)}"${c.lineCap === 'butt' ? '' : ` stroke-linecap="${c.lineCap}"`}`
        + `${c.lineJoin === 'miter' ? '' : ` stroke-linejoin="${c.lineJoin}"`}${guion ? ` stroke-dasharray="${guion}"` : ''}${comunes()} d="${d}"/>`;
    },
    // Muchos puntos iguales ocupan menos como un solo trazo de extremos redondos.
    puntos(xy, r) {
      let p = '';
      for (let i = 0; i < xy.length; i += 2) p += `M${r1(xy[i])} ${r1(xy[i + 1])}h0`;
      if (p) salida += `<path fill="none" stroke="${c.fillStyle}" stroke-width="${r1(2 * r)}" stroke-linecap="round"${comunes()} d="${p}"/>`;
    },
    // El tamaño y la letra los ponen los estilos, igual que en los rótulos fijos.
    texto(t, x, y, { clase, ancla = 'middle' }) {
      salida += `<text class="${clase}" x="${r1(x)}" y="${r1(y)}" text-anchor="${ancla}" fill="${c.fillStyle}"${comunes()}>${t}</text>`;
    },
  };
  return { ctx: c, svg: () => salida };
}
