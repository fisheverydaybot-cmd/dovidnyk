# python3 src/gen_yakist.py <siteDir> — сторінка «Документи про якість» (yakist/index.html) з даних src/yakist.py
import os, sys, html, json, importlib.util
d = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('yakist', os.path.join(d, 'yakist.py'))
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
e = html.escape

CSS = """*{box-sizing:border-box}body{margin:0;font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1d2730;background:#f4f7f8}
header{background:#0b5d7a;color:#fff;padding:14px 16px}header a{color:#fff;text-decoration:none;font-weight:700;font-size:19px}header small{display:block;opacity:.8;font-size:13px}
main{max-width:680px;margin:0 auto;padding:16px 14px 50px}h1{font-size:26px;line-height:1.25;margin:4px 0 6px}
h2{font-size:15px;text-transform:uppercase;letter-spacing:.04em;color:#5b6873;margin:20px 0 6px}.cnt{font-weight:400;color:#8a97a1}
.note{font-size:14px;color:#5b6873}.back{display:inline-block;margin:0 0 6px;color:#0b5d7a;font-weight:600;text-decoration:none}
.srch{width:100%;font:inherit;padding:12px 14px;border:1px solid #b9c7cf;border-radius:12px;background:#fff;margin:8px 0 6px}
.doc{background:#fff;border:1px solid #d7dee3;border-radius:14px;padding:12px 14px;margin-bottom:10px}.doc:target{border-color:#0b5d7a;box-shadow:0 0 0 2px #0b5d7a33}
.doc b{display:block;line-height:1.3}.doc .sum{font-size:14px;color:#3d4a55;margin-top:4px}
.acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}.acts a,.acts button{flex:1;min-width:96px;text-align:center;font:inherit;font-size:15px;font-weight:600;padding:9px 8px;border-radius:10px;border:1px solid #0b5d7a;background:#fff;color:#0b5d7a;text-decoration:none;cursor:pointer}
.acts a.main{background:#0b5d7a;color:#fff}.ok{font-size:13px;color:#2c7a3f;margin-top:6px;min-height:0}
.tip{background:#e8f2f5;border-radius:12px;padding:10px 14px;font-size:15px;margin:10px 0}#none{display:none}"""

JS = r"""<script>(function(){
var q=document.getElementById('q'),none=document.getElementById('none');
function norm(s){return s.toLowerCase().replace(/[ʼ’'`]/g,"'").replace(/ё/g,'е')}
q.addEventListener('input',function(){var ws=norm(q.value.trim()).split(/\s+/).filter(Boolean),any=0;
 document.querySelectorAll('section.g').forEach(function(g){var n=0;g.querySelectorAll('.doc').forEach(function(x){var k=norm(x.getAttribute('data-k'));
  var ok=ws.every(function(w){var st=w.length>5?w.slice(0,w.length-2):w;return k.indexOf(st)>=0});x.hidden=!ok;if(ok)n++});g.hidden=!n;any+=n});none.style.display=any?'none':'block'});
})();</script>"""

def doc(x):
    u = f'v/{x["id"]}/'
    return (f'<div class="doc" id="{x["id"]}" data-k="{e(x["title"] + " " + x.get("sum", ""))}"><b>{e(x["title"])}</b>'
            + (f'<div class="sum">{e(x["sum"])}</div>' if x.get('sum') else '')
            + f'<div class="acts"><a class="main" href="{u}">Показати документ</a>'
              f'</div></div>')

body = ('<a class="back" href="../">← Довідник НАССР</a><h1>Документи про якість</h1>'
        f'<p class="note">Декларації виробника і сертифікати від постачальників: країна, дата виробництва, термін придатності, температура зберігання. Оновлено {e(m.UPDATED)}, оновлюємо раз на 2 тижні.</p>'
        '<div class="tip"><b>Покупець питає, звідки риба і якої вона якості?</b> Знайдіть товар і натисніть <b>Показати документ</b> — документ відкриється на весь екран. '
        'Файл покупцю не надсилаємо і не друкуємо: якщо потрібен паперовий документ, покупець звертається в офіс, там його нададуть.</div>'
        '<input id="q" class="srch" type="search" placeholder="Пошук: камбала, лосось, ікра…" autocomplete="off">'
        + ''.join(f'<section class="g"><h2>{e(t)} <span class="cnt">{sum(1 for x in m.DOCS if x["group"] == g)}</span></h2>'
                  + ''.join(doc(x) for x in m.DOCS if x['group'] == g) + '</section>' for g, t in m.GROUPS)
        + '<p id="none">Нічого не знайдено. Спробуйте інше слово або спитайте керівника.</p>' + JS)
