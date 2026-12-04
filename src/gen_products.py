import hashlib
# python gen_products.py <siteDir> — генерує картки продукції p/<id>/ , список p/ , QR-коди p/qr/
import os, sys, html, importlib.util
import segno

d = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('products', os.path.join(d, 'products.py'))
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
P = m.PRODUCTS
out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
BASE = 'https://fisheverydaybot-cmd.github.io/dovidnyk/p/'
e = html.escape

CSS = """*{box-sizing:border-box}body{margin:0;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1d2730;background:#f4f7f8}
header{background:#0b5d7a;color:#fff;padding:14px 16px}header a{color:#fff;text-decoration:none;font-weight:700;font-size:19px}header small{display:block;opacity:.8;font-size:13px}
main{max-width:680px;margin:0 auto;padding:16px 14px 50px}
h1{font-size:26px;line-height:1.25;margin:4px 0 2px}h2{font-size:15px;text-transform:uppercase;letter-spacing:.04em;color:#5b6873;margin:18px 0 6px}.lat{color:#5b6873;font-style:italic;margin:0 0 14px}
.card{background:#fff;border:1px solid #d7dee3;border-radius:14px;padding:4px 16px;margin-bottom:12px}
.row{padding:12px 0;border-bottom:1px solid #edf1f3}.row:last-child{border-bottom:0}
.k{font-size:13px;text-transform:uppercase;letter-spacing:.04em;color:#0b5d7a;font-weight:700;margin-bottom:2px}
table{border-collapse:collapse;width:100%}td{padding:6px 0;border-bottom:1px solid #edf1f3}td:last-child{text-align:right;font-weight:600}
.note{font-size:13px;color:#5b6873}.ph{margin:12px 0}.ph img{width:100%;height:auto;border-radius:14px;display:block;background:#dde5e9}.ph figcaption{font-size:13px;color:#5b6873;margin-top:4px}.pp{margin:4px 0 10px;text-align:center}.pp img{max-width:100%;width:320px;height:auto;border-radius:12px;display:inline-block;background:#dde5e9}.pp figcaption{font-size:13px;color:#5b6873;margin-top:4px}.dt{margin-bottom:14px;border-top:2px solid #0b5d7a44}.dm{margin:2px 0 6px;font-size:14px;color:#5b6873}.bt{margin:12px 0 2px;font-weight:700;color:#0b5d7a}.docbtn{display:block;margin:10px 0 2px;padding:11px 14px;background:#0b5d7a;color:#fff;font-weight:700;text-decoration:none;border-radius:12px;text-align:center}.alg{background:#fff4dc;border-radius:10px;padding:10px 12px}
ul.list{list-style:none;padding:0}ul.list a{display:block;background:#fff;border:1px solid #d7dee3;border-radius:12px;padding:13px 14px;margin-bottom:8px;color:#1d2730;text-decoration:none;font-weight:600}
ul.list small{display:block;font-weight:400;color:#5b6873}
.sheet{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.lbl{border:1px dashed #999;border-radius:6px;padding:3mm;text-align:center;break-inside:avoid;background:#fff}
.lbl img{width:28mm;height:28mm}.lbl div{font-size:9pt;font-weight:700;line-height:1.2}.lbl small{font-size:7pt;color:#444}
.btn{background:#0b5d7a;color:#fff;border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:600;cursor:pointer}
@media print{header,.noprint{display:none}body{background:#fff}main{max-width:none;padding:0}@page{size:A4;margin:10mm}}"""

def page(title, body, back=True):
    return f"""<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)} · Риба Щодня</title><meta name="theme-color" content="#0b5d7a"><style>{CSS}</style></head><body>
<header><a href="{'../' if back else './'}">🐟 Риба Щодня</a><small>Про нашу продукцію</small></header><main>{body}</main></body></html>"""

SMOKE = {
 'hot': '<div><b>Гаряче копчення</b>: дим 80–140 °C, кілька годин. Білок зварюється, тому мʼясо мʼяке, соковите, легко відходить від кістки. Продукт швидкопсувний: зберігайте в холодильнику від −2 до +2 °C і зʼїжте якнайшвидше (строк — на етикетці).</div><p class="note">Для порівняння: холодне копчення — дим до 40 °C протягом кількох діб, мʼясо щільне й пружне, зберігається довше.</p>',
 'cold': '<div><b>Холодне копчення</b>: дим не вище +30 °C, кілька діб. Риба не вариться, а повільно просочується димом і підсушується, тому мʼясо щільне, пружне, ріжеться тонкими шматочками. Зберігається довше, ніж гаряче копчення (строк — на етикетці).</div><p class="note">Для порівняння: гаряче копчення — дим 80–140 °C кілька годин, мʼясо мʼяке, строк зберігання — лише кілька діб.</p>'}

