# Интеграция сайта и ВК-бота PC review

Сайт и бот работают как один сервис: общий бренд, общий каталог, один канал
заявок и одна админка. Ниже — что где лежит и как это развернуть.

## Схема

```
Сайт (GitHub Pages, docs/)
   │  форма заявки, счётчик посещений
   ▼
Google Apps Script (relay/Code.gs)
   │  прокси + письмо на pc-review@gmail.com
   ▼
Cloudflare Worker (worker/index.js) ──► D1:
   │                                   ├─ orders       (заявки сайта)
   │                                   ├─ bot_orders   (заявки бота)
   │                                   └─ visitors     (счётчик)
   ├──► VK messages.send (личка администратора)
   └──► ответ site/bot

ВК-бот (сервер vkserver, /opt/vkbot)
   │  POST <relay>?path=/api/bot-order
   ├──► локальный журнал data/orders.jsonl (страховка)
   └──► при сбое API — заявка в личку администратора ВК
```

Почему через релей: `*.workers.dev` из России блокируется на TLS, а
`script.google.com` доступен. Бот использует тот же релей, что и сайт.

## Общие данные

| Что | Где | Как синхронизировать |
|---|---|---|
| Каталог, цены, контакты | `docs/catalog.json` и `/opt/vkbot/catalog.json` | файлы должны быть идентичны; меняйте оба |
| Бренд и контакты | `config.py` бота, `docs/*.html` | править вручную в двух местах |
| Заявки | D1 `bot_orders`, локальный `orders.jsonl` | автоматически |

`docs/catalog.json` отдаётся сайтом по адресу
`https://dantakivanovic-cmyk.github.io/pc-review-site/catalog.json` — его можно
читать из любых внешних интеграций. Бот читает свой локальный
`/opt/vkbot/catalog.json`, поэтому после правки каталога скопируйте файл на
сервер и перезапустите `vkbot`.

## Порядок развёртывания

### 1. База D1

```bash
cd worker
npx wrangler d1 execute pc-review-db --remote --file=./schema.sql
```

Скрипт идемпотентный (`CREATE TABLE IF NOT EXISTS`), его можно запускать
повторно. Появится таблица `bot_orders` и индексы.

### 2. Worker

```bash
cd worker
npx wrangler deploy
```

Секреты (задаются один раз, при смене — заново):

```bash
npx wrangler secret put VK_ACCESS_TOKEN
npx wrangler secret put ADMIN_VK_ID
npx wrangler secret put ADMIN_SECRET
npx wrangler secret put VISITOR_SALT
```

Проверка:

```bash
curl -sS https://pc-review-api.pcreview.workers.dev/api/health
# {"ok":true,...}
```

### 3. Релей Apps Script

1. Откройте проект Apps Script (владелец `dantakivanovic@gmail.com`).
2. Замените содержимое `Code.gs` на `relay/Code.gs` из репозитория.
3. **Начать развертывание → Управление развертываниями → карандаш →
   Версия: Новая версия → Развернуть.** URL не меняется.
4. Разрешения: `script.send_mail`, `script.external_request`.

В `ALLOWED_PATHS` уже добавлен `/api/bot-order`. Если релей не обновить,
бот получит `{"error":"Not found."}` и уйдёт в fallback (личка админа +
`orders.jsonl`), но в D1 заявка не попадёт.

### 4. Бот

На сервере `vkserver` (пользователь `debian`):

```bash
cd /opt/vkbot
# обновить файлы проекта, затем:
.venv/bin/pip install -r requirements.txt
.venv/bin/python -m compileall -q .
sudo systemctl restart vkbot
systemctl is-active vkbot
journalctl -u vkbot -n 50 --no-pager
```

В `.env` должны быть:

```ini
SITE_URL=https://dantakivanovic-cmyk.github.io/pc-review-site/
API_BASE=https://script.google.com/macros/s/AKfycby.../exec
BOT_ORDER_PATH=/api/bot-order
API_ENABLED=1
SUPPORT_USERNAME=@pc_skupka
```

