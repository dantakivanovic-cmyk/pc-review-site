/* PC review — релей к Cloudflare Worker.
   Браузер из России не может подключиться к *.workers.dev напрямую,
   поэтому Apps Script выступает тонким прокси. */

var WORKER = 'https://pc-review-api.pcreview.workers.dev';
var SITE_ORIGIN = 'https://dantakivanovic-cmyk.github.io';
var DEFAULT_NOTIFY_EMAIL = 'pc-review@gmail.com';
var ALLOWED_PATHS = {
  '/api/health': true,
  '/api/submit-order': true,
  '/api/visitors/register': true,
  '/api/visitors/today': true
};

function doGet(e) {
  return proxy(e, 'GET');
}

function doPost(e) {
  return proxy(e, 'POST');
}

function proxy(e, method) {
  var params = (e && e.parameter) || {};
  var path = params.path || '/api/health';
  if (!ALLOWED_PATHS[path]) {
    return json({ error: 'Not found.' });
  }

  var query = [];
  for (var key in params) {
    if (Object.prototype.hasOwnProperty.call(params, key) && key !== 'path') {
      query.push(encodeURIComponent(key) + '=' + encodeURIComponent(params[key]));
    }
  }
  var url = WORKER + path + (query.length ? '?' + query.join('&') : '');

  var options = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      'Origin': SITE_ORIGIN
    },
    muteHttpExceptions: true
  };
  if (method === 'POST') {
    options.payload = (e && e.postData && e.postData.contents) || '{}';
  }

  var response;
  try {
    response = UrlFetchApp.fetch(url, options);
  } catch (err) {
    console.error('Worker request failed: ' + err);
    return json({ error: 'Сервис временно недоступен. Позвоните нам.' });
  }

  var data;
  try {
    data = JSON.parse(response.getContentText());
  } catch (err) {
    console.error('Bad worker response: ' + response.getContentText());
    return json({ error: 'Некорректный ответ сервера.' });
  }

  if (path === '/api/submit-order' && method === 'POST' && data && data.success) {
    try {
      sendOrderEmail(options.payload);
    } catch (err) {
      console.error('Email notification failed: ' + err);
    }
  }

  return json(data);
}

function notifyEmail() {
  var value = '';
  try {
    value = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || '';
  } catch (err) {
    console.error('Cannot read NOTIFY_EMAIL: ' + err);
  }
  return value.trim() || DEFAULT_NOTIFY_EMAIL;
}

function sendOrderEmail(raw) {
  var order = JSON.parse(raw);
  var lines = [
    'Новая заявка с сайта PC review',
    'Имя: ' + (order.name || ''),
    'Телефон: ' + (order.phone || '')
  ];
  if (order.email) lines.push('Email: ' + order.email);
  if (order.build) lines.push('Сборка: ' + order.build);
  if (order.budget) lines.push('Бюджет: ' + order.budget);
  if (order.message) lines.push('Сообщение: ' + order.message);
  lines.push('Время (МСК): ' + Utilities.formatDate(new Date(), 'Europe/Moscow', 'dd.MM.yyyy HH:mm'));

  MailApp.sendEmail({
    to: notifyEmail(),
    subject: 'Новая заявка с сайта PC review',
    body: lines.join('\n')
  });
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/* Запустите вручную из редактора, чтобы выдать права на отправку почты. */
function testEmail() {
  MailApp.sendEmail({
    to: notifyEmail(),
    subject: 'PC review: проверка уведомлений',
    body: 'Если вы видите это письмо, уведомления о заявках настроены.'
  });
}
