# Документи точки (РРО): шифрує скани і створює src/tochky.json для довідника.
# Скани на публічному сайті лежать ТІЛЬКИ зашифрованими: AES-256-GCM, ключ = PBKDF2-SHA256(код точки).
#
# Запуск: python3 src/gen_tochky.py <папка зі сканами> <codes.json> [корінь сайту, типово .]
#   codes.json (НЕ комітити!): {"geroiv-oon": "482915", "zinkivska": "...", ...}
#   Скани: <магазин>--<оператор>--<документ>[--<підпис>].<jpg|png|pdf>
#     магазин: geroiv-oon | zinkivska | honchara | mazepy | kooperatyvna
#     оператор: tov | fop
#     документ: rro-posv | oplomb | podatok (витяг платника ЄП / ПДВ) | yedr (свідоцтво про реєстрацію / виписка з ЄДР)
#     підпис (необовʼязково): текст на кнопці, напр. «Каса 1»; «_» = пробіл
import json, os, sys, base64, hashlib, re, subprocess, tempfile, glob
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ITER = 150000
OPS = {  # оператор у файлі → назва в довіднику (як у SHOPS у src/app.js)
    'geroiv-oon': {'tov': 'ТОВ «ФІШ МАКСИМУМ ТРЕЙД»'},
    'zinkivska': {'fop': 'ФОП Пелих Оксана Сергіївна'},
    'honchara': {'tov': 'ТОВ «ФІШ МАКСИМУМ ТРЕЙД»', 'fop': 'ФОП Мирний Андрій Олександрович'},
    'mazepy': {'tov': 'ТОВ «ФІШ МАКСИМУМ ТРЕЙД»', 'fop': 'ФОП Коваленко Валентина Порфирівна'},
    'kooperatyvna': {'tov': 'ТОВ «ФІШ МАКСИМУМ ТРЕЙД»', 'fop': 'ФОП Анікеєва Наталя Миколаївна'},
}
DOCS = ['rro-posv', 'oplomb', 'podatok', 'yedr']
TYPES = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf'}

src, codes_path = sys.argv[1], sys.argv[2]
root = sys.argv[3] if len(sys.argv) > 3 else '.'
codes = json.load(open(codes_path))
out = os.path.join(root, 'tochky', 'd'); os.makedirs(out, exist_ok=True)
for f in os.listdir(out): os.remove(os.path.join(out, f))
b64 = lambda b: base64.b64encode(b).decode()
data = {'shops': {}, 'files': {}}
keys = {}
for shop, code in codes.items():
    assert shop in OPS, shop
    salt = os.urandom(16)
    key = hashlib.pbkdf2_hmac('sha256', str(code).strip().encode(), salt, ITER, 32)
    iv = os.urandom(12)
    data['shops'][shop] = {'salt': b64(salt), 'iter': ITER, 'check': b64(iv + AESGCM(key).encrypt(iv, b'ok', None))}
    keys[shop] = key
n = 0
for name in sorted(os.listdir(src)):
    base, ext = os.path.splitext(name); ext = ext.lower()
    m = re.fullmatch(r'([a-z-]+)--(tov|fop)--([a-z-]+)(?:--(.+))?', base)
    if not m or ext not in TYPES: print('пропущено:', name); continue
    shop, op, doc, label = m.groups()
    assert shop in keys, f'немає коду для {shop}'; assert op in OPS[shop], name; assert doc in DOCS, name
    # PDF → сторінки JPEG (у телефоні картинка відкривається надійніше, ніж PDF): pdftoppm + pillow
    path = os.path.join(src, name)
    if ext == '.pdf':
        tmp = tempfile.mkdtemp()
        subprocess.run(['pdftoppm', '-r', '150', '-jpeg', '-jpegopt', 'quality=80', path, os.path.join(tmp, 'p')], check=True)
        pages = [open(x, 'rb').read() for x in sorted(glob.glob(os.path.join(tmp, 'p*.jpg')))]
        typ = 'image/jpeg'
    else:
        pages = [open(path, 'rb').read()]; typ = TYPES[ext]
    fs = []
    for pg in pages:
        iv = os.urandom(12)
        fn = hashlib.sha256(os.urandom(16)).hexdigest()[:16] + '.bin'
        open(os.path.join(out, fn), 'wb').write(iv + AESGCM(keys[shop]).encrypt(iv, pg, None))
        fs.append('tochky/d/' + fn)
    k = f'{shop}|{OPS[shop][op]}|{doc}'
    data['files'].setdefault(k, []).append({'pages': fs, 'type': typ, 'label': (label or 'Скан').replace('_', ' ')})
    n += 1
json.dump(data, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tochky.json'), 'w'), ensure_ascii=False)
print('зашифровано сканів:', n)
