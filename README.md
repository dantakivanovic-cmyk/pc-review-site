# PC review — сайт и API

Сайт магазина сборки ПК в Алексеевке: тёмный редакционный дизайн, каталог готовых сборок, форма заявки, политика конфиденциальности.

- **Сайт** — статика в `docs/`, публикуется на GitHub Pages.
- **API** — Cloudflare Worker + база D1 в `worker/`.
- **Релей** — Google Apps Script в `relay/`: `*.workers.dev` из России блокируется, поэтому сайт обращается к Apps Script, а он — к Worker.
- **Заявки** сохраняются в D1 и дублируются письмом на `pc-review@gmail.com` и сообщением в ВК. Сейчас ВК работает через групповой токен из старого проекта; токен рекомендуется перевыпустить.

## Структура

```
PC-review-site/
├─ docs/                    ← статический сайт (GitHub Pages)
│  ├─ index.html            Главная
│  ├─ katalog.html          Каталог и фильтры
│  ├─ kontakti.html         Контакты и форма
│  ├─ privacy.html          Политика конфиденциальности
│  ├─ 404.html
│  ├─ style.css
│  ├─ main.js
│  ├─ assets/               Фото сборок, favicon
│  ├─ robots.txt
│  ├─ sitemap.xml
│  ├─ site.webmanifest
│  └─ .nojekyll
├─ worker/                  ← API для Cloudflare
│  ├─ index.js              Обработчики API
│  ├─ schema.sql            Таблицы D1
│  ├─ wrangler.toml
│  └─ package.json
├─ relay/                   ← прокси Apps Script
│  ├─ Code.gs
│  └─ README.md
├─ preview.ps1              Локальный предпросмотр без Node.js
├─ .gitignore
└─ README.md
```

## Локальный предпросмотр

```powershell
powershell -ExecutionPolicy Bypass -File .\preview.ps1
```

Откроется `http://localhost:8787/`. Адрес API уже прописан в `docs/*.html`, поэтому локальный предпросмотр будет отправлять реальные заявки в рабочую базу. Для вёрстки без отправки временно очистите `<meta name="api-base">`.

## Публикация сайта (GitHub Pages)

1. Репозиторий: `https://github.com/dantakivanovic-cmyk/pc-review-site`.
2. **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**;
   - Branch: **main**, папка **/docs**.
3. Сайт: `https://dantakivanovic-cmyk.github.io/pc-review-site/`.

Папка `docs/` выбрана специально: GitHub Pages не отдаёт исходники API и README.

## API на Cloudflare Workers

Нужен аккаунт Cloudflare (бесплатный). База D1 на бесплатном плане: 5 ГБ, этого с запасом хватает для заявок и счётчика.

### Вариант 1 — через панель Cloudflare (без Node.js)

