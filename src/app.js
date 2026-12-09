(function () {
'use strict';

// ---------- Дані: магазини і бланки ----------
var TOV = 'ТОВ «ФІШ МАКСИМУМ ТРЕЙД»';
var SHOPS = [
  { id: 'geroiv-oon', name: 'вул. Героїв ОУН, 12', ops: [TOV] },
  { id: 'zinkivska', name: 'вул. Зіньківська, 4', ops: ['ФОП Пелих Оксана Сергіївна', 'ФОП Мормуль Сергій Михайлович'] },
  { id: 'honchara', name: 'вул. О. Гончара, 27', ops: [TOV, 'ФОП Мирний Андрій Олександрович'] },
  { id: 'mazepy', name: 'вул. Мазепи, 36', ops: [TOV, 'ФОП Коваленко Валентина Порфирівна'] },
  { id: 'kooperatyvna', name: 'пров. Кооперативний, 1Б', ops: [TOV, 'ФОП Анікеєва Наталя Миколаївна'] }
];
var CITY = 'м. Полтава';

var FORMS = [
  { id: 'chek-zminy', title: 'Щоденний чек-лист зміни', basis: 'ТФ 7.2.3-07-02, ТФ 7.2.3-01-01', when: 'Щодня, один аркуш на день', portrait: true,
    parts: [
      { caption: '1. Здоровʼя перед зміною (немає діареї, блювання, температури, ран на руках, виділень з очей, вух, носа)',
        cols: ['ПІБ працівника', 'Оператор (ТОВ / ФОП)', 'Здоровий: так / ні', 'Підпис'], widths: [38, 22, 18, 22], rows: 5 },
      { caption: '2. Температури (норма: охолоджена ≤ +4 °C, морожена ≤ −18 °C, вакуум ≤ +3 °C)',
        cols: ['Обладнання', 'Норма', 'Ранок, °C', 'Вечір, °C', 'Якщо поза нормою: що зроблено', 'Підпис'], widths: [22, 10, 10, 10, 34, 14], rows: 7 },
      { caption: '3. Ранкова перевірка',
        cols: ['Що перевірено', 'Так / ні', 'Примітка'], widths: [50, 12, 38], rows: 0,
        fixed: [['Прострочений товар знято з вітрини і камер'], ['Цінники з назвою, виробником, алергенами'], ['Сира і готова риба розкладені окремо'], ['Лід у вітрині з охолодженою рибою'], ['Мило, рушники, антисептик є']] }
    ] },
  { id: 'pryimannya', title: 'Журнал приймання товару', basis: 'ТФ 7.2.3-07-01', when: 'Кожна поставка',
    parts: [{ cols: ['Дата, час', 'Постачальник', 'Товар', 'К-сть', '№ партії / дата виготовл.', 'Накладна, вет. документ (так / ні)', 't° товару', 'Вигляд, запах, пакування', 'Прийнято / відмова', 'Підпис'],
      widths: [8, 13, 14, 6, 11, 11, 7, 12, 9, 9], rows: 16 }] },
  { id: 'akt', title: 'Акт невідповідності товару', basis: 'ТФ 7.10-01-03', when: 'Товар не відповідає при прийманні', portrait: true,
    fields: ['Дата і час', 'Постачальник', 'Товар, кількість', '№ партії, дата виготовлення', 'Номер накладної', 'Що не так (температура, вигляд, запах, документи, строк)', 'Виміряна температура, °C', 'Рішення (не прийнято / повернуто / прийнято з умовою)', 'Склав (ПІБ, підпис)', 'Представник постачальника (ПІБ, підпис)', 'Технолог (ПІБ, підпис)'] },
  { id: 'prybyrannya', title: 'Чек-лист прибирання і дезінфекції', basis: 'ТФ 7.2.3-02-03, -02-05, -02-06', when: 'Щодня і за графіком',
    parts: [{ cols: ['Дата', 'Обʼєкт (вітрина, дошки, ножі, ваги, камера, підлога, санвузол, акваріум)', 'Мийний засіб', 'Деззасіб і концентрація', 'Час', 'Виконав (ПІБ, підпис)', 'Перевірив (ПІБ, підпис)'],
      widths: [8, 30, 12, 15, 7, 14, 14], rows: 18 }] },
  { id: 'oznaiomlennya', title: 'Ознайомлення з правилами гігієни', basis: 'ТФ 7.2.3-01-02', when: 'Новий працівник, щорічно', portrait: true,
    intro: 'Підписом ви підтверджуєте, що прочитали правила гігієни (довідник НАССР, розділ «Гігієна і здоровʼя»), зрозуміли їх і зобовʼязуєтесь виконувати.',
    parts: [{ cols: ['Дата', 'ПІБ працівника', 'Посада', 'Оператор (ТОВ / ФОП)', 'Підпис', 'Хто ознайомив'], widths: [11, 26, 14, 16, 14, 19], rows: 18 }] },
  { id: 'vidkhylennya', title: 'Журнал відхилень, списань і скарг', basis: 'ТФ 7.10-02-01, ТФ 7.10-01-02', when: 'За подією',
    parts: [{ cols: ['Дата, час', 'Що сталося (температура, поломка, скарга, скло, строк)', 'Товар, № партії, к-сть', 'Що зроблено з товаром', 'Хто зробив', 'Рішення технолога', 'Підпис'],
      widths: [8, 24, 15, 18, 11, 14, 10], rows: 14 }] },
  { id: 'medohlyady', title: 'Журнал медоглядів', basis: 'ТФ 7.2.3-01-06', when: 'При прийомі, за термінами', portrait: true,
    parts: [{ cols: ['ПІБ працівника', 'Посада', 'Оператор', 'Дата медогляду', 'Наступний медогляд', 'Примітка'], widths: [26, 13, 15, 14, 14, 18], rows: 18 }] },
  { id: 'vidviduvachi', title: 'Журнал відвідувачів', basis: 'ТФ 7.2.3-01-08', when: 'Сторонні в задній зоні (майстри, дезстанція)',
    parts: [{ cols: ['Дата', 'ПІБ', 'Організація, мета візиту', 'Час прибуття', 'Час вибуття', 'Здоровий (так / ні)', 'Ознайомлений з правилами', 'Підпис', 'Хто супроводжував'],
      widths: [8, 15, 18, 8, 8, 9, 11, 9, 14], rows: 16 }] },
  { id: 'obladnannya', title: 'Журнал обладнання і огляду приміщення', basis: 'ТФ 7.2.3-05-01…-04', when: 'Ремонти, повірки, щокварталу',
    parts: [{ cols: ['Дата', 'Обладнання / приміщення', 'Що сталося або що перевірено', 'Що зроблено', 'Хто виконав', 'Наступна перевірка', 'Підпис'],
      widths: [8, 18, 22, 20, 12, 10, 10], rows: 16 }] }
];

var FORM_MATCH = [
  ['журнал приймання', 'pryimannya'], ['акт невідповідності', 'akt'], ['журнал відхилень', 'vidkhylennya'],
  ['щоденний чек-лист зміни', 'chek-zminy'], ['чек-лист прибирання', 'prybyrannya'], ['ознайомлення з правилами гігієни', 'oznaiomlennya'],
  ['журнал медоглядів', 'medohlyady'], ['журнал обладнання', 'obladnannya'], ['журнал відвідувачів', 'vidviduvachi']
];

var QR_DEFAULT = ['home', 'moroz', 'moroz-rozbyrannya', 'susidstvo', 'kopchennya', 'vitryna', 'temperatury', 'priymannya', 'prybyrannya', 'dezrozchyn', 'ruky', 'zdorovya', 'svitlo', 'skarga', 'strok', 'nozhi'];

// ---------- Утиліти ----------
function $(s, r) { return (r || document).querySelector(s); }
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
var UA = navigator.userAgent || '';
var isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(UA);
var inApp = /Viber|Telegram|FBAN|FBAV|Instagram|Line\/|; wv\)/i.test(UA);
var inFrame = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

function inline(t) {
  t = esc(t).replace(/\\([_*\\])/g, '$1');
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/\*(.+?)\*/g, '<em>$1</em>');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
  return t;
}

