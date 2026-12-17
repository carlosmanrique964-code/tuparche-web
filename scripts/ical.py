"""Lee calendarios iCal y escribe ocupado.json con las noches ocupadas de cada apartamento:
{"id-del-apartamento": [["desde","hasta"], ...]} (ambas fechas inclusive).
Variable ICAL_URLS: entradas separadas por espacio o salto de línea, cada una "id=URL".
Una URL sin "id=" es del apartamento portovento."""
import json, os, re, sys, urllib.request
from datetime import date, timedelta

por_apto = {}
for entrada in os.environ.get('ICAL_URLS', '').split():
    apto, _, url = entrada.partition('=') if not entrada.startswith('http') else ('portovento', '', entrada)
    rangos = por_apto.setdefault(apto, [])
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 calendario-web'})
    txt = urllib.request.urlopen(req, timeout=60).read().decode('utf-8', 'replace')
    txt = re.sub(r'\r?\n[ \t]', '', txt)  # líneas plegadas
    for ev in re.findall(r'BEGIN:VEVENT(.*?)END:VEVENT', txt, re.S):
        a = re.search(r'^DTSTART[^:]*:(\d{8})', ev, re.M)
        b = re.search(r'^DTEND[^:]*:(\d{8})', ev, re.M)
        if not a:
            continue
        ini = date(int(a[1][:4]), int(a[1][4:6]), int(a[1][6:]))
        fin = date(int(b[1][:4]), int(b[1][4:6]), int(b[1][6:])) if b else ini + timedelta(days=1)
        if fin > ini:
            rangos.append([ini, fin - timedelta(days=1)])

if not any(por_apto.values()):
    print('Sin eventos: se deja el archivo como estaba'); sys.exit(0)
hoy = date.today() - timedelta(days=1)
salida = {}
for apto, rangos in por_apto.items():
    rangos.sort()
    unidos = []
    for a, b in rangos:
        if unidos and a <= unidos[-1][1] + timedelta(days=1):
            unidos[-1][1] = max(unidos[-1][1], b)
        else:
            unidos.append([a, b])
    salida[apto] = [[a.isoformat(), b.isoformat()] for a, b in unidos if b >= hoy]
    print(apto, len(salida[apto]), 'rangos ocupados')
with open('ocupado.json', 'w') as f:
    json.dump(salida, f, indent=1)
