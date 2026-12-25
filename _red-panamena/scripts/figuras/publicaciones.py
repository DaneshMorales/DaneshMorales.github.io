"""Genera src/contenido/publicaciones.mjs: artículos de computación e información cuántica por año y por país.

Fuente: OpenAlex (https://openalex.org), base abierta de publicaciones científicas. Cuenta los artículos de
revista que OpenAlex clasifica en uno de estos dos temas:
  T10682  Quantum Computing Algorithms and Architecture
  T10020  Quantum Information and Cryptography
Un artículo con autores de varios países cuenta una vez en cada uno, y una sola vez en el total.

Uso, para añadir un año cuando termine:  python3 scripts/figuras/publicaciones.py 2000 2026
Necesita conexión. Tarda alrededor de medio minuto. Después hay que revisar los textos que citan estas cifras.
"""
import json, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

DESDE, HASTA = (int(a) for a in sys.argv[1:3]) if len(sys.argv) > 2 else (2000, 2025)
API = 'https://api.openalex.org/works?'
REVISTAS = 'type:article,primary_location.source.type:journal'
TEMA = 'primary_topic.id:T10682|T10020,' + REVISTAS

# Errores de la base que se revisaron a mano. El único artículo de 2025 que asigna a Panamá
# (doi 10.53388/mdm202508017) es de un autor de la ULACIT de Costa Rica.
CORRECCIONES = {('PA', 2025): -1}


def pide(filtro, grupo):
    url = API + urllib.parse.urlencode({'filter': filtro, 'group_by': grupo, 'per-page': 200}, safe=':|,.')
    for intento in range(4):
        try:
            with urllib.request.urlopen(url, timeout=40) as r:
                return json.load(r)
        except OSError as e:
            error = e
            time.sleep(2 + 2 * intento)
    sys.exit(f'{url}\n{error}')


def anio(a):
    d = pide(f'{TEMA},publication_year:{a}', 'authorships.countries')
    return d['meta']['count'], {g['key'].split('/')[-1]: g['count'] for g in d['group_by'] if '/' in g['key']}


anios = range(DESDE, HASTA + 1)
with ThreadPoolExecutor(4) as grupo:
    porAnio = list(grupo.map(anio, anios))
for (pais, a), n in CORRECCIONES.items():
    if a in anios:
        porAnio[a - DESDE][1][pais] = porAnio[a - DESDE][1].get(pais, 0) + n
todas = {int(g['key']): g['count'] for g in pide(REVISTAS, 'publication_year')['group_by'] if g['key'].isdigit()}

codigos = sorted({p for _, g in porAnio for p in g}, key=lambda p: (-porAnio[-1][1].get(p, 0), p))
serie = lambda p: ' '.join(str(g.get(p, 0)) for _, g in porAnio)
js = f'''// Generado por scripts/figuras/publicaciones.py el {date.today()}. No editar a mano.
// Artículos de revista sobre computación e información cuántica, según OpenAlex (datos abiertos, CC0).
export const fecha = '{date.today()}';
export const consulta = '{API}{urllib.parse.urlencode({'filter': TEMA, 'group_by': 'publication_year'}, safe=':,.')}';
export const desde = {DESDE};
// Artículos de cada año, y artículos de todas las ciencias en las mismas revistas, para comparar.
export const articulos = {json.dumps([n for n, _ in porAnio])};
export const todas = {json.dumps([todas[a] for a in anios])};
// Artículos con algún autor en cada país o territorio (código ISO), un número por año.
export const paises = {{
{chr(10).join(f"  {p}: '{serie(p)}'," for p in codigos if any(g.get(p) for _, g in porAnio))}
}};
'''
salida = Path(__file__).resolve().parents[2] / 'src/contenido/publicaciones.mjs'
salida.write_text(js, encoding='utf-8')
print(salida.name, len(js), 'bytes;', {a: (n, sum(1 for v in g.values() if v > 0)) for a, (n, g) in zip(anios, porAnio)})
