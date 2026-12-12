# Спільне для всіх сторінок

Шапка, футер і обгортка сторінки живуть лише в `src/app/(site)/[lang]/layout.tsx`. Next.js показує цей файл навколо кожної сторінки сайту обома мовами (усе в `src/app/(site)/[lang]/`), тож сторінки їх не повторюють: у `page.tsx` лише `<main>` зі своїм вмістом. Адмінка Keystatic (`/keystatic`) має окремий кореневий layout у `src/app/(admin)/keystatic/layout.tsx`, без шапки й футера.

## Обгортка

- `<div id="home">` з шириною `max-w-content` по центру й полями `px-4` (від 768 px — `px-8`).
- `id="home"` — ціль посилань «на початок сторінки» (`/#home`).
- На `<body>` — `overflow-x-clip`, щоб декор не давав горизонтальної прокрутки.

## Шапка

Рядок `<header>` з відступом зверху `pt-8`:

1. **Логотип** «Svitlana Design» (`text-caption`, великі літери) — посилання на `/#home` (в українській версії `/uk#home`).
2. **Тонка лінія** кольору `accent` (лише від 1024 px).
3. **Головне меню** — компонент `Navigation`. Пункти в `src/components/Navigation/nav-items.ts`: Home, About me, Services, Works, Contacts → `/#home`, `/about` (сторінка «Про мене»), `/#services`, `/work` (сторінка робіт), `/contact` (сторінка «Контакти»). Українські пункти й адреси з `/uk` — у `src/app/(site)/[lang]/_home/nav.ts`. Меню вставляє `src/app/(site)/[lang]/_home/HeaderNav.tsx`: активний пункт визначається за адресою сторінки (`currentNavHref` у `nav-items.ts`) — Home на головній, About me на `/about`, Works на `/work` і на сторінках кейсів `/work/<slug>`, Contacts на `/contact`. До 768 px меню згортається в кнопку «Menu».
4. **Друга лінія** `accent` (лише від 1024 px).
5. **Перемикач мови** — компонент `LanguageSwitcher` у `src/app/(site)/[lang]/_home/HeaderLanguage.tsx`. Обидві мови доступні; перемикач веде на ту саму сторінку іншою мовою (`/work` ↔ `/uk/work`).
6. **Зірочка** `accent` (лише від 1024 px).

До 1024 px логотип стоїть ліворуч, а меню й перемикач мови — разом праворуч (`mr-auto` на логотипі).

## Футер

Компонент `Footer` у `src/app/(site)/[lang]/_home/Footer.tsx`, стоїть після вмісту сторінки.

- Смуга `sage` з відступом зверху `section` і внутрішніми полями `p-8`. Текст лише `canvas` і `surface`.
- **Три колонки** (від 768 px; на телефоні одна під одною), вміст кожної вирівняний по центру:
  1. «Svitlana Design» (посилання на `/#home`), рукописне «Design that makes sense», рядок «Clients in Ukraine and worldwide» із зірочкою.
  2. Меню з тими самими пунктами, що й у шапці (`nav.ts`), у `src/app/(site)/[lang]/_home/FooterNav.tsx`. Пункт поточної сторінки підкреслений `accent` і має `aria-current="page"`: Home на головній, About me на `/about`, Contacts на `/contact`.
  3. «Contacts»: WhatsApp (`https://wa.me/491754909291`), Telegram (`https://t.me/SvitlanaShytyk`) — у новій вкладці; Email (`mailto:svitlanashytyk4@gmail.com`).
- **Нижній рядок** під тонкою лінією: «© [рік] Svitlana Design» і «Back to top» із зірочкою (посилання на `/#home`). Рік кешується й оновлюється сам.
- **Гілочка** праворуч, напівпрозора, кольору `line` — лише від 768 px.

## Правила

- Якорі в шапці й футері пишемо з `/`: `/#about`, а не `#about`. Так посилання працюють з будь-якої сторінки, не лише з головної.
- Пункти «About me» і «Contacts» ведуть на сторінки `/about` і `/contact`, решта — на розділи головної.
- Посилання на `/` в шапці й футері — через `Link` з `next/link` (цього вимагає лінтер Next); вигляд той самий, що й у звичайного `<a>`.
- Активний пункт у шапці й футері визначає одна функція `currentNavHref`; для нової сторінки з пунктом у меню нічого додатково робити не треба.