var TR = { 'а':'a','б':'b','в':'v','г':'h','ґ':'g','д':'d','е':'e','є':'ie','ж':'zh','з':'z','и':'y','і':'i','ї':'i','й':'i','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts','ч':'ch','ш':'sh','щ':'shch','ь':'','ю':'iu','я':'ia' };
function slug(t) {
  return t.toLowerCase().split('').map(function (c) { return TR[c] !== undefined ? TR[c] : c; }).join('')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
}

// ---------- Розбір змісту ----------
function blocksToHtml(lines) {
  var out = [], i = 0;
  while (i < lines.length) {
    var l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (/^\d+\.\s/.test(l)) {
      var items = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) { items.push('<li>' + inline(lines[i].replace(/^\d+\.\s/, '')) + '</li>'); i++; }
      out.push('<ol>' + items.join('') + '</ol>'); continue;
    }
    if (/^[-*]\s/.test(l)) {
      var it = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i])) { it.push('<li>' + inline(lines[i].replace(/^[-*]\s/, '')) + '</li>'); i++; }
      out.push('<ul>' + it.join('') + '</ul>'); continue;
    }
    if (/^\|/.test(l)) {
      var rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      var cells = function (r) { return r.replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); };
      var h = cells(rows[0]);
      var body = rows.slice(2).map(function (r) { return '<tr>' + cells(r).map(function (c, i) { return '<td data-l="' + esc(h[i] || '') + '">' + inline(c) + '</td>'; }).join('') + '</tr>'; });
      out.push('<div class="tw"><table' + (h.length > 3 ? ' class="stack"' : '') + '><thead><tr>' + h.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + body.join('') + '</tbody></table></div>');
      continue;
    }
    if (/^(Бланк|Документ):/.test(l)) {
      out.push(formLine(l)); i++; continue;
    }
    out.push('<p>' + inline(l) + '</p>'); i++;
  }
  return out.join('');
}

function formsIn(text) {
  var low = text.toLowerCase(), found = [];
  FORM_MATCH.forEach(function (m) { if (low.indexOf(m[0]) >= 0 && found.indexOf(m[1]) < 0) found.push(m[1]); });
  return found;
}
function formLine(l) {
  var parts = l.split(/(?=Документ:)/);
  var html = '';
  var b = parts.filter(function (p) { return /^Бланк:/.test(p); })[0];
  var d = parts.filter(function (p) { return /^Документ:/.test(p); })[0];
  if (b) {
    var ids = formsIn(b);
    html += '<div class="forms-row"><span class="lbl">Бланк:</span>' + (ids.length ? ids.map(function (id) {
      var f = FORMS.filter(function (x) { return x.id === id; })[0];
      return '<button class="chip" data-print="' + id + '">🖨 ' + esc(f.title) + '</button>';
    }).join('') : inline(b.replace(/^Бланк:\s*/, ''))) + '</div>';
  }
  if (d) html += '<p class="doc">' + inline(d.trim()) + '</p>';
  return html;
}

