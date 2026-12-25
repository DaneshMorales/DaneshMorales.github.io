"""Genera src/contenido/mapa-geometria.mjs: el contorno de Panamá del mapa de portada.

Fuente: World Data Bank II (CIA, dominio público), en la versión que trae el paquete
pst-geo de TeX Live. No descarga nada. Uso:  python3 scripts/figuras/mapa.py
La proyección es equirrectangular, con x = (lon - LON0)·cos(8,45°)·ESC, y = (LAT0 - lat)·ESC.
"""
import json, math, re, subprocess, sys, zlib
from pathlib import Path

sys.setrecursionlimit(20000)
AQUI = Path(__file__).resolve().parent
LON0, LAT0 = -83.09, 9.68
K = math.cos(math.radians(8.45))
ESC = 1000 / ((-77.12 - LON0) * K)
DATOS = Path(subprocess.run(['kpsewhich', '-var-value=TEXMFDIST'], capture_output=True, text=True).stdout.strip()) / 'tex/generic/pst-geo/data'


def leer(nombre):
    """Descomprime un archivo de pst-geo (zlib con predictor PNG) y devuelve sus polilíneas (lon, lat)."""
    b = (DATOS / nombre).read_bytes()
    m = re.search(rb'/Columns (\d+)>>/FlateDecode filter cvx exec\s*?\n', b)
    c, bruto = int(m.group(1)), zlib.decompressobj().decompress(b[m.end():])
    prev, texto = bytearray(c), bytearray()
    for i in range(0, len(bruto), c + 1):
        fila = bruto[i:i + c + 1]
        if len(fila) < 2:
            break
        f, cur = fila[0], bytearray(fila[1:])
        for j in range(len(cur)):
            a, u, d = (cur[j - 1] if j else 0), prev[j], (prev[j - 1] if j else 0)
            p = a + u - d
            paeth = min((abs(p - a), 0, a), (abs(p - u), 1, u), (abs(p - d), 2, d))[2]
            cur[j] = (cur[j] + (0, a, u, (a + u) // 2, paeth)[f]) & 255
        texto += cur
        prev = cur + bytearray(c - len(cur))
    t = texto.decode('latin1')
    lineas = []
    for s in re.findall(r'\[([^\[\]]*)\]', t[t.index('['):]):
        n = [float(x) for x in re.findall(r'-?\d+\.\d+', s)]
        if len(n) >= 4:
            lineas.append([(n[i + 1], n[i]) for i in range(0, len(n) - 1, 2)])
    return lineas


def en_panama(p):
    return -83.6 <= p[0] <= -76.7 and 6.9 <= p[1] <= 10


cerca = lambda a, b: math.hypot(a[0] - b[0], a[1] - b[1])
P = lambda p: ((p[0] - LON0) * K * ESC, (LAT0 - p[1]) * ESC)


def simplificar(pts, eps):  # Douglas-Peucker
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    dx, dy = b[0] - a[0], b[1] - a[1]
    L = math.hypot(dx, dy)
    im, dm = 0, 0
    for i in range(1, len(pts) - 1):
        q = pts[i]
        d = abs(dy * (q[0] - a[0]) - dx * (q[1] - a[1])) / L if L > 1e-9 else cerca(q, a)
        if d > dm:
            im, dm = i, d
    return simplificar(pts[:im + 1], eps)[:-1] + simplificar(pts[im:], eps) if dm > eps else [a, b]


def anillo(pts, eps):
    q = [P(p) for p in pts]
    k = max(range(len(q)), key=lambda i: cerca(q[i], q[0]))
    return simplificar(q[:k + 1], eps)[:-1] + simplificar(q[k:], eps)


def trazo(pts):
    f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.').replace('-0.', '-.').replace('0.', '.') if abs(v) < 1 and v else ('%.1f' % v).rstrip('0').rstrip('.')
    r = lambda v: round(v, 1)
    x, y = r(pts[0][0]), r(pts[0][1])
    s = f'M{f(x)} {f(y)}'
    for p in pts[1:]:
        nx, ny = r(p[0]), r(p[1])
        dx, dy = r(nx - x), r(ny - y)
        if dx or dy:
            a, b = f(dx), f(dy)
            s += 'l' + a + (b if b.startswith('-') else ' ' + b)
            x, y = nx, ny
    return s + 'z'


area = lambda p: abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2


def contiene(r, x, y):
    c, j = False, len(r) - 1
    for i in range(len(r)):
        (xi, yi), (xj, yj) = r[i], r[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c


costa = [s for s in leer('southamerica-cil_II.dat') if any(map(en_panama, s))]
borde = [s for s in leer('southamerica-bdy_II.dat') if any(map(en_panama, s))]


def encadenar(inicio, piezas, tope):
    """Une polilíneas por sus extremos a partir de un punto."""
    linea, resto = [inicio], list(piezas)
    while resto and len(linea) < 60000:
        mejor = min(((cerca(linea[-1], s[e]), i, e) for i, s in enumerate(resto) for e in (0, -1)), default=None)
        if mejor is None or mejor[0] > 0.02:
            break
        s = resto.pop(mejor[1])
        linea += s if mejor[2] == 0 else s[::-1]
        if cerca(linea[-1], tope) < 0.02:
            break
    return linea


pto = lambda s, a, b: cerca(s[0], a) < 0.02 and cerca(s[-1], b) < 0.02 or cerca(s[0], b) < 0.02 and cerca(s[-1], a) < 0.02
# Tramos del contorno continental, identificados por sus extremos (lon, lat).
N = [(-77.889, 7.227), (-77.739, 8.128), (-78.977, 9.141), (-79.531, 8.933), (-79.603, 8.885), (-80.38, 7.999), (-81.215, 7.896),
     (-82.433, 8.351), (-82.896, 8.028), (-82.928, 9.062), (-82.834, 9.497), (-82.875, 9.556), (-82.562, 9.567), (-81.567, 8.837),
     (-80.034, 9.278), (-79.828, 9.375), (-78.027, 9.221), (-77.366, 8.676), (-77.889, 7.227)]
tierra, usados = [], []
for a, b in zip(N, N[1:]):
    s = max((s for s in costa + borde if pto(s, a, b)), key=len)
    usados.append(id(s))
    tierra += s if cerca(s[0], a) < cerca(s[-1], a) else s[::-1]
G = [(-79.953, 9.14), (-79.913, 9.099), (-79.831, 9.06), (-79.817, 9.047), (-79.818, 9.233), (-79.833, 9.318), (-79.953, 9.14)]
gatun = []
for a, b in zip(G, G[1:]):
    s = max((s for s in costa if pto(s, a, b)), key=len)
    usados.append(id(s))
    gatun += s if cerca(s[0], a) < cerca(s[-1], a) else s[::-1]

islas = []
for s in costa:
    if id(s) in usados or cerca(s[0], s[-1]) > 0.02:
        continue
    x, y = sum(p[0] for p in s) / len(s), sum(p[1] for p in s) / len(s)
    if -83 < x < -77.3 and not contiene(tierra, x, y):
        q = anillo(s, 0.5)
        if len(q) > 3 and area(q) > 2.2:
            islas.append(q)

T, L = anillo(tierra, 0.7), anillo(gatun, 0.55)
simple = simplificar(anillo(tierra, 6), 6)  # silueta mínima para el icono
alto = round(max(p[1] for p in T + [q for i in islas for q in i]))
js = f'''// Generado por scripts/figuras/mapa.py. No editar a mano.
// Contorno de Panamá: World Data Bank II (CIA, dominio público).
export const proyeccion = {{ lon0: {LON0}, lat0: {LAT0}, k: {K:.6f}, escala: {ESC:.4f} }};
export const alto = {alto};
export const tierra = '{trazo(T)}';
export const islas = '{''.join(trazo(i) for i in islas)}';
export const lagoGatun = '{trazo(L)}';
export const silueta = '{trazo(simple)}';
'''
salida = AQUI.parent.parent / 'src/contenido/mapa-geometria.mjs'
salida.write_text(js, encoding='utf-8')
print(salida.name, len(js), 'bytes;', len(T), 'puntos,', len(islas), 'islas, alto', alto, ', silueta', len(simple))