def row(k, v): return f'<div class="row"><div class="k">{e(k)}</div>{v}</div>'

FISH = m.FISH
for p in P:
    fi = FISH[p['fk']]
    p.setdefault('fish', fi['name']); p.setdefault('latin', fi['latin'])

def nutr_table(p):
    if p['nutr'] is None:
        return '<div>Дивіться на етикетці виробника.</div>'
    b, f, c, kcal = p['nutr']
    num = lambda x: str(x).replace('.', ',')
    t = (f'<table><tr><td>Енергетична цінність</td><td>{kcal} ккал / {round(kcal * 4.184)} кДж</td></tr>'
         f'<tr><td>Білки</td><td>{num(b)} г</td></tr><tr><td>Жири</td><td>{num(f)} г</td></tr>')
    if c is not None:
        t += f'<tr><td>Вуглеводи</td><td>{num(c)} г</td></tr>'
    note = ('На 100 г продукту, як на етикетці виробника.' if c is None
            else 'На 100 г продукту. Орієнтовні дані за довідковими таблицями.')
    return t + f'</table><p class="note">{note}</p>'

PCAP = {p['id']: p['prod_cap'] for p in P if p.get('prod_cap')}  # свій підпис фото (напр. свіжоморожена риба — це не «готовий продукт»)
def prod_photo(pid):
    # фото готового продукту: p/img/prod/<id продукту>.jpg, показується одразу під назвою
    for ext in ('jpg', 'jpeg', 'png', 'webp'):
        fn = f'{out}/p/img/prod/{pid}.{ext}'
        if os.path.exists(fn):
            v = hashlib.md5(open(fn, 'rb').read()).hexdigest()[:8]
            cap = e(PCAP.get(pid, 'Готовий продукт'))
            return f'<figure class="pp"><img src="../img/prod/{pid}.{ext}?v={v}" alt="{cap}" loading="lazy"><figcaption>{cap}</figcaption></figure>'
    return ''

# окреме фото сировини для конкретного продукту: p/img/syr/<id>.jpg, підпис — SYR_CAP[id]; інакше спільне фото риби
SYR_CAP = {'losos-file': 'Лосось охолоджений, стейк — сировина для філе, стейків і шматків',
           'losos-khrebty-khk': 'Хребти лосося (Норвегія) — сировина',
           'kruasan-losos': 'Круасани з лосося перед копченням — сировина',
           'midii-hk': 'Мідії очищені свіжоморожені — сировина для мідій гарячого копчення. Фото: Риба Щодня',
           'barabulka-khk': 'Барабулька ціла свіжоморожена (Сенегал) — сировина для барабульки холодного копчення. Фото: Риба Щодня'}

def _pp_md5(pid):
    for ext in ('jpg', 'jpeg', 'png', 'webp'):
        fn = f'{out}/p/img/prod/{pid}.{ext}'
        if os.path.exists(fn):
            return hashlib.md5(open(fn, 'rb').read()).hexdigest()
    return None

def photo(fk, pid=None):
    # фото сировини: покладіть p/img/<ключ риби>.jpg (ключі — FISH у products.py), підпис/автор — FISH[fk]['photo']
    cands = ([(f'syr/{pid}', SYR_CAP.get(pid))] if pid else []) + [(fk, None)]
    for name, cap in cands:
        for ext in ('jpg', 'jpeg', 'png', 'webp'):
            fn = f'{out}/p/img/{name}.{ext}'
            if os.path.exists(fn):
                cap = cap or FISH[fk].get('photo', FISH[fk]['name'] + ' — сировина')
                h = hashlib.md5(open(fn, 'rb').read()).hexdigest()
                if pid and h == _pp_md5(pid):
                    return ''  # те саме фото вже стоїть угорі як фото товару
                v = h[:8]  # щоб браузер не показував старе фото з кешу
                return f'<figure class="ph"><img src="../img/{name}.{ext}?v={v}" alt="{e(FISH[fk]["name"])}" loading="lazy"><figcaption>{e(cap)}</figcaption></figure>'
    return ''