function parse(md) {
  var sections = [], intro = null, cur = null, q = null;
  md.split('\n').forEach(function (line) {
    var m;
    if ((m = /^## (.+)$/.exec(line))) {
      cur = { title: m[1].trim(), qs: [], lines: [] };
      if (/^Як користуватися/.test(cur.title)) intro = cur; else sections.push(cur);
      q = null; return;
    }
    if ((m = /^### (.+?)(?:\s*\{#([a-z0-9-]+)\})?$/.exec(line))) {
      q = { title: m[1].trim(), id: m[2] || slug(m[1]), lines: [], section: cur };
      cur.qs.push(q); return;
    }
    if (q) q.lines.push(line); else if (cur) cur.lines.push(line);
  });
  sections.forEach(function (s, si) {
    s.id = 'r' + (si + 1);
    s.num = (/^(\d+)\./.exec(s.title) || [, si + 1])[1];
    s.name = s.title.replace(/^\d+\.\s*/, '');
    s.qs.forEach(function (q) {
      q.html = blocksToHtml(q.lines);
      q.text = (q.title + ' ' + q.lines.join(' ')).toLowerCase();
    });
    s.notes = blocksToHtml(s.lines);
  });
  if (intro) intro.html = blocksToHtml(intro.lines);
  return { intro: intro, sections: sections };
}

var DATA = parse(document.getElementById('content-md').textContent);
var ALLQ = [];
DATA.sections.forEach(function (s) { s.qs.forEach(function (q) { ALLQ.push(q); }); });

var ICONS = { '1': '📦', '2': '❄️', '3': '🧽', '4': '🧼', '5': '🏷️', '6': '⚠️', '7': '💬' };

// ---------- Вибір магазину ----------
function currentShop() {
  var id = store('shop'); var s = SHOPS.filter(function (x) { return x.id === id; })[0];
  return s || null;
}
function currentOp(shop) {
  if (!shop) return '';
  var o = store('op-' + shop.id);
  return shop.ops.indexOf(o) >= 0 ? o : shop.ops[0];
}
function shopPicker() {
  var s = currentShop();
  var html = '<div class="picker"><label>Магазин<select id="pick-shop"><option value="">— оберіть —</option>' +
    SHOPS.map(function (x) { return '<option value="' + x.id + '"' + (s && s.id === x.id ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></label>';
  if (s && s.ops.length > 1) {
    var o = currentOp(s);
    html += '<label>Оператор<select id="pick-op">' + s.ops.map(function (x) { return '<option' + (x === o ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label>';
  } else if (s) {
    html += '<div class="op1">Оператор: ' + esc(s.ops[0]) + '</div>';
  }
  return html + '</div>';
}

// ---------- Документи точки (РРО) ----------
// Скани лежать на публічному сайті лише зашифрованими (AES-GCM, ключ з коду точки через PBKDF2).
// Дані про скани: src/tochky.json (створює src/gen_tochky.py), вставляє build.py як TOCHKY.
var TDOCS = [
  { id: 'rro-posv', title: 'Реєстраційне посвідчення РРО', keep: 'Оригінал або паперова копія', why: 'Порядок № 547, розд. III п. 4' },
  { id: 'oplomb', title: 'Остання довідка про опломбування РРО', keep: 'Оригінал (так вимагає ГУ ДПС у Полтавській обл.)', why: 'Порядок № 547, розд. III п. 4' },
  { id: 'potuzhnist', title: 'Державна реєстрація потужності (лист Держпродспоживслужби)', keep: 'Копія — показати Держпродспоживслужбі на перевірці', why: 'Реєстраційний номер потужності, адреса, вид діяльності' },
  { id: 'podatok', title: 'Витяг з реєстру платників єдиного податку (ФОП) / платників ПДВ (ТОВ)', keep: 'Копія для довідки, на перевірці її не вимагають', why: 'Група єдиного податку, ставка, види діяльності (КВЕД)' },
  { id: 'yedr', title: 'Свідоцтво про реєстрацію ФОП / юридичної особи (виписка з ЄДР)', keep: 'Копія для довідки, на перевірці її не вимагають', why: 'З 2016 р. замість свідоцтва видають виписку або витяг з ЄДР' }
];
var TK = typeof TOCHKY !== 'undefined' ? TOCHKY : { shops: {}, files: {} };
var tkKeys = {};
function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function tkKey(shopId, code) {
  var sh = TK.shops[shopId]; if (!sh || !window.crypto || !crypto.subtle) return Promise.reject(new Error('nocrypto'));
  var enc = new TextEncoder();
  return crypto.subtle.importKey('raw', enc.encode(code.trim()), 'PBKDF2', false, ['deriveKey']).then(function (k) {
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(sh.salt), iterations: sh.iter, hash: 'SHA-256' }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  }).then(function (key) {
    var c = b64(sh.check);
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: c.slice(0, 12) }, key, c.slice(12)).then(function () { return key; });
  });
}
function tkFileKey(shopId, op, docId) { return shopId + '|' + op + '|' + docId; }
function tkView(f) {
  var s = currentShop();
  var h = '<a class="back" href="#">← Усі розділи</a><h2>🗂 Документи точки</h2>' +
    '<p class="sub">Оберіть свій магазин — побачите, які документи кожного оператора мають лежати в папці біля каси, і їх скани.</p>' + shopPicker().replace(/<label>Оператор<select[\s\S]*?<\/select><\/label>/, '').replace(/<div class="op1">[\s\S]*?<\/div>/, '');
  h += '<p class="warn"><strong>Скан не замінює папір.</strong> Під час перевірки показуйте документи з папки біля каси. Скан потрібен, щоб знайти номер каси, звірити реквізити і швидко відновити документ, якщо він загубився. <a href="#q-rro-dokumenty">Чому так</a></p>';
  if (!s) { main.innerHTML = h; return; }
  var sh = TK.shops[s.id], unlocked = !!tkKeys[s.id];
  if (sh && !unlocked) {
    h += '<div class="qfish"><label class="full">Код точки (його дає старший продавець)<input id="tk-code" inputmode="numeric" autocomplete="off" style="font:inherit;padding:10px;border:1px solid var(--line);border-radius:10px"></label>' +
      '<button class="btn" id="tk-open">Відкрити скани</button><p id="tk-msg" class="warn" hidden></p></div>';
  }
  s.ops.forEach(function (op) {
    h += '<h3>Папка «Документи — ' + esc(op) + '»</h3><ul class="flist">' + TDOCS.map(function (d) {
      var fl = TK.files[tkFileKey(s.id, op, d.id)] || [];
      var btn = d.noscan ? '' : !fl.length ? '<small>Скан ще не додано</small>' :
        unlocked ? fl.map(function (x, i) { return '<button class="btn ghost" data-tk="' + esc(tkFileKey(s.id, op, d.id)) + '|' + i + '">' + esc(x.label || 'Скан') + '</button>'; }).join(' ') :
        '<small>🔒 Скан є — введіть код точки</small>';
      return '<li><div><strong>' + esc(d.title) + '</strong><small>На точці: ' + esc(d.keep) + (d.why ? ' · ' + esc(d.why) : '') + '</small></div><div>' + btn + '</div></li>';
    }).join('') + '</ul>';
  });
  if (s.ops.length > 1) h += '<p class="note">На цій точці два оператори. Кожен має свою касу і свою папку з документами.</p>';
  main.innerHTML = h;
  var code = store('tkcode-' + s.id);
  if (sh && !unlocked && code) tkKey(s.id, code).then(function (k) { tkKeys[s.id] = k; tkView(); }, function () {});
  if (f) f();
}
function tkUnlock() {
  var s = currentShop(), inp = $('#tk-code'), msg = $('#tk-msg'); if (!s || !inp) return;
  tkKey(s.id, inp.value).then(function (k) { tkKeys[s.id] = k; store('tkcode-' + s.id, inp.value.trim()); tkView(); },
    function (e) { msg.hidden = false; msg.textContent = e && e.message === 'nocrypto' ? 'Цей браузер не відкриває скани. Відкрийте довідник у Chrome або Safari.' : 'Код не підходить. Перевірте код своєї точки.'; });
}
function tkOpen(ref) {
  var p = ref.split('|'), i = +p.pop(), k = p.join('|'), x = (TK.files[k] || [])[i], key = tkKeys[p[0]];
  if (!x || !key) return;
  var d = TDOCS.filter(function (t) { return t.id === p[2]; })[0];
  main.innerHTML = '<a class="back" href="#dokumenty-tochky">← Документи точки</a><h2>' + esc(d ? d.title : 'Скан') + '</h2><p class="sub">' + esc(p[1]) + ' · ' + esc(x.label) + '</p>' +
    '<p class="warn">Це копія для довідки. Паперовий документ має лежати в папці біля каси.</p><div id="tk-pages"><p class="sub">Відкриваю…</p></div>';
  window.scrollTo(0, 0);
  Promise.all(x.pages.map(function (f) {
    return fetch(f).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (buf) {
      var u = new Uint8Array(buf);
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(0, 12) }, key, u.slice(12));
    });
  })).then(function (pl) {
    $('#tk-pages').innerHTML = pl.map(function (b, n) {
      return '<img alt="Сторінка ' + (n + 1) + '" style="width:100%;border:1px solid var(--line);border-radius:8px;margin:8px 0;background:#fff" src="' + URL.createObjectURL(new Blob([b], { type: x.type })) + '">';
    }).join('');
  }).catch(function () { $('#tk-pages').innerHTML = '<p class="warn">Не вдалося відкрити скан. Перевірте інтернет і спробуйте ще раз.</p>'; });
}

// ---------- Подання ----------
var main = document.getElementById('main');

function viewHome() {
  var h = '<section class="hero"><p>' + 'Знайдіть відповідь або бланк. <strong>Сумніваєшся — відклади і запитай.</strong>' + '</p></section>';
  h += '<div class="grid">' + DATA.sections.map(function (s) {
    return '<a class="tile" href="#' + s.id + '"><span class="ico">' + (ICONS[s.num] || '•') + '</span><span>' + esc(s.name) + '</span><small>' + s.qs.length + ' питань</small></a>';
  }).join('') +
  '<a class="tile alt" href="#blanky"><span class="ico">🖨</span><span>Бланки для друку</span><small>' + FORMS.length + ' бланків</small></a>' +
  (typeof CARDS !== 'undefined' ? '<a class="tile alt" href="p/"><span class="ico">🐟</span><span>Картки риби</span><small>' + CARDS.length + ' описів продукції</small></a>' : '') +
  (typeof YAKIST !== 'undefined' ? '<a class="tile alt" href="yakist/"><span class="ico">📄</span><span>Документи про якість</span><small>' + YAKIST.n + ' документів постачальників</small></a>' : '') +
  '<a class="tile alt" href="#dokumenty-tochky"><span class="ico">🗂</span><span>Документи точки</span><small>РРО, опломбування, реєстрація</small></a>' +
  '<a class="tile alt" href="#yak"><span class="ico">ℹ️</span><span>Як користуватися</span><small>і QR-наклейки</small></a></div>';
  main.innerHTML = h;
}

function viewSection(s) {
  var h = '<a class="back" href="#">← Усі розділи</a><h2>' + (ICONS[s.num] || '') + ' ' + esc(s.name) + '</h2>';
  h += ttsBar('Прослухати весь розділ');
  h += '<ul class="qlist">' + s.qs.map(function (q) { return '<li><a href="#q-' + q.id + '">' + esc(q.title) + '</a></li>'; }).join('') + '</ul>';
  if (s.notes) h += '<div class="note">' + s.notes + '</div>';
  main.innerHTML = h;
  var lis = main.querySelectorAll('.qlist li');
  ttsAttach(main, function (list) {
    add(list, 'Розділ: ' + s.name, null);
    s.qs.forEach(function (q, k) {
      var tmp = document.createElement('div'); tmp.innerHTML = q.html;
      var part = []; add(part, 'Питання ' + (k + 1) + '. ' + q.title, null); collect(tmp, part);
      part.forEach(function (c) { c.el = lis[k]; list.push(c); });
    });
  });
}

function viewQuestion(q) {
  var s = q.section, idx = s.qs.indexOf(q);
  var h = '<a class="back" href="#' + s.id + '">← ' + esc(s.name) + '</a><article class="card"><h2>' + esc(q.title) + '</h2>' + ttsBar('Прослухати') + q.html + '</article>';
  var others = s.qs.filter(function (x) { return x !== q; }).slice(0, 4);
  if (others.length) h += '<h3 class="more">Ще в цьому розділі</h3><ul class="qlist">' + others.map(function (x) { return '<li><a href="#q-' + x.id + '">' + esc(x.title) + '</a></li>'; }).join('') + '</ul>';
  h += '<div class="ask">Не знайшли відповіді? Зателефонуйте старшому продавцю або технологу.</div>';
  main.innerHTML = h;
  var card = $('.card', main);
  ttsAttach(card, function (list) { add(list, q.title, $('h2', card)); collect(card, list); });
  void idx;
}

function viewForms() {
  var h = '<a class="back" href="#">← Усі розділи</a><h2>🖨 Бланки для друку</h2>' +
    '<p class="sub">Оберіть магазин — його адреса й оператор будуть у шапці бланка.</p>' + shopPicker();
  h += '<ul class="flist">' + FORMS.map(function (f) {
    return '<li><div><strong>' + esc(f.title) + '</strong><small>' + esc(f.when) + ' · на основі ' + esc(f.basis) + '</small></div><button class="btn" data-print="' + f.id + '">Друкувати</button></li>';
  }).join('') + '</ul>';
  if (inFrame) h += '<p class="warn">У попередньому перегляді друк може бути заблоковано. На робочому сайті кнопка «Друкувати» відкриває друк або збереження в PDF.</p>';
  main.innerHTML = h;
}

function viewHelp() {
  var h = '<a class="back" href="#">← Усі розділи</a><h2>ℹ️ Як користуватися</h2>' + (DATA.intro ? DATA.intro.html : '');
  h += '<h3>Як додати довідник на телефон</h3><ol><li>Відкрийте посилання з групи магазину.</li><li>Android (Chrome): меню ⋮ → «Додати на головний екран».</li><li>iPhone (Safari): кнопка «Поділитися» → «На екран „Додому“».</li></ol>';
  h += '<h3>QR-наклейки</h3><p>Для старшого продавця: <a href="#qr">аркуш QR-наклейок для друку</a> і плакат А4 з QR-кодом на головну сторінку довідника. Наклейте їх на морозильник, вітрину, біля рукомийника — працівник наводить камеру й одразу бачить відповідь. Там же — <a href="vyrobnytstvo/etyketky/#qr">QR-наклейки на цінники свіжомороженої риби</a>.</p>';
  main.innerHTML = h;
}

function viewQR() {
  var saved = store('qr-base');
  var guess = inFrame ? 'https://fisheverydaybot-cmd.github.io/dovidnyk/' : location.href.split('#')[0];
  var base = saved || guess;
  var sel = (store('qr-sel2') || QR_DEFAULT.join(',')).split(',');
  var h = '<a class="back" href="#yak">← Як користуватися</a><h2>QR-наклейки</h2>' +
    '<label class="full">Адреса сайту довідника<input id="qr-base" type="url" placeholder="https://..." value="' + esc(base) + '"></label>' +
    '<div class="actions"><button class="btn ghost" id="qr-poster">🖨 Плакат А4: QR на головну сторінку</button></div>' +
    '<div class="qfish"><b>🐟 Свіжоморожена риба: QR на цінник</b><br>Наклейки 57×41 мм для Zebra: назва, країна, район вилову, дата виробництва партії і QR на картку риби з документом про якість. ' +
    '<a class="btn ghost" href="vyrobnytstvo/etyketky/#qr">Переглянути і друкувати наклейки</a></div>' +
    '<p class="sub">Позначте наклейки:</p><div class="qsel">' +
    '<label><input type="checkbox" value="home"' + (sel.indexOf('home') >= 0 ? ' checked' : '') + '> <b>Головна сторінка довідника (усі відповіді і бланки)</b></label>' +
    ALLQ.map(function (q) { return '<label><input type="checkbox" value="' + q.id + '"' + (sel.indexOf(q.id) >= 0 ? ' checked' : '') + '> ' + esc(q.title) + '</label>'; }).join('') +
    '</div><button class="btn" id="qr-go">Показати аркуш для друку</button><div id="qr-sheet"></div>';
  main.innerHTML = h;
  $('#qr-go').onclick = buildQR;
  $('#qr-poster').onclick = printPoster;
  if (base) buildQR();
}

function qrSvg(text) {
  var qr = qrcode(0, 'M'); qr.addData(text); qr.make();
  var n = qr.getModuleCount(), p = [];
  for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) p.push('M' + c + ' ' + r + 'h1v1h-1z');
  return '<svg viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#fff"/><path d="' + p.join('') + '" fill="#000"/></svg>';
}

function buildQR() {
  var base = ($('#qr-base').value || '').trim();
  var ids = Array.prototype.map.call(document.querySelectorAll('.qsel input:checked'), function (x) { return x.value; });
  store('qr-base', base); store('qr-sel2', ids.join(','));
  var out = $('#qr-sheet');
  if (!/^https?:\/\//.test(base)) { out.innerHTML = '<p class="warn">Вкажіть адресу сайту (починається з https://), щоб QR-коди вели на неї.</p>'; return; }
  base = base.split('#')[0];
  var cards = ids.map(function (id) {
    if (id === 'home') return '<div class="sticker home"><div class="qr">' + qrSvg(base) + '</div><div class="st-t">Довідник НАССР — усі відповіді і бланки</div><div class="st-s">Наведіть камеру телефону · Риба Щодня</div></div>';
    var q = ALLQ.filter(function (x) { return x.id === id; })[0]; if (!q) return '';
    return '<div class="sticker"><div class="qr">' + qrSvg(base + '#q-' + id) + '</div><div class="st-t">' + esc(q.title) + '</div><div class="st-s">Наведіть камеру телефону · Довідник НАССР</div></div>';
  }).join('');
  out.innerHTML = '<div class="actions"><button class="btn" id="qr-print">Друкувати аркуш</button></div><div class="stickers print-area">' + cards + '</div>';
  $('#qr-print').onclick = function () { doPrint(out.querySelector('.stickers').outerHTML, true); };
}

function printPoster() {
  var base = ($('#qr-base').value || '').trim();
  if (!/^https?:\/\//.test(base)) { alert('Вкажіть адресу сайту (починається з https://)'); return; }
  base = base.split('#')[0]; store('qr-base', base);
  doPrint('<div class="poster"><div class="p-t">🐟 Довідник НАССР</div><div class="p-s">Риба Щодня</div><div class="p-qr">' + qrSvg(base) + '</div>' +
    '<div class="p-c">Наведіть камеру телефону на код</div><ul class="p-l"><li>що робити, якщо щось пішло не так</li><li>температури, строки, прибирання, гігієна</li><li>бланки і журнали для друку</li></ul><div class="p-u">' + esc(base) + '</div></div>', true);
}

function viewSearch(term) {
  ttsStop(); tts.box = null;
  var t = term.toLowerCase().trim();
  var words = t.split(/\s+/).filter(Boolean);
  var hits = ALLQ.map(function (q) {
    var score = 0;
    words.forEach(function (w) { var stem = w.length > 5 ? w.slice(0, w.length - 2) : w; if (q.title.toLowerCase().indexOf(stem) >= 0) score += 3; else if (q.text.indexOf(stem) >= 0) score += 1; else score -= 10; });
    return { q: q, s: score };
  }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; });
  var fh = FORMS.filter(function (f) { return words.every(function (w) { return f.title.toLowerCase().indexOf(w.slice(0, Math.max(3, w.length - 2))) >= 0; }); });
  var ch = typeof CARDS === 'undefined' ? [] : CARDS.filter(function (c) {
    var k = (c.n + ' ' + c.f + ' ' + c.c).toLowerCase().replace(/[ʼ’'`]/g, "'");
    return words.every(function (w) { w = w.replace(/[ʼ’'`]/g, "'"); return k.indexOf(w.length > 5 ? w.slice(0, w.length - 2) : w) >= 0; });
  });
  var h = '<h2>Пошук: «' + esc(term) + '»</h2>';
  if (!hits.length && !fh.length && !ch.length) h += '<p>Нічого не знайдено. Спробуйте інше слово або <a href="#">перегляньте розділи</a>.</p>';
  h += '<ul class="qlist">' + hits.map(function (x) { return '<li><a href="#q-' + x.q.id + '">' + esc(x.q.title) + '<small>' + esc(x.q.section.name) + '</small></a></li>'; }).join('') + '</ul>';
  if (ch.length) h += '<h3 class="more">Картки риби</h3><ul class="qlist">' + ch.slice(0, 12).map(function (c) { return '<li><a href="p/' + c.id + '/">' + esc(c.n) + '<small>' + esc(c.c) + '</small></a></li>'; }).join('') + '</ul>' +
    (ch.length > 12 ? '<p><a href="p/#q=' + encodeURIComponent(term) + '">Усі картки за запитом «' + esc(term) + '» (' + ch.length + ')</a></p>' : '');
  if (fh.length) h += '<h3 class="more">Бланки</h3><div class="forms-row">' + fh.map(function (f) { return '<button class="chip" data-print="' + f.id + '">🖨 ' + esc(f.title) + '</button>'; }).join('') + '</div>';
  main.innerHTML = h;
}

// ---------- Друк бланків ----------
function formHtml(f) {
  var shop = currentShop(), op = currentOp(shop);
  var head = '<div class="f-head"><div><div class="f-org">' + esc(op || '______________________________') + '</div><div>Магазин «Риба Щодня», ' + esc(shop ? CITY + ', ' + shop.name : '______________________________') + '</div></div>' +
    '<div class="f-code">' + esc(f.basis) + '<br>Система НАССР</div></div>' +
    '<h1 class="f-title">' + esc(f.title) + '</h1>' + (f.fields ? '<div class="f-period">№ ______</div>' : '<div class="f-period">' + (f.id === 'chek-zminy' ? 'Дата: «____» ______________ 20___ р.' : 'Період: з «____» __________ 20___ р. по «____» __________ 20___ р.') + '</div>');
  var body = '';
  if (f.intro) body += '<p class="f-intro">' + esc(f.intro) + '</p>';
  if (f.fields) {
    body += '<table class="f-fields">' + f.fields.map(function (x) { return '<tr><th>' + esc(x) + '</th><td></td></tr>'; }).join('') + '</table>';
  }
  (f.parts || []).forEach(function (p) {
    if (p.caption) body += '<div class="f-cap">' + esc(p.caption) + '</div>';
    var cg = '<colgroup>' + p.widths.map(function (w) { return '<col style="width:' + w + '%">'; }).join('') + '</colgroup>';
    var th = '<thead><tr>' + p.cols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead>';
    var rows = '';
    (p.fixed || []).forEach(function (r) { rows += '<tr>' + p.cols.map(function (c, i) { return '<td>' + esc(r[i] || '') + '</td>'; }).join('') + '</tr>'; });
    for (var i = 0; i < p.rows; i++) rows += '<tr>' + p.cols.map(function () { return '<td></td>'; }).join('') + '</tr>';
    body += '<table class="f-grid">' + cg + th + '<tbody>' + rows + '</tbody></table>';
  });
  return '<div class="form-page ' + (f.portrait ? 'portrait' : 'landscape') + '">' + head + body + '</div>';
}

function doPrint(html, portrait) {
  var area = document.getElementById('print-root');
  area.innerHTML = html;
  document.getElementById('page-style').textContent = '@page{size:A4 ' + (portrait ? 'portrait' : 'landscape') + ';margin:10mm}';
  document.body.classList.add('printing');
  setTimeout(function () {
    try { window.print(); } catch (e) { /* ignore */ }
  }, 50);
}

function pdfName(f) {
  var s = currentShop();
  return 'pdf/' + f.id + (s ? '--' + s.id + '-' + s.ops.indexOf(currentOp(s)) : '') + '.pdf';
}
var pdfBlob = null, pdfFor = '';
function prefetchPdf(url) {
  pdfBlob = null; pdfFor = url;
  if (!window.fetch) return;
  fetch(url).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (pdfFor === url) pdfBlob = b; }).catch(function () {});
}
function canShareFiles() {
  try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.pdf', { type: 'application/pdf' })] })); } catch (e) { return false; }
}
var standalone = (function () { try { return window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches); } catch (e) { return false; } })();
function mMsg(t) { var m = $('#m-msg'); if (m) { m.textContent = t; m.hidden = !t; } }
window.__dovForm = function (id) { var f = FORMS.filter(function (x) { return x.id === id; })[0]; doPrint(formHtml(f), f.portrait); };

var curForm = null;
function updPdf() { if (curForm) { prefetchPdf(pdfName(curForm)); renderPreview(); } }
function sharePdf(f) {
  var url = pdfName(f);
  mMsg('');
  var go = function (blob) { return navigator.share({ files: [new File([blob], url.split('/').pop(), { type: 'application/pdf' })], title: f.title }); };
  var p = (pdfBlob && pdfFor === url) ? go(pdfBlob) :
    fetch(url).then(function (r) { if (!r.ok) throw new Error('http'); return r.blob(); }).then(function (b) { pdfBlob = b; pdfFor = url; return go(b); });
  p.catch(function (e) {
    if (e && e.name === 'AbortError') return;
    if (e && e.name === 'NotAllowedError') { mMsg('Бланк готовий. Натисніть «Друкувати» ще раз.'); return; }
    mMsg('Не вдалося підготувати бланк. Перевірте інтернет і спробуйте ще раз.');
  });
}
function renderPreview() {
  var pv = $('#preview'); if (!pv || pv.hidden || !curForm) return;
  var f = curForm, holder = $('.pv-scroll', pv);
  holder.innerHTML = '<div class="pv-sheet"><div class="pv-page ' + (f.portrait ? 'pv-p' : 'pv-l') + '">' + formHtml(f) + '</div></div>';
  var page = $('.pv-page', holder), sheet = $('.pv-sheet', holder);
  var avail = holder.clientWidth - 16, w = page.offsetWidth, k = Math.min(1, avail / w);
  page.style.transform = 'scale(' + k + ')';
  sheet.style.width = (w * k) + 'px'; sheet.style.height = (page.offsetHeight * k) + 'px';
}
function closePreview() { var pv = $('#preview'); if (pv) pv.hidden = true; document.body.classList.remove('pv-open'); curForm = null; }
function doPrintCurrent() {
  var f = curForm; if (!f) return;
  if (isMobile || inApp) {
    if (canShareFiles()) return sharePdf(f);
    if (!standalone) { window.open(pdfName(f), '_blank'); return; }
  }
  doPrint(formHtml(f), f.portrait);
}
function printForm(id) {
  var f = FORMS.filter(function (x) { return x.id === id; })[0]; if (!f) return;
  var pv = $('#preview');
  if (!pv) {
    pv = document.createElement('div'); pv.id = 'preview';
    pv.innerHTML = '<div class="pv-top"><div class="pv-title"></div><div class="pv-shop"></div><p id="m-msg" class="warn" hidden></p></div>' +
      '<div class="pv-scroll"></div>' +
      '<div class="pv-bar"><button class="btn ghost" id="pv-back">← Назад</button><button class="btn" id="pv-print">🖨 Друкувати</button></div>';
    document.body.appendChild(pv);
    $('#pv-back').onclick = closePreview;
    $('#pv-print').onclick = doPrintCurrent;
    window.addEventListener('resize', renderPreview);
  }
  curForm = f; pv.hidden = false; document.body.classList.add('pv-open');
  $('.pv-title', pv).textContent = f.title;
  $('.pv-shop', pv).innerHTML = shopPicker() + (inApp ? '<p class="warn">Ви відкрили довідник усередині Viber/Telegram. Якщо друк не відкривається, натисніть ⋮ угорі → «Відкрити в браузері».</p>' : '');
  mMsg('');
  prefetchPdf(pdfName(f));
  renderPreview();
}

function showModal(h) { var m = $('#modal'); $('#modal .box').innerHTML = h; m.hidden = false; }
function hideModal() { $('#modal').hidden = true; }

// ---------- Прослухати (озвучка браузером) ----------
var TTS = window.speechSynthesis;
var tts = { chunks: [], i: 0, on: false, paused: false, token: 0, rate: parseFloat(store('tts-rate')) || 1, box: null };
var ABBR = { 'НАССР': 'ХАСП', 'ТТН': 'те-те-ен', 'ОПП': 'о-пе-пе', 'ППУ': 'пе-пе-у', 'ФОП': 'фоп', 'ТОВ': 'тов', 'ЄС': 'Євросоюз', 'ДСТУ': 'дсту', 'ГОСТ': 'гост', 'ВР': 'ве-ер', 'EFSA': 'ефса' };
function plur(n, one, few, many) {
  var x = Math.abs(parseInt(n, 10)) % 100, y = x % 10;
  if (x > 10 && x < 20) return many;
  return y === 1 ? one : (y >= 2 && y <= 4 ? few : many);
}
function degWord(n) {
  var x = Math.abs(parseInt(n, 10)) % 100, y = x % 10;
  if (/[.,]/.test(n)) return 'градуса';
  if (x > 10 && x < 20) return 'градусів';
  if (y === 1) return 'градус';
  if (y >= 2 && y <= 4) return 'градуси';
  return 'градусів';
}
function speakable(t) {
  t = ' ' + t + ' ';
  t = t.replace(/https?:\/\/\S+/g, ' ').replace(/(^|\s)(на\s)?[\w.-]+\.(gov\.ua|com\.ua|ua|eu|com|org)(?=[\s.,)]|$)/g, ' ').replace(/\s?·\s?/g, ', ');
  t = t.replace(/\s?\/\s?(?=\d+\s?(год|хв|діб))/g, ' протягом ');
  t = t.replace(/[\u{1F000}-\u{1FAFF}☀-➿️]/gu, ' ');
  t = t.replace(/(^|[^\p{L}\d])([+−-]?\d+)\s?…\s?(?=[+−-]?\d)/gu, '$1від $2 до ');
  t = t.replace(/([+−-])\s?(\d+)(?:\s?(?:…|–|—|\.\.\.)\s?([+−-]?)(\d+))?\s?°\s?C/g, function (m, s1, a, s2, b) {
    var w = function (s) { return s === '+' ? 'плюс ' : (s ? 'мінус ' : ''); };
    return b ? 'від ' + w(s1) + a + ' до ' + w(s2 || s1) + b + ' ' + degWord(b) : w(s1) + a + ' ' + degWord(a);
  });
  t = t.replace(/(\d+(?:[.,]\d+)?)\s?(?:–|—|-)\s?(\d+(?:[.,]\d+)?)\s?°\s?C/g, function (m, a, b) { return 'від ' + a + ' до ' + b + ' ' + degWord(b); });
  t = t.replace(/(\d+(?:[.,]\d+)?)\s?°\s?C/g, function (m, a) { return a + ' ' + degWord(a); });
  t = t.replace(/°\s?C/g, 'градусів');
  t = t.replace(/−\s?(\d)/g, 'мінус $1').replace(/(^|[\s(])\+(\d)/g, '$1плюс $2');
  t = t.replace(/(\d+)\s?(год|хв|кг)\.?(?!\p{L})/gu, function (m, n, u) {
    return n + ' ' + (u === 'год' ? plur(n, 'година', 'години', 'годин') : u === 'хв' ? plur(n, 'хвилина', 'хвилини', 'хвилин') : plur(n, 'кілограм', 'кілограми', 'кілограмів'));
  }).replace(/за кг/g, 'за кілограм');
  t = t.replace(/(^|[^\d.,])(\d+)\s?–\s?(\d)/g, function (m, p, x, y) { return p + (/від\s$/.test(p) ? '' : 'від ') + x + ' до ' + y; });
  t = t.replace(/eur-Lex,?/gi, '').replace(/при від/g, 'від');
  t = t.replace(/(\d)\s?%/g, '$1 відсотків');
  t = t.replace(/№\s?/g, 'номер ');
  t = t.replace(/і\/або/g, 'або').replace(/(^|[\s(])ст\.\s/g, '$1стаття ').replace(/(\d)\s?р\.(\s)/g, '$1 року$2');
  t = t.replace(/\s\/\s|(\p{L})\/(\p{L})/gu, function (m, a, b) { return a ? a + ' або ' + b : ' або '; });
  t = t.replace(/(^|[^\p{L}])([A-ZА-ЯІЇЄҐ]{2,})(?=[^\p{L}]|$)/gu, function (m, p, w) {
    if (ABBR[w]) return p + ABBR[w] + ' ';
    return /^[IVX]+$/.test(w) ? p + w : p + w.toLowerCase();
  });
  t = t.replace(/(^|\s)[-•]\s/g, '$1').replace(/[«»"*_|]/g, ' ').replace(/\s—\s/g, ', ').replace(/\s+/g, ' ').replace(/ -(\d)/g, ' $1').replace(/\s+([.,!?:;)])/g, '$1').replace(/[,:]?\s[—–](?=[.]|$)/g, '').replace(/[:,;]\./g, '.').trim();
  return t;
}
function splitText(t) {
  var parts = [], out = [];
  t.split(/(?<=[.!?])\s+/).forEach(function (p) {
    if (parts.length && /^\d+\.$/.test(parts[parts.length - 1])) parts[parts.length - 1] += ' ' + p; else parts.push(p);
  });
  parts.forEach(function (p) {
    p = p.trim(); if (!p) return;
    while (p.length > 220) { var cut = p.lastIndexOf(',', 200); if (cut < 60) cut = p.lastIndexOf(' ', 200); if (cut < 60) cut = 200; out.push(p.slice(0, cut + 1)); p = p.slice(cut + 1).trim(); }
    if (p) out.push(p);
  });
  return out;
}
// Збирає фрагменти тексту з блоків картки; el — що підсвічувати під час читання
function collect(root, list) {
  Array.prototype.forEach.call(root.children, function (el) {
    var tag = el.tagName;
    if (el.classList.contains('tts') || tag === 'H2') return;
    if (tag === 'OL' || tag === 'UL') {
      Array.prototype.forEach.call(el.children, function (li, k) { add(list, (tag === 'OL' ? (k + 1) + '. ' : '') + li.textContent, li); });
    } else if (el.classList.contains('tw')) {
      var heads = Array.prototype.map.call(el.querySelectorAll('thead th'), function (x) { return x.textContent.trim(); });
      Array.prototype.forEach.call(el.querySelectorAll('tbody tr'), function (tr) {
        var cs = Array.prototype.map.call(tr.children, function (td) { return td.textContent.trim(); });
        var s = cs[0] + (cs[0] && !/[.:!?]$/.test(cs[0]) ? ':' : '') + ' ' + cs.slice(1).map(function (c, i) { return c && heads.length > 2 && heads[i + 1] ? heads[i + 1] + ' — ' + c : c; }).filter(Boolean).join('. ');
        add(list, s, tr);
      });
    } else if (el.classList.contains('forms-row')) {
      add(list, Array.prototype.map.call(el.children, function (x) { return x.textContent.trim(); }).join(', ').replace(/:,/g, ':').replace(/\s+/g, ' '), el);
    } else add(list, el.textContent, el);
  });
}
function add(list, text, el) {
  var s = speakable(text); if (!s) return;
  if (!/[.!?:;]$/.test(s)) s += '.';
  splitText(s).forEach(function (c) { list.push({ t: c, el: el }); });
}
function ukVoices() { return TTS ? TTS.getVoices().filter(function (v) { return /^uk/i.test(v.lang); }) : []; }
function pickVoice() {
  var vs = ukVoices(), want = store('tts-voice');
  return vs.filter(function (v) { return v.name === want; })[0] || vs.filter(function (v) { return /Google|Natural|Online|Polina|Lesya/i.test(v.name); })[0] || vs[0] || null;
}
function voicesReady(cb) {
  if (!TTS) return cb();
  if (TTS.getVoices().length) return cb();
  var done = false, fin = function () { if (!done) { done = true; cb(); } };
  try { TTS.addEventListener('voiceschanged', fin, { once: true }); } catch (e) { TTS.onvoiceschanged = fin; }
  setTimeout(fin, 1200);
}
function ttsMsg(h) { var m = tts.box && $('.tts-msg', tts.box); if (m) { m.innerHTML = h || ''; m.hidden = !h; } }
var NO_VOICE = 'На цьому телефоні немає українського голосу для читання. Як додати (один раз):<br>' +
  '<b>Android:</b> Налаштування → Спеціальні можливості → Синтез мовлення (Text-to-speech) → Google → ⚙ → Встановити голосові дані → Українська.<br>' +
  '<b>iPhone:</b> Параметри → Універсальний доступ → Усний вміст → Голоси → Українська.<br>Потім оновіть сторінку.';
function ttsUI() {
  if (!tts.box) return;
  var play = $('.tts-play', tts.box), stop = $('.tts-stop', tts.box);
  var paused = tts.paused;
  play.textContent = tts.on ? '⏸ Пауза' : (paused ? '▶ Продовжити' : '🔊 ' + play.getAttribute('data-l'));
  stop.hidden = !tts.on && !paused;
  document.querySelectorAll('.tts-now').forEach(function (x) { x.classList.remove('tts-now'); });
  var c = tts.chunks[tts.i];
  if ((tts.on || paused) && c && c.el) c.el.classList.add('tts-now');
}
function ttsStop() {
  tts.token++; tts.on = false; tts.paused = false; tts.i = 0;
  if (TTS) try { TTS.cancel(); } catch (e) { /* ignore */ }
  ttsUI();
}
function ttsNext() {
  var my = ++tts.token;
  if (tts.i >= tts.chunks.length) { tts.on = false; tts.paused = false; tts.i = 0; ttsUI(); return; }
  var c = tts.chunks[tts.i];
  ttsUI();
  if (c.el && c.el.scrollIntoView) { var r = c.el.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 20) c.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  var u = new SpeechSynthesisUtterance(c.t);
  var v = pickVoice(); if (v) u.voice = v;
  u.lang = v ? v.lang : 'uk-UA'; u.rate = tts.rate;
  u.onend = function () { if (my !== tts.token || !tts.on) return; tts.i++; ttsNext(); };
  u.onerror = function (e) {
    if (my !== tts.token || !tts.on) return;
    if (e && (e.error === 'interrupted' || e.error === 'canceled')) return;
    tts.on = false; ttsUI();
    ttsMsg(e && e.error === 'language-unavailable' ? NO_VOICE : 'Не вдалося увімкнути читання. Спробуйте ще раз або відкрийте довідник у Chrome / Safari.');
  };
  TTS.speak(u);
}
function ttsToggle() {
  if (!TTS || !window.SpeechSynthesisUtterance) {
    ttsMsg(inApp ? 'У Viber/Telegram читання вголос не працює. Натисніть ⋮ угорі → «Відкрити в браузері».' : 'Цей браузер не вміє читати вголос. Відкрийте довідник у Chrome (Android) або Safari (iPhone).');
    return;
  }
  if (tts.on) { tts.token++; tts.on = false; tts.paused = true; try { TTS.cancel(); } catch (e) { /* ignore */ } ttsUI(); return; }
  voicesReady(function () {
    var all = TTS.getVoices();
    if (all.length && !ukVoices().length) { ttsMsg(NO_VOICE); return; }
    ttsMsg('');
    try { TTS.cancel(); } catch (e) { /* ignore */ }
    tts.on = true; tts.paused = false; ttsNext();
  });
}
// Панель «Прослухати»: root — що читати, label — напис на кнопці
function ttsBar(label) {
  return '<div class="tts"><div class="tts-row"><button class="btn tts-play" data-l="' + esc(label) + '">🔊 ' + esc(label) + '</button>' +
    '<button class="btn ghost tts-stop" hidden>⏹ Стоп</button>' +
    '<button class="chip tts-rate" title="Швидкість">' + String(tts.rate).replace('.', ',') + '×</button></div>' +
    '<p class="tts-msg warn" hidden></p></div>';
}
function ttsAttach(root, before) {
  ttsStop();
  tts.box = $('.tts', root);
  tts.chunks = [];
  before(tts.chunks);
  tts.i = 0; ttsUI();
  voiceSelect();
}
function voiceSelect() {
  var vs = ukVoices();
  if (tts.box && vs.length > 1 && !$('.tts-voice', tts.box)) {
    var sel = document.createElement('select'); sel.className = 'tts-voice'; sel.title = 'Голос';
    var cur = pickVoice();
    sel.innerHTML = vs.map(function (v) { return '<option' + (cur && cur.name === v.name ? ' selected' : '') + '>' + esc(v.name.replace(/^Microsoft\s+|\s+Online.*$|\s*\(.*\)$/g, '')) + '</option>'; }).join('');
    sel.onchange = function () { store('tts-voice', vs[sel.selectedIndex].name); };
    $('.tts-row', tts.box).appendChild(sel);
  }
}
document.addEventListener('click', function (e) {
  if (!tts.box || !tts.box.contains(e.target)) return;
  if (e.target.closest('.tts-play')) ttsToggle();
  else if (e.target.closest('.tts-stop')) ttsStop();
  else if (e.target.closest('.tts-rate')) {
    var R = [1, 1.25, 1.5, 0.85]; tts.rate = R[(R.indexOf(tts.rate) + 1) % R.length]; store('tts-rate', tts.rate);
    e.target.textContent = String(tts.rate).replace('.', ',') + '×';
    if (tts.on) { tts.token++; try { TTS.cancel(); } catch (x) { /* ignore */ } ttsNext(); }
  }
});
if (TTS) { try { TTS.getVoices(); TTS.addEventListener('voiceschanged', function () { voiceSelect(); }); } catch (e) { /* ignore */ } }
window.addEventListener('pagehide', function () { ttsStop(); });

// ---------- Маршрутизація ----------
function route() {
  ttsStop(); tts.box = null;
  var h = location.hash.replace(/^#/, '');
  window.scrollTo(0, 0);
  if (!h) return viewHome();
  if (h === 'blanky') return viewForms();
  if (h === 'yak') return viewHelp();
  if (h === 'qr') return viewQR();
  if (h === 'dokumenty-tochky') return tkView();
  if (/^tk:/.test(h)) { var ref = decodeURIComponent(h.slice(3)); if (tkKeys[ref.split('|')[0]]) return tkOpen(ref); location.replace('#dokumenty-tochky'); return; }
  if (/^q-/.test(h)) { var q = ALLQ.filter(function (x) { return 'q-' + x.id === h; })[0]; if (q) return viewQuestion(q); }
  var s = DATA.sections.filter(function (x) { return x.id === h; })[0]; if (s) return viewSection(s);
  viewHome();
}

document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-print]');
  if (b) { e.preventDefault(); printForm(b.getAttribute('data-print')); return; }
  var t = e.target.closest('[data-tk]'); if (t) { e.preventDefault(); location.hash = 'tk:' + encodeURIComponent(t.getAttribute('data-tk')); return; }
  if (e.target.id === 'tk-open') { e.preventDefault(); tkUnlock(); return; }
  if (e.target.id === 'modal') hideModal();
});
document.addEventListener('change', function (e) {
  if (e.target.id === 'pick-shop') { store('shop', e.target.value); var box = e.target.closest('.picker'); box.outerHTML = shopPicker(); updPdf(); }
  if (e.target.id === 'pick-op') { var s = currentShop(); if (s) store('op-' + s.id, e.target.value); updPdf(); }
  if ((e.target.id === 'pick-shop' || e.target.id === 'pick-op') && location.hash === '#dokumenty-tochky') tkView();
});
var sf = document.getElementById('search');
var timer;
sf.addEventListener('input', function () {
  clearTimeout(timer);
  timer = setTimeout(function () { var v = sf.value.trim(); if (v.length >= 2) viewSearch(v); else route(); }, 150);
});
document.getElementById('search-form').addEventListener('submit', function (e) { e.preventDefault(); sf.blur(); });
document.getElementById('home').addEventListener('click', function () { sf.value = ''; });
window.addEventListener('hashchange', function () { sf.value = ''; closePreview(); route(); });
route();

if ('serviceWorker' in navigator && !inFrame && location.protocol === 'https:') {
  try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) { /* ignore */ }
}
})();
