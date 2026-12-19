@AGENTS.md

# Портфоліо Світлани

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Анімації: GSAP (`gsap`, `@gsap/react`, плагін ScrollTrigger; деталі в розділі «Анімації»)
- Деплой: Vercel, підключений до GitHub-репозиторію `portfolio-demo`
- CMS: Keystatic; на живому сайті GitHub-режим, локально — локальний (деталі в розділі «Кейси»)

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш), тому перед кожним пушем питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. Огляд: Storybook → Foundations → Tokens. Стандартні кольори, розміри тексту, радіуси, пропорції й шрифти Tailwind скинуто: працюють лише токени нижче.

- **Кольори:** `canvas` (фон сторінки), `surface` (картки й поля), `line` (декоративні лінії, рамки карток), `accent` (декор: лінії, зірочки, стрілки; не для тексту), `accent-ink` (золотий текст), `ink` (основний текст, темні кнопки), `ink-muted` (приглушений текст, межа поля й кнопки без заливки), `danger` (текст і межа поля з помилкою), `sage` (смуга послуг, підкладка портрета; текст на ній лише `canvas` або `surface`).
- **Шрифти:** `font-serif` (Cormorant Garamond, основний, з кирилицею), `font-script` (Allura, лише латиниця). Підключення в `src/app/fonts.ts`.
- **Текст:** `text-caption`, `text-body`, `text-heading`, `text-lead`, `text-script`, `text-display`; для вузького екрана `text-script-sm` і `text-display-sm` (вмикай звичайний розмір з `md:`). Висота рядка, трекінг і жирність задані разом із розміром.
- **Радіуси:** `rounded-control` і `rounded-card` (прямі кути), `rounded-t-arch` (арка над портретом).
- **Пропорції:** `aspect-cover` (обкладинка роботи), `aspect-portrait` (портрет).
- **Відступи:** 2, 3, 4, 6, 8 у класах (8–32 px) і `section` між великими секціями.
- **Ширина контенту:** `max-w-content`.
- **Анімація:** `animate-emerge` (випливає знизу з прозорості, потім погойдується), `animate-float` (повільне погойдування), `animate-spin-slow` (повільне обертання). Завжди з `motion-safe:`.

## Анімації (GSAP)

- Рух на сайті (поява блоків при скролі, послідовна поява карток тощо) робимо на GSAP. Прості декоративні анімації з токенів (`animate-emerge`, `animate-float`, `animate-spin-slow`) лишаються в CSS.
- Підключення — один файл `src/animations/gsap.ts`: реєструє `useGSAP`, `ScrollTrigger` і `SplitText`, експортує їх, `gsap` і умови `MOTION_OK` / `MOTION_REDUCED`. Імпортуємо GSAP і плагіни лише звідси, не напряму з `gsap`.
- Код анімації живе в клієнтському компоненті (`"use client"`) поруч із тим, що він анімує: у теці компонента (`src/components/<Назва>/`) або поруч зі сторінкою (`src/app/(site)/[lang]/…`). Сторінки й layout лишаються серверними; анімований шматок виносимо в окремий клієнтський компонент.
- Лише через хук `useGSAP` з `scope` (ref на контейнер), не через `useEffect`: так анімації й ScrollTrigger прибираються самі, а селектори не чіпають чужі елементи. Обробники подій, що запускають анімацію, загортаємо в `contextSafe`.
- Завжди поважаємо «зменшити рух»: анімації всередині `gsap.matchMedia()` з умовою `MOTION_OK`; без неї вміст одразу видно в кінцевому стані.
- Вміст має бути видимий і без JavaScript: не ховаємо блоки в CSS чи розмітці, стартовий стан задаємо в GSAP (`gsap.from` / `fromTo`). Єдиний виняток — перший екран (нижче).
- Анімуємо `transform` і `opacity` (`x`, `y`, `scale`, `autoAlpha`), не ширину, висоту чи відступи. Розкриття фото — `clip-path`.

### Поява першого екрана

