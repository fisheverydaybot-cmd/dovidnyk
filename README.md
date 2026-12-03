# Довідник НАССР · Риба Щодня

Довідник для працівників магазинів: питання-відповіді, бланки для друку, QR-наклейки.

Адреса: https://fisheverydaybot-cmd.github.io/dovidnyk/

- Текст довідника: `src/content.md` (з документа «Довідник НАССР для працівників магазинів»).
- Зібрати сайт: `python3 src/build.py .` (створює `index.html` у корені).
- Згенерувати PDF бланків (для друку з телефона): `node src/gen_pdf.js .` (потрібен Playwright; створює папку `pdf/`).
- Картки продукції для покупців (QR на етикетці): дані в `src/products.py`, зібрати `python3 src/gen_products.py .` (потрібен пакет segno). Створює `p/<id>/`, список `p/` («Картки риби»: пошук, групи за рибою / за обробкою) і аркуш QR `p/qr.html`, а також `src/cards.json` — його `src/build.py` вставляє в довідник (плитка «Картки риби» і картки в пошуку). Після зміни карток запускайте спершу gen_products.py, потім build.py.
- Довідка про рибу (родина, де ловлять, користь) — `FISH` у `src/products.py`; картка показує її і список інших продуктів з цієї риби.
- Етикетки цеху (Zebra LP 2824 Plus, 57×41 мм) з QR на картку: дані в `src/etyketky.py`, зібрати `python3 src/gen_etyketky.py <папка>` (pillow, reportlab, segno; шрифт Carlito). Створює PDF, ZPL і PNG кожної етикетки; з `--site vyrobnytstvo/etyketky` ще й сторінку «Етикетки» в довіднику цеху (пошук і друк на Zebra).
- QR-генератор: qrcode-generator (Kazuhiko Arase, MIT).

- QR-наклейки 57×41 мм на зворотний бік цінників (свіжоморожена риба): `python3 src/gen_qr_naklejky.py <папка>` — PDF (друк з Edge), ZPL, PNG.

## Довідник для виробництва (цех)

Адреса: https://fisheverydaybot-cmd.github.io/dovidnyk/vyrobnytstvo/

- Текст: `src/vyrobnytstvo/content.md`, бланки і цех: `src/vyrobnytstvo/data.js`, блок-схеми: `src/vyrobnytstvo/img/`.
- Рушій спільний з довідником магазинів (`src/app.js`, `src/template.html`).
- Зібрати: `python3 src/vyrobnytstvo/build.py vyrobnytstvo`, PDF бланків: `node src/vyrobnytstvo/gen_pdf.js vyrobnytstvo`.

## Документи про якість (yakist/)

- Декларації виробника і сертифікати постачальників для продавців: показати покупцю, поділитися файлом, надрукувати. Список — `src/yakist.py`, файли — `yakist/d/<id>.pdf` (сторінки повернуті, стиснуті до ~100 КБ). Зібрати: `python3 src/gen_yakist.py .` (потрібен pdftoppm; створює перегляд `yakist/v/<id>/` — сторінки картинками з кнопкою «Назад»), потім `python3 src/build.py .` (плитка на головній). Оновлення — раз на 2 тижні.

## Документи точки (#dokumenty-tochky)

- Продавець обирає магазин і оператора і бачить, що має лежати в папці РРО біля каси (посвідчення, довідка про опломбування, КОРО, РК, Z-звіти), і скани цих документів. Скан не замінює паперовий документ.
- Скани на публічному сайті лежать **тільки зашифрованими** (AES-256-GCM, ключ з коду точки через PBKDF2). Код точки знають лише працівники цієї точки; телефон запамʼятовує його.
- Оновити скани: `python3 src/gen_tochky.py <папка сканів> <codes.json> .` (пакет cryptography), потім `python3 src/build.py .`. Імена сканів і формат codes.json — у шапці `src/gen_tochky.py`. **codes.json і незашифровані скани не комітити.** Кожен запуск створює нові файли в `tochky/d/` і перешифровує все.
