# PC review — сайт и API

Сайт магазина сборки ПК в Алексеевке: тёмный редакционный дизайн, каталог готовых сборок, форма заявки, политика конфиденциальности.

- **Сайт** — статика в `docs/`, публикуется на GitHub Pages.
- **API** — Cloudflare Worker + база D1 в `worker/`.
- **Заявки** сохраняются в базе и дублируются уведомлением во ВКонтакте.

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
├─ preview.ps1              Локальный предпросмотр без Node.js
├─ .gitignore
└─ README.md
```

## Локальный предпросмотр

```powershell
powershell -ExecutionPolicy Bypass -File .\preview.ps1
```

Откроется `http://localhost:8787/`. Пока в `docs/*.html` не указан адрес API, форма покажет запасной вариант — звонок или Telegram. Это нормально для просмотра вёрстки.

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

### Подключение сайта к API

В `docs/index.html`, `docs/katalog.html`, `docs/kontakti.html` замените:

```html
<meta name="api-base" content="">
```

на адрес воркера:

```html
<meta name="api-base" content="https://pc-review-api.<ваш-поддомен>.workers.dev">
```

После этого форма начнёт отправлять заявки, а счётчик — показывать посещения.

Если сайт переедет на свой домен, добавьте его в `ALLOWED_ORIGINS` в начале `worker/index.js` и задеплойте воркер заново.

## API

| Метод | Путь | Назначение |
|---|---|---|
| `GET` | `/api/health` | Проверка воркера и базы |
| `POST` | `/api/submit-order` | Заявка: имя, телефон, email, сборка, бюджет, сообщение |
| `GET` | `/api/orders` | Последние 200 заявок, заголовок `X-Admin-Secret` |
| `POST` | `/api/visitors/register` | Обезличенный учёт визита |
| `GET` | `/api/visitors/today` | Уникальные посетители за сегодня |

Заявка сначала сохраняется в D1 и только потом отправляется во ВКонтакте: если VK недоступен, обращение не теряется.

### Посмотреть заявки

```bash
curl -H "X-Admin-Secret: ВАШ_СЕКРЕТ" https://pc-review-api.<поддомен>.workers.dev/api/orders
```

## Безопасность

- **Токен ВК из старого репозитория скомпрометирован.** Перевыпустите его в настройках VK и не возвращайте старый.
- Секреты хранятся только в Cloudflare (Variables and Secrets), не в коде и не в git.
- `ADMIN_SECRET` и `VISITOR_SALT` — случайные строки минимум 32 символа.
- В CORS разрешены только GitHub Pages и localhost.
- На форме есть honeypot и ограничение частоты заявок (5 в час с одного адреса).
- IP-адреса не хранятся: только SHA-256 хеш с солью.

## Что заменить перед публикацией

- [ ] **Отзывы** — выдуманные отзывы удалены; добавьте реальные, если захотите вернуть блок.
- [ ] **Реквизиты оператора** в `docs/privacy.html` (ИП/ООО, ИНН), если есть.
- [ ] **Домен** в `canonical`, Open Graph, `sitemap.xml`, `robots.txt` — если переедете с GitHub Pages.
- [ ] **Фото сборок** — при желании сжать или перевести в WebP.
- [ ] **VK-токен** — только новый, через секреты Cloudflare.
- [ ] Проверить политику конфиденциальности с юристом.