- Компонент `HeroReveal` (`src/animations/HeroReveal.tsx`) обгортає першу секцію кожної сторінки (головна, About, Contact, `/work`, сторінка кейсу; сам без розмітки, `display: contents`) і показує по черзі елементи з атрибутом `data-hero`: `label` (рукописний рядок, рядок з лінією й зірочкою, «All works»), `title` (по словах, SplitText), `text`, `actions` (кнопки, кожна в обгортці з атрибутом), `photo` (розкривається згори вниз), `extra` (плашка, факти — наостанок). Кілька елементів одного виду йдуть по черзі. Увесь вихід — до 1,5 с; моменти старту — у `AT` в компоненті.
- Нову сторінку оживляємо так само: секцію в `<HeroReveal>`, елементам — `data-hero`. Атрибут лише на тому, що має з'явитися; декор без атрибута стоїть одразу.
- Щоб екран не блимав, елементи `data-hero` сховані з першого кадру стилем у `globals.css` (лише коли рух не вимкнено). Без JavaScript їх одразу показує `<noscript>` у `(site)/[lang]/layout.tsx`, а якщо скрипт не запустився — запобіжна CSS-анімація за 2,5 с. Якщо на момент запуску елементи вже видимі, анімація не стартує.

### Зірочка за курсором

- Компонент `CursorStar` (`src/animations/CursorStar.tsx`), один раз у `(site)/[lang]/layout.tsx`. Золота зірочка пливе збоку від курсора (звичайний курсор лишається); над посиланням чи кнопкою більшає й навколо курсора розкривається коло; на клік розлітаються маленькі зірочки; над полем форми й поза вікном ховається.
- Лише для миші (`hover: hover` і `pointer: fine`) і коли рух не вимкнено. Декор: `aria-hidden`, `pointer-events-none`. Відступ, розліт і кількість зірочок — константи `OFFSET`, `BURST`, `SPARKS` на початку файлу.

## Компоненти

Кожен компонент лежить у `src/components/<Назва>/` разом з історією `<Назва>.stories.tsx`. Опис, параметри й стани — на сторінці Docs у Storybook.