### 5. Сайт

Скопируйте содержимое `docs/` в ветку, которую публикует GitHub Pages
(обычно `main` / папка `/docs`). После публикации проверьте:

- кнопки ВК в шапке, подвале, плавающей кнопке и на странице контактов;
- форму на `kontakti.html`;
- `https://dantakivanovic-cmyk.github.io/pc-review-site/catalog.json`.

## Проверка сквозной заявки

Отправьте тестовую заявку от имени бота через релей:

```bash
curl -sS -X POST \
  "https://script.google.com/macros/s/AKfycbyKYaZCLdtqgrqIKKzS6yvMhOFNTx0RvOKG7ffGXxzPh8jz-xoDkaWUHQ3vFncXr6fl/exec?path=%2Fapi%2Fbot-order" \
  -H "Content-Type: application/json" \
  -H "Origin: https://dantakivanovic-cmyk.github.io" \
  --data '{"source":"vk_bot","type":"question","name":"Тест","contact":"https://vk.com/id1","message":"Проверка интеграции","local_id":1,"vk_user_id":"1","vk_link":"https://vk.com/id1"}'
```

Ожидаемо:

1. ответ `{"success":true,"id":...}`;
2. строка в D1:

   ```bash
   npx wrangler d1 execute pc-review-db --remote \
     --command "SELECT id, type, name, received_at FROM bot_orders ORDER BY id DESC LIMIT 5"
   ```

3. письмо на `pc-review@gmail.com`;
4. сообщение в личке администратора ВК;
5. в боте `/orders` — заявка из локального журнала.

Затем удалите тестовую строку:

```bash
npx wrangler d1 execute pc-review-db --remote \
  --command "DELETE FROM bot_orders WHERE name = 'Тест'"
```

## Админка

| Где | Команда | Что показывает |
|---|---|---|
| ВК-бот | `/stats` | всего / сегодня / за неделю, по типам, статус API |
| ВК-бот | `/orders 10` | последние заявки из локального журнала |
| ВК-бот | `/reply <id> <текст>` | ответ пользователю от имени группы |
| Worker | `GET /api/bot-orders` | последние 200 заявок бота (нужен `X-Admin-Secret`) |

Локальный журнал `data/orders.jsonl` — источник истины для админки бота. Он
пополняется всегда, даже когда D1 недоступна, поэтому заявки не теряются.

## Диагностика

| Симптом | Причина | Что делать |
|---|---|---|
| Бот отвечает «заявка принята», но в D1 пусто | релей не обновлён или `API_BASE` неверный | обновить `Code.gs`, проверить `.env`, `journalctl -u vkbot` |
| `{"error":"Not found."}` | в релее нет `/api/bot-order` | добавить путь в `ALLOWED_PATHS`, передеплоить |
| `Origin not allowed` | не совпал `Origin` | проверить `SITE_URL` в `.env` и `SITE_ORIGIN` в `Code.gs` |
| Нет письма | не выданы права `script.send_mail` или исчерпана квота Gmail | передеплой с разрешениями, проверить `NOTIFY_EMAIL` |
| Нет сообщения в ВК | старый/просроченный `VK_ACCESS_TOKEN` | перевыпустить токен, обновить секрет Worker и `.env` бота |
| Дубли заявок | повторная отправка после таймаута | проверить `local_id` в D1, при необходимости удалить дубль |

## Секреты

- `VK_ACCESS_TOKEN` — токен сообщества с правом `messages`. Один и тот же
  используется ботом и Worker. Старый токен был опубликован в открытом
  репозитории — его нужно перевыпустить.
- `ADMIN_VK_ID` — `523418464`, получатель уведомлений.
- `ADMIN_SECRET` — защита `/api/orders` и `/api/bot-orders`.
- `VISITOR_SALT` — соль для хеша посетителей.
- `.env` бота не хранится в git.
