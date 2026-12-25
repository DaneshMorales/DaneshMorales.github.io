"""Genera src/contenido/mundo-geometria.mjs: el mapa del mundo hecho de puntos y el lugar de cada país.

Fuente de las costas: World Data Bank II (CIA, dominio público), en la versión que trae el paquete pst-geo de
TeX Live. No descarga nada; necesita numpy. Uso:  python3 scripts/figuras/mundo.py
Proyección Equal Earth, que respeta las áreas, con el meridiano 85° O en el centro. Así Panamá queda en medio y
el corte cae en Asia, a 95° E, donde separa pocos países. No dibuja fronteras.
"""
import math, re, subprocess, zlib
from pathlib import Path
import numpy as np

CENTRO, NORTE, SUR = -85, 79, -56.5
PASO = 6.2  # separación de los puntos, en unidades de un mapa de 1000 de ancho

# Centro aproximado de cada país o territorio (latitud, longitud). Es el lugar de su círculo.
PAISES = {
    'AE': (23.8, 54.3), 'AM': (40.2, 44.9), 'AO': (-12.3, 17.6), 'AR': (-34.5, -65), 'AT': (47.5, 14.2), 'AU': (-25, 134), 'AZ': (40.4, 47.7),
    'BA': (44.2, 17.8), 'BD': (23.8, 90.2), 'BE': (50.7, 4.6), 'BG': (42.7, 25.3), 'BH': (26.05, 50.55), 'BI': (-3.4, 29.9), 'BJ': (9.4, 2.3),
    'BN': (4.5, 114.7), 'BR': (-10.5, -52.5), 'BW': (-22.2, 24), 'BY': (53.5, 28), 'CA': (55, -102), 'CH': (46.8, 8.2), 'CL': (-33.5, -71),
    'CM': (5.5, 12.5), 'CN': (35.5, 104.5), 'CO': (3.9, -73.1), 'CR': (9.9, -84.1), 'CU': (21.6, -78.9), 'CY': (35, 33.2), 'CZ': (49.8, 15.4),
    'DE': (51, 10.3), 'DK': (56, 9.4), 'DZ': (28.5, 2.6), 'EC': (-1.4, -78.4), 'EE': (58.7, 25.6), 'EG': (26.8, 30), 'ES': (40.2, -3.7),
    'ET': (9, 39.5), 'FI': (63.5, 26), 'FJ': (-17.8, 178), 'FR': (46.7, 2.4), 'GB': (53.2, -1.6), 'GE': (42.1, 43.5), 'GH': (7.8, -1.1),
    'GM': (13.45, -15.4), 'GR': (39.4, 22.3), 'GT': (15.6, -90.4), 'HK': (22.35, 114.15), 'HN': (14.8, -86.6), 'HR': (45.4, 16.2), 'HU': (47.2, 19.4),
    'ID': (-2.5, 120.5), 'IE': (53.2, -8), 'IL': (31.4, 35), 'IN': (22.8, 79), 'IQ': (33, 43.7), 'IR': (32.5, 54.3), 'IS': (64.9, -18.6),
    'IT': (42.8, 12.6), 'JM': (18.1, -77.3), 'JO': (31.2, 36.6), 'JP': (36.3, 138.4), 'KE': (0.4, 37.9), 'KH': (12.6, 104.9), 'KP': (40, 127),
    'KR': (36.4, 127.9), 'KW': (29.3, 47.6), 'KZ': (48, 67), 'LA': (19, 102.6), 'LB': (33.9, 35.8), 'LI': (47.15, 9.55), 'LK': (7.7, 80.7),
    'LR': (6.5, -9.3), 'LT': (55.3, 23.9), 'LU': (49.75, 6.15), 'LV': (56.9, 25), 'LY': (27, 17.5), 'MA': (32, -6.3), 'MD': (47.2, 28.6),
    'ME': (42.8, 19.3), 'MG': (-19.4, 46.7), 'MK': (41.6, 21.7), 'MN': (46.8, 103), 'MO': (22.17, 113.55), 'MT': (35.9, 14.4), 'MU': (-20.25, 57.55),
    'MV': (3.7, 73.3), 'MX': (24, -102.5), 'MY': (3.9, 102), 'MZ': (-17.5, 35.8), 'NA': (-22, 17.2), 'NG': (9.5, 8), 'NL': (52.2, 5.5),
    'NO': (61.5, 9.5), 'NP': (28.2, 83.9), 'NZ': (-41.5, 173), 'OM': (21, 57), 'PA': (8.6, -80.1), 'PE': (-9.5, -75), 'PH': (12.5, 122.5),
    'PK': (30, 69.5), 'PL': (52, 19.3), 'PR': (18.2, -66.4), 'PT': (39.6, -8.2), 'PY': (-23.3, -58.2), 'QA': (25.3, 51.2), 'RE': (-21.1, 55.5),
    'RO': (45.9, 25), 'RS': (44.2, 20.8), 'RU': (58.5, 50), 'RW': (-2, 29.9), 'SA': (24, 45), 'SD': (15.5, 30), 'SE': (61.5, 15),
    'SG': (1.35, 103.8), 'SI': (46.1, 14.8), 'SK': (48.7, 19.6), 'SL': (8.5, -11.8), 'SN': (14.4, -14.5), 'SY': (35, 38.4), 'TG': (8.6, 1),
    'TH': (15.5, 101), 'TJ': (38.8, 71), 'TN': (34.5, 9.5), 'TR': (39, 35), 'TT': (10.4, -61.3), 'TW': (23.8, 121), 'TZ': (-6.3, 34.8),
    'UA': (49, 31.5), 'UG': (1.3, 32.3), 'US': (39.5, -98.5), 'UY': (-32.8, -56), 'UZ': (41.5, 64), 'VE': (7.5, -66), 'VN': (16, 107.8),
    'YE': (15.6, 47.5), 'ZA': (-29, 24.5), 'ZM': (-13.5, 27.8), 'ZW': (-19, 29.8),
}