os.makedirs(f'{out}/p/qr', exist_ok=True)
for p in P:
    fi = FISH[p['fk']]
    same = [o for o in P if o['fk'] == p['fk'] and o is not p]
    more = ('<ul class="list">' + ''.join(f'<li><a href="../{o["id"]}/">{e(o["name"])}</a></li>' for o in same) + '</ul>') if same else ''
    # порядок: продукт → про рибу (опис) → фото сировини (фото внизу, щоб не плутали з готовим продуктом)
    body = (f'<h1>{e(p["name"])}</h1><p class="lat">{e(fi["name"])} · {e(fi["latin"])}</p>'
            + prod_photo(p['id']) + '<h2>Про продукт</h2><div class="card">' +
            row('Що це', f'<div>{e(p["category"])}</div>') +
            (row('Звідки', f'<div>{e(p["origin"])}</div>') if p.get('origin') else '') +
            (row('Поточна партія (за документом постачальника)' if len(p['batches']) == 1 else 'Партії від різних постачальників (за документами)', ''.join(
                (f'<p class="bt">Постачальник {n + 1}</p>' if len(p['batches']) > 1 else '') + '<table>' + ''.join(f'<tr><td>{k}</td><td>{e(v)}</td></tr>' for k, v in zip(
                ('Виробник', 'Країна', 'Дата виробництва', 'Термін придатності'), bt[:4])) + '</table>'
                + ''.join(f'<a class="docbtn" href="../../yakist/v/{x}/?p={p["id"]}">📄 Документ про якість{f" {i + 1}" if len(bt[4]) > 1 else ""}</a>' for i, x in enumerate(bt[4]))
                for n, bt in enumerate(p['batches']))
                + (f'<table><tr><td>Район вилову</td><td>{e(p["area"])}</td></tr></table>' if p.get('area') else '')) if p.get('batches') else '') +
            (row('Декларація виробника (власне виробництво)', '<p class="dm">ТОВ «Фіш-Максимум Трейд», м. Полтава, вул. Героїв ОУН, 12</p>' + ''.join(
                '<table class="dt">' + ''.join(f'<tr><td>{k}</td><td>{e(v)}</td></tr>' for k, v in zip(
                ('Продукція', 'Сорт', 'Дата виготовлення', 'Умови зберігання', 'Термін реалізації', 'Нормативний документ'), it)) + '</table>'
                for it in p['decl'][1]) + f'<a class="docbtn" href="../../yakist/v/{p["decl"][0]}/?p={p["id"]}">📄 Декларація виробника</a>') if p.get('decl') else '') +
            row('Як виготовлено', f'<div>{e(p["method"])}</div>') +
            (row('Гаряче чи холодне копчення?', SMOKE[p['smoke']]) if p.get('smoke') else '') +
            row('Склад', f'<div>{e(p["composition"])}</div>') +
            row('Харчова цінність', nutr_table(p)) +
            row('Алергени', f'<div class="alg">{p["alg"]}</div>' if p.get('alg') else '<div class="alg">Містить <b>' + fi.get('allergen', 'рибу') + '</b>' + (' і <b>гірчицю</b>' if 'гірчиц' in p['composition'].lower() else '') + '.</div>') +
            row('Як подавати', f'<div>{e(p["serve"])}</div>') +
            f'</div><h2>{e(fi.get("about", "Про рибу"))}</h2><div class="card">' +
            row(fi.get('kind', 'Риба'), f'<div>{e(fi["name"])} <i>({e(fi["latin"])})</i></div>') +
            row('Родина', f'<div>{e(fi["family"])}</div>') +
            row('Де ловлять', f'<div>{e(fi["habitat"])}</div>') +
            row('Чим корисна', f'<div>{e(fi["value"])}</div>') +
            '</div>' + photo(p['fk'], p['id']) + (f'<h2>Що ще ми робимо з цієї риби</h2>{more}' if more else '') +
            '<p class="note">Виробник, дата виготовлення, номер партії, умови і строк зберігання вказані на етикетці товару.</p>')
    os.makedirs(f'{out}/p/{p["id"]}', exist_ok=True)
    open(f'{out}/p/{p["id"]}/index.html', 'w').write(page(p['name'], body))
    q = segno.make(BASE + p['id'] + '/', error='m')
    q.save(f'{out}/p/qr/{p["id"]}.svg', scale=4, border=2)
    q.save(f'{out}/p/qr/{p["id"]}.png', scale=12, border=2)

