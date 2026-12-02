# A kurzus felolvasása előre legyártva, Microsoft neurális hanggal (edge-tts, hu-HU-NoemiNeural).
#   pip install -U edge-tts
#   node tools/hang-dump.js > %TEMP%\kv-hang.json
#   python tools/hang.py %TEMP%\kv-hang.json
# Kimenet: hang/<lecke>/v<n>.mp3 (videó-jelenetek), hang/<lecke>/x<n>.mp3 (magyarázat-részek)
# és data/hang.js (KV.hang: szöveg-hash, hossz, szónkénti időzítés a karaoke-felirathoz).
# Csak azt gyártja újra, aminek a szövege változott (a hash alapján).
import asyncio, html, json, os, re, sys, time
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE, RATE, PAR = 'hu-HU-NoemiNeural', '+5%', 10
MAN = os.path.join(ROOT, 'data', 'hang.js')
PRE = '/* generálta: tools/hang.py */\nwindow.KV.hang = '


def sh(s):  # ugyanaz, mint az app.js-ben (sh)
    h = 5381
    for c in s:
        h = ((h * 33) ^ ord(c)) & 0xFFFFFFFF
    d, o = '0123456789abcdefghijklmnopqrstuvwxyz', ''
    while True:
        h, r = divmod(h, 36)
        o = d[r] + o
        if not h:
            return o


ABBR = [(r'\bpl\.', 'például'), (r'\bPl\.', 'Például'), (r'\bkb\.', 'körülbelül'), (r'\bKb\.', 'Körülbelül'), (r'\bún\.', 'úgynevezett'),
        (r'\bstb\.', 'és így tovább'), (r'\bill\.', 'illetve'), (r'\bvö\.', 'vesd össze'), (r'\bmax\.', 'maximum'), (r'\bmin\.', 'minimum'),
        (r'\bdb\b', 'darab'), (r'\bpl\b', 'például'), (r'%', ' százalék'), (r'≈', ' körülbelül '), (r'\s=\s', ', azaz '), (r'\s\+\s', ' és '),
        (r'[→⇒➜]', ', '), (r'[←·•|]', ', '), (r'[„”"“]', ''), (r'\(', ', '), (r'\)', ', ')]


def speak(txt):
    t = re.sub(r'<\s*br\s*/?>', '. ', txt)
    t = re.sub(r'</(p|li|h\d|div)>', '. ', t)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', t))
    for a, b in ABBR:
        t = re.sub(a, b, t)
    t = re.sub(r'\s+', ' ', t)
    t = re.sub(r'\s+([.,!?:;])', r'\1', t)
    t = re.sub(r'([.!?:;]),', r'\1', t)
    t = re.sub(r',\s*([.!?])', r'\1', t)
    t = re.sub(r'([.!?])(\s*[.!?])+', r'\1', t)
    t = re.sub(r',\s*,', ',', t)
    return t.strip(' ,')


def norm(w):
    return ''.join(c for c in w.lower() if c.isalnum())


def align(say, bounds):
    """a felirat szavaihoz (szóközzel tagolva, mint az app capHTML-je) kezdőidő a WordBoundary-k alapján"""
    toks = [norm(w) for w in say.split()]
    out, p = [None] * len(toks), 0
    for j, a in enumerate(toks):
        if not a:
            continue
        for q in range(p, min(len(bounds), p + 5)):
            b = bounds[q][1]
            if b and (a == b or (len(b) > 1 and (a.startswith(b) or b.startswith(a)))):
                out[j], p = bounds[q][0], q + 1
                break
    # a hiányzókat a szomszédok közé osztjuk el
    known = [j for j, x in enumerate(out) if x is not None]
    if not known:
        return []
    for j in range(len(out)):
        if out[j] is None:
            lo = max([k for k in known if k < j], default=None)
            hi = min([k for k in known if k > j], default=None)
            if lo is None:
                out[j] = 0.0
            elif hi is None:
                out[j] = out[lo] + 0.3 * (j - lo)
            else:
                out[j] = out[lo] + (out[hi] - out[lo]) * (j - lo) / (hi - lo)
    return [round(x, 2) for x in out]


async def make(text, path, words):
    for n in range(5):
        try:
            c = edge_tts.Communicate(speak(text), VOICE, rate=RATE, boundary='WordBoundary')
            audio, bounds = bytearray(), []
            async for ch in c.stream():
                if ch['type'] == 'audio':
                    audio += ch['data']
                elif ch['type'] == 'WordBoundary':
                    bounds.append((ch['offset'] / 1e7, norm(ch['text'])))
            if not audio:
                raise RuntimeError('üres hang')
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, 'wb') as f:
                f.write(audio)
            dur = round(len(audio) * 8 / 48000, 2)  # 48 kbit/s CBR mp3
            return dur, (align(text, bounds) if words else None)
        except Exception as e:  # hálózat / throttling: várunk és újra
            if n == 4:
                raise
            print('  újra', os.path.basename(path), type(e).__name__, e, flush=True)
            await asyncio.sleep(2 + n * 3)


def load():
    try:
        s = open(MAN, encoding='utf-8').read()
        return json.loads(s[len(PRE):].rstrip().rstrip(';'))
    except Exception:
        return {}


def save(man):
    with open(MAN, 'w', encoding='utf-8', newline='\n') as f:
        f.write(PRE + json.dumps(man, ensure_ascii=False, separators=(',', ':')) + ';\n')


async def main(src):
    data = json.load(open(src, encoding='utf-8'))
    old, man = load(), {}
    jobs = []
    for L in data:
        o = old.get(L['key'], {})
        e = man[L['key']] = {'v': [None] * len(L['v']), 'x': [None] * len(L['x'])}
        for kind in ('v', 'x'):
            for j, t in enumerate(L[kind]):
                h, p = sh(t), os.path.join(ROOT, 'hang', L['key'], f'{kind}{j}.mp3')
                prev = (o.get(kind) or [])[j] if j < len(o.get(kind) or []) else None
                if prev and prev[0] == h and os.path.exists(p):
                    e[kind][j] = prev
                else:
                    jobs.append((kind, L['key'], j, t, h, p))
    jobs.sort(key=lambda x: x[0] == 'x')  # előbb a videók (a Kettes-út elöl), aztán a magyarázatok
    print(f'{len(jobs)} klip kell, {VOICE} {RATE}', flush=True)
    sem, done, t0 = asyncio.Semaphore(PAR), [0], time.time()

    async def one(kind, key, j, t, h, p):
        async with sem:
            dur, ws = await make(t, p, kind == 'v')
            man[key][kind][j] = [h, dur, ws] if kind == 'v' else [h, dur]
            done[0] += 1
            if done[0] % 25 == 0 or done[0] == len(jobs):
                print(f'  {done[0]} / {len(jobs)}  ({time.time() - t0:.0f} s)', flush=True)
                save(clean(man))

    await asyncio.gather(*(one(*x) for x in jobs))
    save(clean(man))
    n = sum(1 for k in man.values() for kind in ('v', 'x') for x in k[kind] if x)
    print('kész:', n, 'klip,', f'{time.time() - t0:.0f} s')


def clean(man):  # a félkész leckéknél a hiányzó klipek null-ok maradnak: az app ott a böngésző felolvasójára vált
    return {k: v for k, v in man.items() if any(v['v']) or any(v['x'])}


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1]))