- **Button** (`src/components/Button/Button.tsx`, Storybook: Components/Button). Кнопка або посилання (`href`). Варіанти `primary` (на `accent`, текст `ink`) і `secondary` (без заливки, межа `ink-muted`); розміри `md` і `lg`; `arrow` для стрілки. Вимкнена через `aria-disabled` (лишається у фокусі), пояснення в `disabledReason`. Не ставити на фон `sage`.
- **FormField** (`src/components/FormField/FormField.tsx`, Storybook: Components/FormField). Текстове поле з підписом над ним (`label`), однорядкове або багаторядкове для повідомлення (`multiline`, висота `rows`, за замовчуванням 5). Заливка `surface`, межа `ink-muted`; помилка через `error` і `errorMessage` (межа, іконка й текст `danger`, зв'язані через `aria-describedby`; перед текстом візуально прихований префікс для скрінрідера мовою з `lang`: `en` (за замовчуванням) — «Error:», `uk` — «Помилка:»; текст помилки пиши тією самою мовою); `required` додає зірочку; `disabled` — звичайний атрибут, поле не у фокусі. `autoComplete` для автозаповнення (став на ім'я, email, телефон). `hint` — підказка під полем, поки немає помилки (при помилці її місце займає текст помилки). Власний `id`, щоб посилатися на поле зі зведення помилок; текст помилки має id `<id>-error`. Значення задається `defaultValue`.
- **WorkCard** (`src/components/WorkCard/WorkCard.tsx`, Storybook: Components/WorkCard). Картка роботи: обкладинка `aspect-cover`, назва, короткий опис; уся картка — посилання (`href`). Обкладинка в `image`: імпорт з `src/assets` або шлях від `public` (так її дає Keystatic, `/images/work/<slug>/…`); опис картинки в `imageAlt`; `unoptimized` — показати обкладинку без оптимізації Next (лише для картинок превʼю з GitHub). Зараз у `src/assets/work-cover-example.jpg` лише заглушка.
- **Navigation** (`src/components/Navigation/Navigation.tsx`, Storybook: Components/Navigation). Головне меню в шапці. Пункти в `items` (за замовчуванням п'ять розділів сайту), поточний задається `activeHref` (`aria-current="page"`, підкреслення `accent`). До 768 px меню згортається в кнопку «Menu»: список відкривається поверх контенту, закривається Escape, кліком поза меню або вибором пункту. Тексти мовою сторінки: `ariaLabel`, `menuLabel` (кнопка, за замовчуванням «Menu»), `closeLabel` («Close»). Не ставити на фон `sage`.
- **LanguageSwitcher** (`src/components/LanguageSwitcher/LanguageSwitcher.tsx`, Storybook: Components/LanguageSwitcher). Перемикач мови EN / UK у шапці. `current` — мова сторінки (підкреслення `accent`, `aria-current`); `available` — мови, версії якими вже є (за замовчуванням лише `en`). Недоступна мова вимкнена, не посилання, з підказкою «скоро» її мовою. `hrefs` — адреса для кожної мови (на сайті — та сама сторінка іншою мовою), `ariaLabel` — назва для скрінрідера мовою сторінки. Не ставити на фон `sage`.
- **Badge** (`src/components/Badge/Badge.tsx`, Storybook: Components/Badge). Кругла декоративна плашка зі словами в колонку (`words`) і зірочкою, заливка `line` з прозорістю 60 %. `animated` вмикає `animate-emerge` і обертання зірочки. До 768 px зменшена до 75 %. Позиціонування передавай через `className`. Прихована від скрінрідера; не став над темним строкатим фото.

## Мови (EN / UK)

- Англійська без префікса (`/`, `/work`), українська з `/uk` (`/uk`, `/uk/work`). Усередині сайт — сегмент `[lang]` (`en` | `uk`), обидві мови генеруються статично.
- `src/proxy.ts`: адреси без префікса переписує на `/en/…` (у браузері адреса не змінюється), `/en/…` переадресовує (308) на адресу без префікса, `/uk/…` пропускає. Не чіпає `api`, `keystatic`, `storybook`, `_next` і файли.
- `src/i18n/`: `config.ts` (мови, `localePath(locale, path)` — адреса потрібною мовою, `stripLocale`), `server.ts` (`getLocale`/`getDictionary` з `next/root-params`, лише в серверних компонентах), `metadata.ts` (`alternatesFor` — canonical і hreflang), `Accent.tsx` (заголовок із золотим словом).
- Усі тексти сайту — `src/i18n/dictionaries/en.ts` і `uk.ts` (однакова структура, тип `Dictionary` з `en.ts`). Українська — у жіночому роді. Нового тексту в коді сторінок не пишемо: додаємо ключ в обидва файли.
- Перемикач мови в шапці веде на ту саму сторінку іншою мовою.
- У Allura немає кирилиці: на `<html lang="uk">` `.font-script` набирається курсивом Cormorant (правило в `globals.css`, курсив підключено в `fonts.ts`).

## Форма заявки

- Розділ `#contacts` на головній, форма в `src/app/(site)/[lang]/_home/ContactForm.tsx`. Перевірки (`validateContact`) спільні для браузера й сервера, тексти форми — у файлах мов (`form`): `src/app/(site)/[lang]/_home/contact-validation.ts`.
- Серверна функція (Server Action) `sendContactRequest` у `src/app/(site)/[lang]/_home/contact-actions.ts`: після перевірки полів (мовою з прихованого поля `lang`) і пастки для ботів надсилає лист через Resend (`resend.emails.send`). Від «Портфоліо <onboarding@resend.dev>» на адресу зі змінної `CONTACT_TO_EMAIL` (пошта акаунта Resend: з тестовою адресою `onboarding@resend.dev` Resend шле лише на неї), `replyTo` — пошта відвідувача, текст листа простим текстом. Публічна пошта для повідомлення про збій — `CONTACT_EMAIL` у `contact-validation.ts`.
- Змінні `RESEND_API_KEY` і `CONTACT_TO_EMAIL`: локально в `.env.local`, на сайті — у змінних середовища проєкту на Vercel. Без будь-якої з них форма показує збій. Клієнт Resend створюється всередині серверної функції. Ключ у код не записуємо.
- Будь-який збій (немає ключа, виняток, `error` у відповіді Resend) — форма лишається з введеним, над нею повідомлення `sendFailed`; сама помилка йде в `console.error` на сервері (термінал dev-сервера, логи Vercel), без ключа.
- Файли `.env*` не відкриваємо й не читаємо; вони в `.gitignore`.

## Кейси (Keystatic)

- Адмінка: `/keystatic`, інтерфейс англійською. Режим сховища вибирається в `keystatic.config.ts`:
  - **Живий сайт** (продакшн-збірка, `NODE_ENV=production`) — GitHub-режим, репозиторій `svitlanashytyk4-create/portfolio-demo`. Вхід через GitHub; кожне збереження — коміт одразу в `main` (гілок не створюємо), після нього Vercel передеплоює сайт. Потрібні змінні на Vercel: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (їх дає створення GitHub App з екрана налаштування Keystatic). Без них збірка проходить, а адмінка на сайті показує помилку.
  - **Локально** (`npm run dev`, http://localhost:3000/keystatic) — локальний режим: зміни пишуться у файли проєкту, у Git їх комітимо як звичайний код.
  - **GitHub-режим локально** — окремий запуск dev зі змінною `NEXT_PUBLIC_KEYSTATIC_GITHUB=1` (у PowerShell: `$env:NEXT_PUBLIC_KEYSTATIC_GITHUB="1"; npm run dev`), адмінка на http://127.0.0.1:3000/keystatic. Потрібен, щоб створити GitHub App; у `next.config.ts` для цього `allowedDevOrigins: ["127.0.0.1"]`.
- API-обробник Keystatic створюється при першому запиті, а не під час імпорту, щоб збірка не падала без змінних GitHub-режиму. Вимкнення адмінки в продакшені не додаємо.
- Конфіг: `keystatic.config.ts` у корені проєкту. Колекція `work` («Work» в адмінці): назва, slug, роль, рік, порядок, теги, короткий опис, обкладинка з alt, текст кейсу (`fields.markdoc`: текст і картинки впереміш), українська версія (`uk`: назва, роль, теги, короткий опис, alt обкладинки, текст кейсу; порожнє поле — на сайті береться англійське), чернетка, картинка для шерингу (OG). Редактор `entryLayout: "content"`: документ по центру, решта полів збоку. У списку кейсів — колонки «Order» і «Draft».
- Slug — окреме поле (`slugField: "slug"`), вписується вручну: лише латиниця в нижньому регістрі, цифри й дефіс (регулярний вираз у конфігу). Він же ім'я файлу кейсу й частина адреси `/work/<slug>`; у самому файлі його немає.
- Порядок — обов'язкове ціле число від 1; що номери не повторюються, Keystatic не перевіряє — стежимо самі. Чернетка за замовчуванням вимкнена; кейс з чернеткою на сайті не показуємо.
- Кейси: `src/content/work/<slug>.mdoc` (поля у frontmatter, текст кейсу під ним); український текст кейсу — окремим файлом `src/content/work/<slug>/uk/content.mdoc`.
- Картинки кейсів (обкладинка, OG, картинки в тексті): `public/images/work/<slug>/`, на сайті `/images/work/<slug>/…`. Теку з slug Keystatic додає сам.
- Сторінка робіт `/work`: `src/app/(site)/[lang]/work/page.tsx`. Вступ (рукописне «Selected projects», заголовок «Works with a story») і праворуч арка зі змістом — номери й назви кейсів, посилання на рядки нижче. Далі опубліковані кейси за «Order» великими рядками з номером 01, 02…: обкладинка в рамці й текст (теги, назва до « — » і підзаголовок після, опис, роль і рік, кнопка «View case study»); від 1024 px обкладинка чергується ліворуч / праворуч, вужче — над текстом. Унизу світла панель «Have a project in mind?» з кнопкою на `/#contacts` (не `sage`: нижче оливковий футер). У превʼю чернетки позначені «Draft». Поки кейсів немає — плашка «Case studies are on their way» з кнопкою на `/contact`. Сюди ведуть пункт меню «Works», кнопка «View my work» на першому екрані головної й кнопка «View all works» у розділі «Роботи» на головній.
- Розділ «Роботи» на головній (`#works`, між «Послугами» й «Заявкою»): `src/app/(site)/[lang]/_home/HomeWorks.tsx`. Заголовок «Recent projects», перші три опубліковані кейси за «Order» картками `WorkCard` і кнопка «View all works» (`secondary`, на `/work`). Без опублікованих кейсів розділу немає. На головній загорнутий у `<Suspense>` із заглушкою `HomeWorksFallback`; на сайті розділ уже в статичному HTML.
- Сторінка кейсу `/work/<slug>`: `src/app/(site)/[lang]/work/[slug]/page.tsx`. Згори вниз: посилання «All works» (`/work`), назва, короткий опис, рядок Role / Year / Tags, обкладинка, текст кейсу вужчою колонкою (8 із 12 від 768 px), заклик написати. Заголовок і опис для пошуку — з назви й короткого опису, картинка для шерингу — OG або обкладинка. Чернетка й неіснуючий slug — 404.
- Читання кейсів: `src/app/(site)/[lang]/work/_data/works.ts` (`getWorks` — кейси за «Order» для /work і головної, `getWork` — один кейс, `getPublishedSlugs` — для `generateStaticParams`; поза превʼю — Keystatic reader з файлів проєкту, `"use cache"`, лише опубліковані). Кеш на сайті «max» (кейси змінюються лише з деплоєм), у dev — «seconds», щоб збережене в локальній адмінці з'являлось після оновлення сторінки; через це обидві сторінки мають `instant = false`. Текст кейсу рендерить `src/app/(site)/[lang]/work/_data/CaseContent.tsx` (Markdoc, пакет `@markdoc/markdoc`; стилі тегів там само, картинки в тексті — `next/image`).
- Усі опубліковані кейси генеруються під час збірки (`generateStaticParams`). З Cache Components список не може бути порожнім, тож поки кейсів немає, генерується заглушка `/work/__no-cases-yet__`, яка віддає 404. На сторінці кейсу `instant = false` ще й для того, щоб неіснуючий slug віддавав справжній 404. Файли кейсів додано в серверну функцію через `outputFileTracingIncludes` у `next.config.ts`.
- Превʼю чернеток (Next.js Draft Mode). Кнопка превʼю в редакторі кейсу (`previewUrl` колекції) відкриває `/api/preview/start?slug=<slug>` (`src/app/(site)/api/preview/start/route.ts`): у GitHub-режимі пускає лише з cookie `keystatic-gh-access-token` (ставить Keystatic після входу) і правом push у репозиторій (перевірка через GitHub API), без входу — на `/keystatic`; у локальному режимі без перевірки. Вмикає Draft Mode і відкриває `/work/<slug>`.
  - У превʼю кеш не діє: `getWorks`/`getWork` читають наживо разом із чернетками — у GitHub-режимі з гілки `main` через `createGitHubReader` тим самим токеном (видно зміни до деплою), локально — з файлів. Якщо GitHub не відповів — показують опубліковане, помилка в `console.error`.
  - Картинки з GitHub у превʼю віддає `/api/preview/asset/images/…` (`src/app/(site)/api/preview/asset/[...path]/route.ts`, лише в превʼю й з токеном); такі картинки рендеряться з `unoptimized` (`isPreviewAsset`).
  - Плашка `src/app/(site)/[lang]/_preview/PreviewBanner.tsx` (у `(site)/[lang]/layout.tsx`, у `<Suspense>`; прилипає до низу, текст українською) з кнопкою «Вийти з превʼю» — серверна дія `exitPreview` у `_preview/preview-actions.ts`: вимикає превʼю, лишає на сторінці, а з чернетки повертає на `/work` (або `/uk/work`). Без токена (вхід закінчився) плашка просить увійти знову.
  - Окремого токена чи секрету немає. Спільні константи й перевірка доступу: `src/app/(site)/[lang]/work/_data/preview.ts`. Поза превʼю сторінки статичні, чернеток ніде не видно.
- Файли адмінки: `src/app/(admin)/keystatic/` (свій кореневий layout і порожня сторінка) і API `src/app/(admin)/api/keystatic/[...params]/route.ts`.

## Структура app

- Два кореневі layout через route groups (теки в дужках на адресу не впливають): сайт — `src/app/(site)/`, адмінка — `src/app/(admin)/`. Спільного `src/app/layout.tsx` немає. Перехід між сайтом і адмінкою — повне перезавантаження сторінки.
- Сайт лежить у `src/app/(site)/[lang]/` (кореневий layout з `<html lang>`); поза `[lang]` лише `api`. Нові сторінки сайту клади в `src/app/(site)/[lang]/`. `globals.css` і `fonts.ts` лишаються в `src/app/` (їх імпортує й Storybook).

## Правила

- Шапка і футер — лише в `src/app/(site)/[lang]/layout.tsx`, сторінки їх не повторюють. В адмінці їх немає.

## Посилання

- План сайту: [docs/site-plan.md](docs/site-plan.md)
- Спільне для всіх сторінок (шапка, футер, обгортка): [docs/layout.md](docs/layout.md)
- Сайт: https://portfolio-demo-khaki-seven.vercel.app
- Storybook (токени й компоненти): https://portfolio-demo-khaki-seven.vercel.app/storybook, локально `npm run storybook` → http://localhost:6006. Збирається в `public/storybook` командою `npm run build`; тека в `.gitignore`, вручну не редагуй.