page = f"""<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Документи про якість · Риба Щодня</title><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0b5d7a"><style>{CSS}</style></head><body>
<header><a href="../">🐟 Довідник НАССР</a><small>Риба Щодня · документи про якість</small></header><main>{body}</main></body></html>"""
os.makedirs(f'{out}/yakist', exist_ok=True)

# перегляд документа всередині довідника (з PWA на телефоні PDF відкривається без кнопки «Назад»):
# yakist/v/<id>/ — сторінки картинками (з yakist/d/<id>.pdf через pdftoppm), зверху «← Назад до документів»
import subprocess, glob
VCSS = ("*{box-sizing:border-box}body{margin:0;font:17px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;background:#e9eef1;color:#1d2730}"
        ".top{position:sticky;top:0;z-index:2;background:#0b5d7a;padding:10px 12px;display:flex;gap:10px;align-items:center}"
        ".top a{background:#fff;color:#0b5d7a;font-weight:700;text-decoration:none;border-radius:10px;padding:9px 14px;white-space:nowrap}"
        ".top span{color:#fff;font-weight:600;font-size:15px;line-height:1.25}main{padding:10px 8px 40px;max-width:1100px;margin:0 auto}"
        "img{display:block;width:100%;height:auto;background:#fff;margin:0 0 10px;box-shadow:0 1px 4px #0002}"
        ".note{font-size:14px;color:#5b6873;text-align:center}")
# відкрито з картки p/<id>/ (?p=<id>) — «Назад» повертає в картку
BACKJS = ('<script>var c=new URLSearchParams(location.search).get("p");if(c&&/^[a-z0-9-]+$/.test(c))'
          'document.querySelectorAll("a[href^=\'../../#\']").forEach(function(a){a.href="../../../p/"+c+"/";'
          'if(a.textContent.indexOf("документів")>0)a.textContent="← Назад до картки"})</script>')
for x in m.DOCS:
    vd = f'{out}/yakist/v/{x["id"]}'; os.makedirs(vd, exist_ok=True)
    pdf = f'{out}/yakist/d/{x["id"]}.pdf'
    if not glob.glob(f'{vd}/*.jpg') or os.path.getmtime(pdf) > min(os.path.getmtime(g) for g in glob.glob(f'{vd}/*.jpg')):
        for g in glob.glob(f'{vd}/*.jpg'): os.remove(g)
        subprocess.run(['pdftoppm', '-r', '110', '-jpeg', '-jpegopt', 'quality=60', pdf, f'{vd}/s'], check=True)
    imgs = sorted(glob.glob(f'{vd}/*.jpg'))
    back = f'../../#{x["id"]}'
    open(f'{vd}/index.html', 'w').write(f"""<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>{e(x['title'])} · документ про якість</title><meta name="theme-color" content="#0b5d7a"><style>{VCSS}</style></head><body>
<div class="top"><a href="{back}">← Назад</a><span>{e(x['title'])}</span></div><main>"""
        + ''.join(f'<img src="{os.path.basename(g)}" alt="Сторінка {i + 1}">' for i, g in enumerate(imgs))
        + f'<p class="note">Щоб збільшити — розведіть двома пальцями або поверніть телефон горизонтально.</p><p class="note"><a href="{back}">← Назад до документів</a></p></main>'
        + BACKJS + '</body></html>')
open(f'{out}/yakist/index.html', 'w').write(page)
# для плитки на головній і посилань з карток (src/build.py вставляє в app.js)
open(f'{d}/yakist.json', 'w').write(json.dumps({'n': len(m.DOCS), 'cards': {c: x['id'] for x in m.DOCS for c in x.get('cards', [])}}, ensure_ascii=False))
print('yakist', len(m.DOCS))
