# python3 src/gen_qr_naklejky.py <outDir> — QR-наклейки 57×41 мм (Zebra) на зворотний бік цінників:
# назва, країна, район вилову, дата виробництва (дані партії) + QR на картку p/<id>/: свіжоморожена і охолоджена продукція постачальників (id на -svizh / -okhol).
# Створює <outDir>/<id>.pdf (друк з Edge: 57×41, Portrait, 0°), <outDir>/<id>.zpl, <outDir>/<id>.png і <outDir>/vsi.pdf (усі підряд).
import os, sys, importlib.util
import segno
from PIL import Image, ImageDraw, ImageFont
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm

d = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('products', os.path.join(d, 'products.py'))
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
BASE = 'https://fisheverydaybot-cmd.github.io/dovidnyk/p/'
W, H, K = 458, 328, 4          # точки Zebra 203 dpi (57,3×41 мм); K — збільшення для PDF
F = {b: f'/usr/share/fonts/truetype/crosextra/Carlito-{"Bold" if b else "Regular"}.ttf' for b in (0, 1)}
ITEMS = [p for p in m.PRODUCTS if p['id'].endswith(('-svizh', '-okhol', '-snek'))]  # свіжоморожена і охолоджена продукція постачальників

def wrap(dr, text, f, width):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if dr.textlength(t, font=f) <= width: cur = t
        else: lines.append(cur); cur = w
    return lines + [cur]

def info(p):
    """Рядки про партію для наклейки: країна, район вилову, дата виробництва (з _BATCH/_AREA у products.py)."""
    if not p.get('batches'):
        if p['method'].startswith('Охолоджен'):     # власне охолодження (ФОП Каменецький): регіон з «Звідки»
            return [('Звідки: ', p['origin'].split(';')[0].split(' (')[0].rstrip('.')), ('Охолоджено: ', 'ФОП Каменецький')]
        return []
    uniq = lambda xs: '; '.join(dict.fromkeys(x for x in xs if x and not x.startswith('див.')))
    country = uniq(b[1] for b in p['batches']); date = uniq(b[2] for b in p['batches']); area = p.get('area')
    out = [('Країна: ', country)]
    if area: out.append(('Вирощено: ', 'на фермі') if area.startswith('аквакульт') else ('Вилов: ', area))
    if date: out.append(('Дата виробн.: ', date))
    return out

def render(p, k=1):
    im = Image.new('1', (W * k, H * k), 1); dr = ImageDraw.Draw(im)
    pad = 12 * k
    q = segno.make(BASE + p['id'] + '/', error='m')
    n = q.symbol_size(scale=1, border=1)[0]; sc = (150 * k) // n
    mt = q.matrix; qi = Image.new('1', ((n) * sc, (n) * sc), 1); qd = ImageDraw.Draw(qi)
    for r, row in enumerate(mt):
        for c_, v in enumerate(row):
            if v: qd.rectangle(((c_ + 1) * sc, (r + 1) * sc, (c_ + 2) * sc - 1, (r + 2) * sc - 1), fill=0)
    qx, qy = W * k - qi.width - pad + sc, H * k - qi.height - pad + sc
    im.paste(qi, (qx, qy))
    rows = info(p)
    name_h = (qy - pad) if not rows else int(H * k * 0.36)
    for size in range(40, 20, -2):          # назва зверху на всю ширину
        fb = ImageFont.truetype(F[1], size * k); ln = wrap(dr, p['name'], fb, W * k - 2 * pad)
        if len(ln) * size * 1.08 * k <= name_h: break
    y = pad
    for l in ln: dr.text((pad, y), l, font=fb, fill=0); y += int(size * 1.08 * k)
    y += 6 * k; tx_w = qx - 2 * pad + sc
    if rows:                                 # партія ліворуч від QR, шрифт підбирається, щоб влізло
        bottom = H * k - pad - 20 * k
        for fsz in range(24, 15, -1):
            fr, fbb = ImageFont.truetype(F[0], fsz * k), ImageFont.truetype(F[1], fsz * k)
            lay = []
            for lab, val in rows:
                lw = dr.textlength(lab, font=fr)
                vl = wrap(dr, val, fbb, tx_w - lw)
                if dr.textlength(vl[0], font=fbb) > tx_w - lw: vl = [''] + wrap(dr, val, fbb, tx_w)
                lay.append((lab, lw, vl))
            hgt = sum(len(v) for _, _, v in lay) * int(fsz * 1.12 * k)
            if y + hgt <= bottom: break
        lh = int(fsz * 1.12 * k)
        for lab, lw, vl in lay:
            dr.text((pad, y), lab, font=fr, fill=0)
            for i, v in enumerate(vl):
                dr.text((pad + (lw if i == 0 else 0), y), v, font=fbb, fill=0); y += lh
        dr.text((pad, H * k - pad - 18 * k), 'Скануйте QR: документ і опис', font=ImageFont.truetype(F[0], 17 * k), fill=0)
    else:
        fs = ImageFont.truetype(F[0], 22 * k); y = max(y + 2 * k, qy + 10 * k)
        for l in wrap(dr, 'Скануйте QR: що це за риба, звідки вона і як її готувати', fs, tx_w):
            dr.text((pad, y), l, font=fs, fill=0); y += 25 * k
        dr.text((pad, H * k - pad - 24 * k), 'Риба Щодня', font=ImageFont.truetype(F[1], 22 * k), fill=0)
    return im

def zpl(im):
    bpr = (W + 7) // 8; px = im.load(); data = bytearray()
    for yy in range(H):
        for bx in range(bpr):
            v = 0
            for b in range(8):
                xx = bx * 8 + b; v = (v << 1) | (1 if xx < W and px[xx, yy] == 0 else 0)
            data.append(v)
    hx = data.hex().upper(); rows = '\n'.join(hx[i:i + bpr * 2] for i in range(0, len(hx), bpr * 2))
    return f'^XA\n^PW{W}\n^LL{H}\n^LH0,0\n^FO0,0^GFA,{len(data)},{len(data)},{bpr},\n{rows}\n^FS\n^PQ1\n^XZ\n'

def pdf(p, fn):
    pw, ph = 57.3 * mm, 41 * mm; tmp = fn + '.hd.png'; render(p, K).save(tmp)
    c = canvas.Canvas(fn, pagesize=(pw, ph)); c.drawImage(tmp, 0, 0, pw, ph); c.save(); os.remove(tmp)

if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'naklejky'); os.makedirs(out, exist_ok=True)
    pw, ph = 57.3 * mm, 41 * mm
    allc = canvas.Canvas(f'{out}/vsi.pdf', pagesize=(pw, ph))
    for p in ITEMS:
        render(p).save(f'{out}/{p["id"]}.png')
        open(f'{out}/{p["id"]}.zpl', 'w').write(zpl(render(p)))
        big = render(p, K); fn = f'{out}/.{p["id"]}-hd.png'; big.save(fn)
        c = canvas.Canvas(f'{out}/{p["id"]}.pdf', pagesize=(pw, ph)); c.drawImage(fn, 0, 0, pw, ph); c.save()
        allc.drawImage(fn, 0, 0, pw, ph); allc.showPage(); os.remove(fn)
    allc.save()
    print('naklejky', len(ITEMS), [p['id'] for p in ITEMS])