1. Войдите в [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages → Create → Workers → Create Worker**.
2. Имя воркера: `pc-review-api`. Нажмите **Deploy**, затем **Edit code**.
3. Вставьте содержимое `worker/index.js` вместо шаблона и нажмите **Deploy**.
4. **Storage & Databases → D1 SQL Database → Create database**, имя `pc-review-db`.
5. Вернитесь в воркер: **Settings → Bindings → Add → D1 database**:
   - Variable name: `DB`;
   - Database: `pc-review-db`;
   - Сохраните и задеплойте.
6. **Settings → Variables and Secrets** — добавьте секреты:
   - `VK_ACCESS_TOKEN` — токен ВКонтакте с правом `messages`;
   - `ADMIN_VK_ID` — ваш числовой VK ID;
   - `ADMIN_SECRET` — длинная случайная строка (доступ к списку заявок);
   - `VISITOR_SALT` — ещё одна случайная строка (соль для хешей).
7. Откройте базу `pc-review-db` → **Console**, вставьте `worker/schema.sql` и выполните.
8. В воркере: **Settings → Domains & Routes → workers.dev → Enable**. Скопируйте адрес вида
   `https://pc-review-api.<ваш-поддомен>.workers.dev`.
9. Проверьте: `https://pc-review-api.<ваш-поддомен>.workers.dev/api/health` должен вернуть `{"ok":true}`.

### Вариант 2 — через wrangler

```bash
cd worker
npm install
npx wrangler login
npx wrangler d1 create pc-review-db
# вставьте database_id в wrangler.toml
npx wrangler d1 execute pc-review-db --remote --file=./schema.sql
npx wrangler secret put VK_ACCESS_TOKEN
npx wrangler secret put ADMIN_VK_ID
npx wrangler secret put ADMIN_SECRET
npx wrangler secret put VISITOR_SALT
npx wrangler deploy
```

### Релей Google Apps Script

`*.workers.dev` из России блокируется на TLS, поэтому сайт не обращается к Worker напрямую. Запросы идут через веб-приложение Apps Script (`relay/Code.gs`), которое проксирует только публичные пути и отправляет письмо о новой заявке.

Адрес релея (он же `api-base` сайта):

```
https://script.google.com/macros/s/AKfycbyKYaZCLdtqgrqIKKzS6yvMhOFNTx0RvOKG7ffGXxzPh8jz-xoDkaWUHQ3vFncXr6fl/exec
```

Релей уже развёрнут. При изменении кода обновите развёртывание по инструкции в `relay/README.md` — URL при этом сохранится.

Почта получателя задаётся свойством скрипта `NOTIFY_EMAIL` в Apps Script (**Настройки проекта → Свойства скрипта**). Если свойство не задано, используется `pc-review@gmail.com`. Передеплой после смены адреса не нужен; можно указать несколько адресов через запятую.

### Подключение сайта к API

В `docs/index.html`, `docs/katalog.html`, `docs/kontakti.html` уже указан адрес релея:

```html
<meta name="api-base" content="https://script.google.com/macros/s/AKfycby.../exec">
```

Если адрес изменится, замените `content` у `<meta name="api-base">`. `docs/main.js` сам добавляет `?path=...` для релея, поэтому форма и счётчик работают без других правок.

Если сайт переедет на свой домен, добавьте его в `ALLOWED_ORIGINS` в начале `worker/index.js`, поменяйте `SITE_ORIGIN` в `relay/Code.gs` и задеплойте оба сервиса заново.

## API

| Метод | Путь | Назначение |
|---|---|---|
| `GET` | `/api/health` | Проверка воркера и базы |
| `POST` | `/api/submit-order` | Заявка: имя, телефон, email, сборка, бюджет, сообщение |
| `POST` | `/api/bot-order` | Заявка из ВК-бота: тип, имя, контакт, сборка, сообщение, профиль ВК |
| `GET` | `/api/orders` | Последние 200 заявок сайта, заголовок `X-Admin-Secret` (только напрямую в Worker) |
| `GET` | `/api/bot-orders` | Последние 200 заявок бота, заголовок `X-Admin-Secret` (только напрямую в Worker) |
| `POST` | `/api/visitors/register` | Обезличенный учёт визита |
| `GET` | `/api/visitors/today` | Уникальные посетители за сегодня |

Через релей путь передаётся параметром, например `GET <relay>?path=/api/health`.
Админские `/api/orders` и `/api/bot-orders` в релее намеренно не разрешены.

Заявка сначала сохраняется в D1 и только потом отправляется во ВКонтакте и письмом: если внешний канал недоступен, обращение не теряется. Заявки из ВК-бота попадают в отдельную таблицу `bot_orders` и дополнительно дублируются в личку администратора.

### Посмотреть заявки

```bash
curl -H "X-Admin-Secret: ВАШ_СЕКРЕТ" https://pc-review-api.pcreview.workers.dev/api/orders
curl -H "X-Admin-Secret: ВАШ_СЕКРЕТ" https://pc-review-api.pcreview.workers.dev/api/bot-orders
```

Заявки из ВК-бота также доступны в самом боте: `/orders` и `/stats` для администратора группы. Подробности интеграции — в `INTEGRATION.md`.

### ВК-уведомления

Сообщения отправляет Worker через `messages.send`:

- получатель — `ADMIN_VK_ID` (сейчас `523418464`, личные сообщения);
- отправитель — группа, которой принадлежит токен `VK_ACCESS_TOKEN` (сейчас тестовая группа `237856528`);
- если нужен другой получатель, измените `ADMIN_VK_ID` в Variables воркера;
- если нужна другая группа или беседа, выпустите новый токен сообщества с правом `messages` и замените `VK_ACCESS_TOKEN`; для беседы может понадобиться `peer_id` вместо `user_id`.

Токен из старого публичного репозитория считается скомпрометированным: любой, у кого он есть, может действовать от имени группы. Перевыпустите его в VK → **Управление → Работа с API → Ключи доступа** и замените секрет в Cloudflare.

## Безопасность

- **Токен ВК из старого репозитория был опубликован.** Сейчас он установлен в Worker, чтобы уведомления работали; перевыпустите его и замените секрет `VK_ACCESS_TOKEN`. Не возвращайте старый токен в git.
- Секреты хранятся только в Cloudflare (Variables and Secrets), не в коде и не в git.
- `ADMIN_SECRET` и `VISITOR_SALT` — случайные строки минимум 32 символа.
- В CORS разрешены только GitHub Pages и localhost.
- Релей публичный, но принимает только четыре пути из `ALLOWED_PATHS`; админский список заявок через него недоступен.
- На форме есть honeypot и ограничение частоты заявок (5 в час на анонимный ID браузера).
- IP-адреса не хранятся: только SHA-256 хеш с солью. За релеем IP общий (Google), поэтому счётчик опирается на анонимный `clientId` в `localStorage`.

## Что заменить перед публикацией

- [ ] **Отзывы** — выдуманные отзывы удалены; добавьте реальные, если захотите вернуть блок.
- [ ] **Реквизиты оператора** в `docs/privacy.html` (ИП/ООО, ИНН), если есть.
- [ ] **Домен** в `canonical`, Open Graph, `sitemap.xml`, `robots.txt` — если переедете с GitHub Pages.
- [ ] **Фото сборок** — при желании сжать или перевести в WebP.
- [ ] **VK-токен** — сейчас работает старый групповой токен из публичного репозитория. Перевыпустите его в настройках группы и замените секрет `VK_ACCESS_TOKEN`; получатель задаётся `ADMIN_VK_ID`.
- [ ] Проверить политику конфиденциальности с юристом.
