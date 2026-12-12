# Релей Google Apps Script

Тонкий прокси между сайтом на GitHub Pages и Cloudflare Worker.

Зачем: `*.workers.dev` из России блокируется на TLS, а `script.google.com`
доступен. Сайт вызывает Apps Script, Apps Script — Worker, Worker — D1.

## Развёртывание

1. Откройте проект Apps Script (владелец `dantakivanovic@gmail.com`).
2. Вставьте `Code.gs` в редактор, сохраните.
3. **Начать развертывание → Управление развертываниями**.
4. Карандаш «Редактировать» → **Версия: Новая версия** → **Развернуть**.
   URL веб-приложения при этом не меняется.
5. Настройки развёртывания: запуск от имени владельца, доступ — **Все**.
6. При первом обновлении Google попросит разрешения
   `script.send_mail` и `script.external_request` — разрешите.

## Адрес

```
https://script.google.com/macros/s/AKfycbyKYaZCLdtqgrqIKKzS6yvMhOFNTx0RvOKG7ffGXxzPh8jz-xoDkaWUHQ3vFncXr6fl/exec
```

Этот адрес прописан в `<meta name="api-base">` на страницах `docs/`.

## Формат запросов

Путь API передаётся параметром `path`:

```
GET  <relay>?path=/api/health
GET  <relay>?path=/api/visitors/today
POST <relay>?path=/api/submit-order          (тело — JSON)
POST <relay>?path=/api/bot-order             (тело — JSON от ВК-бота)
POST <relay>?path=/api/visitors/register&clientId=...&clientUa=...
```

Разрешены только публичные пути из `ALLOWED_PATHS`. Админские `/api/orders`
и `/api/bot-orders` через релей недоступны — заявки смотрите напрямую в D1
или с `X-Admin-Secret` через Worker.

## Письма

После успешного сохранения заявки релей отправляет письмо на
`pc-review@gmail.com` через `MailApp`. Это резервный канал: заявка уже
лежит в D1, даже если письмо не ушло. Квота бесплатного Gmail — около
100 писем в сутки.

### Как поменять адрес

Адрес по умолчанию — `DEFAULT_NOTIFY_EMAIL` в `Code.gs`. Чтобы не трогать
код, задайте свойство скрипта:

1. Откройте проект Apps Script → **Настройки проекта** (шестерёнка).
2. В разделе **Свойства скрипта** добавьте `NOTIFY_EMAIL` с нужным адресом.
3. Сохраните. Передеплой не нужен: релей читает свойство при каждом письме.

Можно указать несколько получателей через запятую:
`pc-review@gmail.com, manager@example.com`. Если свойство пустое или
удалено, используется адрес по умолчанию.

## Проверка

```powershell
$relay = 'https://script.google.com/macros/s/AKfycbyKYaZCLdtqgrqIKKzS6yvMhOFNTx0RvOKG7ffGXxzPh8jz-xoDkaWUHQ3vFncXr6fl/exec'
curl.exe -sS -L "$relay?path=%2Fapi%2Fhealth"
```