# список карток p/ : пошук + групи «за рибою» / «за обробкою» (для продавців без QR)
PROC = [('hk', 'Гарячого копчення', ['гарячого копч']), ('khk', 'Холодного копчення', ['холодного копч']),
        ('vyal', 'Вʼялена', ["в'ял", 'вял']), ('sol', 'Солона', ['сильносол', 'прян', 'солон', 'солоні', 'посол', 'солен']),
        ('mar', 'Маринована, в олії, у заливці', ['маринов', 'маринад', 'в олії', 'заливц', 'соус']),
        ('snek', 'Снеки з морепродуктів', []), ('svizh', 'Свіжоморожена риба і морепродукти', []), ('okhol', 'Охолоджена риба', []),
        ('sylno', 'Сильносолені напівфабрикати морожені', []), ('moroz', 'Напівфабрикати морожені', ['заморож', 'морожен']), ('inshe', 'Рулети, шинка, інше', [])]
PROC_ORDER = ['hk', 'khk', 'vyal', 'sol', 'mar', 'snek', 'svizh', 'okhol', 'sylno', 'moroz', 'inshe']
def proc(p):
    n = (p['name'] + ' ' + p['category']).lower().replace('ʼ', "'").replace('’', "'")
    if p['id'].endswith('-snek'): return 'snek'  # снеки постачальників (кальмар стружка тощо)
    if p['id'].endswith('-svizh'): return 'svizh'  # свіжоморожена продукція постачальників (не напівфабрикат цеху)
    if p['id'].endswith('-okhol'): return 'okhol'  # охолоджена риба постачальників
    if 'сильносол' in n or 'сильного посолу' in n: return 'sylno'  # сильносолені напівфабрикати морожені
    for k, _, words in PROC:
        if any(w in n for w in words): return k
    return 'inshe'
PNAME = {k: t for k, t, _ in PROC}

def li(p, sub):
    key = ' '.join([p['name'], FISH[p['fk']]['name'], FISH[p['fk']]['latin'], p['category']]).lower()
    return f'<li data-k="{e(key)}"><a href="{p["id"]}/">{e(p["name"])}<small>{e(sub)}</small></a></li>'

by_fish = {}
for p in P:
    by_fish.setdefault(p['fk'], []).append(p)
fish_keys = sorted(by_fish, key=lambda k: FISH[k]['name'].lower())
by_proc = {}
for p in P:
    by_proc.setdefault(proc(p), []).append(p)

def grp(title, items, gid=''): return f'<section class="g"{gid}><h2>{e(title)} <span class="cnt">{len(items)}</span></h2><ul class="list">' + ''.join(items) + '</ul></section>'
v_fish = ''.join(grp(FISH[k]['name'], [li(p, PNAME[proc(p)]) for p in by_fish[k]]) for k in fish_keys)
v_proc = ''.join(grp(PNAME[k], [li(p, FISH[p['fk']]['name']) for p in sorted(by_proc[k], key=lambda x: x['name'].lower())], f' id="g-{k}"')
                 for k in PROC_ORDER if k in by_proc)