DATOS = Path(subprocess.run(['kpsewhich', '-var-value=TEXMFDIST'], capture_output=True, text=True).stdout.strip()) / 'tex/generic/pst-geo/data'


def leer(nombre):
    """Descomprime un archivo de pst-geo (zlib con predictor PNG) y devuelve sus polilíneas (lon, lat)."""
    b = (DATOS / nombre).read_bytes()
    m = re.search(rb'/Columns (\d+)>>/FlateDecode filter cvx exec\s*?\n', b)
    c, bruto = int(m.group(1)), zlib.decompressobj().decompress(b[m.end():])
    prev, t = bytearray(c), bytearray()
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
        t += cur
        prev = cur + bytearray(c - len(cur))
    lineas, linea = [], []
    for x, y, cierra in re.findall(r'\[\s*(-?\d*\.?\d+)\s+(-?\d*\.?\d+)\s*\]|(\])', t.decode('latin1')):
        if x:
            linea.append((float(x), float(y)))
        elif linea:
            lineas.append(linea)
            linea = []
    return lineas


# --- Tierra o mar, en una rejilla de un cuarto de grado -------------------------------------
G = 0.25
ANCHO, ALTO = int(360 / G), int(180 / G)


def rellenar(lineas):
    s = np.array([(*a, *b) for l in lineas for a, b in zip(l, l[1:]) if abs(a[0] - b[0]) < 180])
    s = np.vstack([s, s - [360, 0, 360, 0], s + [360, 0, 360, 0]])  # lo que pasa de los 180° sigue por el otro lado
    m, xs = np.zeros((ALTO, ANCHO), bool), -180 + (np.arange(ANCHO) + 0.5) * G
    for j in range(ALTO):
        y = 90 - (j + 0.5) * G + 1e-5
        q = s[(s[:, 1] > y) != (s[:, 3] > y)]
        x = np.sort(q[:, 0] + (y - q[:, 1]) / (q[:, 3] - q[:, 1]) * (q[:, 2] - q[:, 0]))
        m[j] = np.searchsorted(x, xs) % 2 == 1
    return m


