# Документи про якість від постачальників (декларації виробника, сертифікати) — сторінка yakist/ довідника магазинів.
# Оновлення раз на 2 тижні: нові PDF кладемо в yakist/d/<id>.pdf (повернуті і стиснуті), правимо DOCS, запускаємо python3 src/gen_yakist.py .
# group: ryba | more | ikra | inshe. cards: id карток p/, до яких документ стосується. sum: коротко з документа (необовʼязково).
UPDATED = '02.12.2026'
DOCS = [
    {'id': 'brotola-nototeniia-barabulka-king-klip', 'title': 'Бротола тушка с/м, нототенія тушка с/м, барабулька ціла с/м, кінг кліп тушка с/м, кижуч', 'group': 'ryba',
     'cards': ['brotola-svizh'], 'sum': 'Бротола (Brotula barbata): країна походження Сенегал; виробництво 15.03–07.04.2026; термін придатності 24 місяці.'},
    {'id': 'kambala-bg', 'title': 'Камбала с/м без голови', 'group': 'ryba',  # інший постачальник, не картка kambala-svizh (з головою)
     'sum': 'Камбала американська (Hippoglossoides platessoides), б/г: Естонія, Литва; район вилову FAO 27 (Північно-Східна Атлантика); виробництво 10.11.2025, 11.12.2025, 08.09.2026; термін придатності 24 місяці; зберігання −18 °C.'},
    {'id': 'bychok-14', 'title': 'Бичок цілий с/м, 14 см', 'group': 'ryba'},
    {'id': 'bychok-18', 'title': 'Бичок цілий с/м, 18 см', 'group': 'ryba'},
    {'id': 'kyzhuch', 'title': 'Кижуч', 'group': 'ryba'},
    {'id': 'moiva-oseledets-file', 'title': 'Мойва ціла, оселедець філе', 'group': 'ryba'},
    {'id': 'oseledets-file', 'title': 'Оселедець філе', 'group': 'ryba'},
    {'id': 'oseledets-matie', 'title': 'Оселедець Матьє', 'group': 'ryba'},
    {'id': 'pangasius-file', 'title': 'Пангасіус філе с/м', 'group': 'ryba'},
    {'id': 'pangasius-navico', 'title': 'Пангасіус філе і стейк с/м — Nam Viet (NAVICO), через Комбінат-Черкаси', 'group': 'ryba', 'cards': ['pangasius-file-svizh', 'pangasius-steik-svizh'], 'sum': 'Вʼєтнам; виробництво 06.04.2026; термін придатності до 06.04.2028; −18 °C.'},
    {'id': 'saira', 'title': 'Сайра с/м', 'group': 'ryba'},
    {'id': 'telapiia-file', 'title': 'Тиляпія філе с/м', 'group': 'ryba'},
    {'id': 'tunets-yeskolar-file', 'title': 'Тунець філе, есколар філе с/м', 'group': 'ryba'},
    {'id': 'khek', 'title': 'Хек (мерлуза) патраний б/г, 100–200 г', 'group': 'ryba'},
    {'id': 'chekhon', 'title': 'Чехонь с/м непатрана', 'group': 'ryba'},
    {'id': 'lyashch-cherkasy', 'title': 'Лящ с/м — Комбінат-Черкаси', 'group': 'ryba', 'cards': ['lyashch-svizh'], 'sum': 'Декларація виробника ТОВ «Комбінат-Черкаси», Україна; виготовлено 01.12.2026; не вище −18 °C, 18 місяців; ТУ У 10.2-37551531-002:2024.'},
    {'id': 'stavryda-camanchaca', 'title': 'Ставрида чилійська б/г с/м (Jack Mackerel HGT 600+) — Camanchaca', 'group': 'ryba', 'cards': ['stavryda-svizh'], 'sum': 'Сертифікат якості і декларація № 3545: CAMANCHACA S.A., Чилі (Trachurus murphyi); виробництво 07.2026, придатна до 07.2028; −18 °C.'},
    {'id': 'losos-shmatky-stripsy-khrebty', 'title': 'Лосось: шматки без шкіри, стріпси, хребти', 'group': 'ryba'},
    {'id': 'losos-fram', 'title': 'Лосось тримінги, брюшки, шматки с/м — Fram Seafood (Норвегія)', 'group': 'ryba', 'cards': ['losos-shmatky-svizh'], 'sum': 'Виробник 1814salmon AS, Норвегія; виробництво 26.02–23.06.2026; 2 роки від дати виробництва; −18 °C.'},
    {'id': 'losos-farsh', 'title': 'Лосось: підшкірне мʼясо (фарш)', 'group': 'ryba'},
    {'id': 'losos-grandluka', 'title': 'Лосось: брюшки, фарш, підшкірне мʼясо, хребти с/м — Grandluka (Литва)', 'group': 'ryba', 'cards': ['losos-farsh-svizh'], 'sum': 'Виробники UAB «Vičiūnai ir partneriai», UAB «Frigolita», Литва; аквакультура (Salmo salar); виробництво 01–05.2026; 12 місяців.'},
    {'id': 'dorada-okhol', 'title': 'Дорада охолоджена', 'group': 'ryba'},
    {'id': 'lavrak-okhol', 'title': 'Лаврак (сибас) охолоджений', 'group': 'ryba'},
    {'id': 'losos-okhol', 'title': 'Лосось охолоджений патраний з головою', 'group': 'ryba'},
    {'id': 'forel-okhol', 'title': 'Форель охолоджена патрана з головою', 'group': 'ryba'},
    {'id': 'som-klariievyi-okhol', 'title': 'Сом кларієвий охолоджений патраний з головою', 'group': 'ryba'},
    {'id': 'kalmar-tuby', 'title': 'Кальмар туби с/м', 'group': 'more'},
    {'id': 'krevetka', 'title': 'Креветка сира ціла с/м', 'group': 'more'},
    {'id': 'morskyi-kokteil', 'title': 'Морський коктейль', 'group': 'more'},
    {'id': 'ikra-kety', 'title': 'Ікра кети', 'group': 'ikra'},
    {'id': 'ikra-moivy', 'title': 'Ікра мойви с/м', 'group': 'ikra'},
    {'id': 'ikra-foreli-norven', 'title': 'Ікра форелі Norven', 'group': 'ikra'},
    {'id': 'burhery-palychky', 'title': 'Бургери, палички рибні с/м', 'group': 'inshe'},
    {'id': 'vakame', 'title': 'Салат з маринованих водоростей вакаме, морожений', 'group': 'inshe'},
]
GROUPS = [('ryba', 'Риба: свіжоморожена і охолоджена'), ('more', 'Морепродукти'), ('ikra', 'Ікра'), ('inshe', 'Інше')]