LIST_CSS = """<style>.srch{width:100%;font:inherit;padding:12px 14px;border:1px solid #b9c7cf;border-radius:12px;background:#fff;margin:8px 0 10px}
.tabs{display:flex;gap:8px;margin-bottom:6px}.tabs button{flex:1;font:inherit;font-weight:600;padding:9px 10px;border-radius:10px;border:1px solid #b9c7cf;background:#fff;color:#0b5d7a;cursor:pointer}
.tabs button[aria-pressed=true]{background:#0b5d7a;color:#fff;border-color:#0b5d7a}.cnt{font-weight:400;color:#8a97a1}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}.chips a{font-size:14px;font-weight:600;padding:6px 11px;border-radius:999px;border:1px solid #b9c7cf;background:#fff;color:#0b5d7a;text-decoration:none}
.chips a.on{background:#0b5d7a;color:#fff;border-color:#0b5d7a}
.back{display:inline-block;margin:0 0 6px;color:#0b5d7a;font-weight:600;text-decoration:none}#none{display:none}</style>"""
LIST_JS = r"""<script>(function(){
var q=document.getElementById('q'),vs={fish:document.getElementById('v-fish'),proc:document.getElementById('v-proc')},none=document.getElementById('none'),cur='fish',only=null;
try{if(localStorage.getItem('cards-view')==='proc')cur='proc'}catch(x){}
function norm(s){return s.toLowerCase().replace(/[ʼ’'`]/g,"'").replace(/ё/g,'е')}
function apply(){var t=norm(q.value.trim()),ws=t.split(/\s+/).filter(Boolean),any=0;
 for(var k in vs){vs[k].hidden=(k!==cur);document.querySelector('[data-v='+k+']').setAttribute('aria-pressed',k===cur)}
 vs[cur].querySelectorAll('section.g').forEach(function(g){var n=0;g.querySelectorAll('li').forEach(function(l){var key=norm(l.getAttribute('data-k'));
  var ok=ws.every(function(w){var st=w.length>5?w.slice(0,w.length-2):w;return key.indexOf(st)>=0});l.hidden=!ok;if(ok)n++});if(only&&cur==='proc'&&g.id!=='g-'+only){g.hidden=true;return}g.hidden=!n;any+=n});
 none.style.display=any?'none':'block'}
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){only=null;if(/^#g=/.test(location.hash))history.replaceState(null,'',location.pathname);chipsOn();cur=b.getAttribute('data-v');try{localStorage.setItem('cards-view',cur)}catch(x){}apply()}});
q.addEventListener('input',apply);var m=location.hash.match(/^#q=(.*)$/);if(m){q.value=decodeURIComponent(m[1])}apply();
function chipsOn(){document.querySelectorAll('.chips a').forEach(function(a){var h=a.getAttribute('href');a.classList.toggle('on',only?h==='#g='+only:h==='#')})}
function grpGo(){var g=location.hash.match(/^#g=([a-z]+)$/);only=g?g[1]:null;chipsOn();if(!g){apply();return}
 cur='proc';q.value='';apply();window.scrollTo(0,0)}
window.addEventListener('hashchange',grpGo);grpGo();
})();</script>"""
lst = (LIST_CSS + '<a class="back noprint" href="../">← Довідник НАССР</a><h1>Картки риби</h1>'
       f'<p class="note">Опис кожного нашого продукту — як за QR-кодом на етикетці. {len(P)} карток. Знайдіть за назвою риби або способом обробки.</p>'
       '<div class="chips"><a href="#">Усі картки</a>' + ''.join(f'<a href="#g={k}">{e(PNAME[k])}</a>' for k in PROC_ORDER if k in by_proc) + '</div>'
       '<input id="q" class="srch" type="search" placeholder="Пошук: скумбрія, копчення, вʼялена…" autocomplete="off">'
       '<div class="tabs"><button type="button" data-v="fish">За рибою</button><button type="button" data-v="proc">За обробкою</button></div>'
       f'<div id="v-fish">{v_fish}</div><div id="v-proc" hidden>{v_proc}</div><p id="none">Нічого не знайдено. Спробуйте інше слово.</p>' + LIST_JS)
open(f'{out}/p/index.html', 'w').write(page('Картки риби', lst, back=False))

# короткий список карток для пошуку в головному довіднику (src/build.py вставляє його в app.js)
import json
open(f'{os.path.dirname(os.path.abspath(__file__))}/cards.json', 'w').write(json.dumps(
    [{'id': p['id'], 'n': p['name'], 'f': FISH[p['fk']]['name'], 'c': PNAME[proc(p)]} for p in P], ensure_ascii=False, indent=0))

sheet = ('<div class="noprint"><h1>QR-коди для етикеток</h1><p class="note">Для персоналу. Кожен код веде на картку товару. '
         'Окремий файл коду (PNG/SVG) — натисніть на назву.</p><p><button class="btn" onclick="print()">Друкувати аркуш</button></p></div><div class="sheet">' +
         ''.join(f'<div class="lbl"><img src="qr/{p["id"]}.svg" alt=""><div>{e(p["name"])}</div><small class="noprint"><a href="qr/{p["id"]}.png" download>PNG</a> · <a href="qr/{p["id"]}.svg" download>SVG</a></small></div>' for p in P) + '</div>')
open(f'{out}/p/qr.html', 'w').write(page('QR-коди для етикеток', sheet, back=False).replace('href="./">🐟', 'href="./">🐟'))
print('products', len(P))