tierra = rellenar(leer('pcoast.dat') + leer('pisland.dat')) & ~rellenar(leer('plake.dat'))

# --- Proyección Equal Earth (Šavrič, Patterson y Jenny, 2018) ----------------------------------
A1, A2, A3, A4, M = 1.340264, -0.081106, 0.000893, 0.003796, math.sqrt(3) / 2
eje_y = lambda t: t * (A1 + A2 * t**2 + A3 * t**6 + A4 * t**8)
derivada = lambda t: A1 + 3 * A2 * t**2 + 7 * A3 * t**6 + 9 * A4 * t**8


def proyectar(lat, lon):
    t = math.asin(M * math.sin(math.radians(lat)))
    return math.radians((lon - CENTRO + 180) % 360 - 180) * math.cos(t) / (M * derivada(t)), eje_y(t)


def invertir(x, y):
    t = y / A1
    for _ in range(12):
        t -= (eje_y(t) - y) / derivada(t)
    s, l = math.sin(t) / M, M * x * derivada(t) / math.cos(t)
    return None if abs(s) > 1 or abs(l) > math.pi else (math.degrees(math.asin(s)), (math.degrees(l) + CENTRO + 180) % 360 - 180)


ESC = 1000 / (2 * proyectar(0, CENTRO + 179.999)[0])
ARRIBA, ABAJO = proyectar(NORTE, CENTRO)[1], proyectar(SUR, CENTRO)[1]
alto = round((ARRIBA - ABAJO) * ESC)


def es_tierra(x, y):
    q = invertir((x - 500) / ESC, ARRIBA - y / ESC)
    return q is not None and q[0] > SUR and tierra[int((90 - q[0]) / G), int((q[1] + 180) / G) % ANCHO]


# Red de puntos en diagonal, como la del mapa de Panamá. Hay punto donde al menos el 44 % de su celda es tierra.
# Cada tramo seguido de puntos es una sola línea: los dibuja el guionado de la línea, `stroke-dasharray`.
num = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
trazo, puntos = '', 0
for j in range(int(alto / PASO) + 1):
    y, inicio, n = (j + 0.5) * PASO, None, 0
    for i in range(j % 2, int(1000 / PASO) + 4, 2):
        x = (i + 0.5) * PASO
        hay = sum(es_tierra(x + a * PASO, y + b * PASO) for a in (-0.35, 0, 0.35) for b in (-0.35, 0, 0.35)) >= 4
        if hay:
            inicio, n = (x if n == 0 else inicio), n + 1
        elif n:
            trazo += f'M{num(inicio)} {num(y)}h{num((n - 1) * 2 * PASO + 0.1)}'
            puntos, n = puntos + n, 0

lugares = {p: ((lambda q: (500 + q[0] * ESC, (ARRIBA - q[1]) * ESC))(proyectar(*c))) for p, c in PAISES.items()}
js = f'''// Generado por scripts/figuras/mundo.py. No editar a mano.
// Costas: World Data Bank II (CIA, dominio público). Proyección Equal Earth, centrada en 85° O.
export const alto = {alto};
export const paso = {PASO};
// Puntos de tierra. Cada tramo se dibuja con stroke-dasharray="0 {num(2 * PASO)}" y puntas redondas.
export const tierra = '{trazo}';
// Lugar del círculo de cada país o territorio, por código ISO.
export const lugares = {{
{chr(10).join(f"  {p}: [{num(x)}, {num(y)}]," for p, (x, y) in sorted(lugares.items()))}
}};
'''
salida = Path(__file__).resolve().parents[2] / 'src/contenido/mundo-geometria.mjs'
salida.write_text(js, encoding='utf-8')
print(salida.name, len(js), 'bytes;', puntos, 'puntos de tierra,', trazo.count('M'), 'tramos, alto', alto, ', Panamá en', [round(v) for v in lugares['PA']])
