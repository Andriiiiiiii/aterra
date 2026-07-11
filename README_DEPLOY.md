# Deploy

## Что публикуется

Проект состоит из двух частей:

- статический сайт и CMS frontend, которые публикуются из `dist/`;
- backend для CMS из папки `server/`, который запускается отдельным Node.js процессом.

После сборки во frontend попадают:

- `index.html`
- `cms/index.html`
- `assets/*`
- `generated-assets/*`
- `fonts/*`
- служебные корневые файлы вроде `lomanaya.png`

CMS backend хранит:

- JSON с контентом, например `/var/lib/aterra-cms/content.json`;
- загруженные изображения, например `/var/www/aterra/cms-uploads`.

При локальном запуске без дополнительных переменных данные и загрузки лежат в `cms-data/`, поэтому `npm run build` их не удаляет.

## Локальная проверка

Установить зависимости:

```bash
npm ci
cd server && npm ci && cd ..
```

Запустить полный релизный контроль (сборка, проверка ассетов и тест CMS API):

```bash
npm run release:check
```

Сгенерировать bcrypt-хеш для CMS пароля:

```bash
cd server
node -e "require('bcrypt').hash('YOUR_PASSWORD', 12).then(console.log)"
```

Запустить CMS backend:

```bash
cd server
printf 'CMS_PASSWORD_HASH=PASTE_BCRYPT_HASH_HERE\n' > .env.local
npm start
```

`server/.env.local` автоматически читается только для удобства локальной разработки и исключен из Git. На production пароль по-прежнему передается через `/etc/aterra-cms.env`.

В другом терминале запустить frontend:

```bash
npm run dev
```

Локально CMS будет доступна по `http://localhost:5173/cms/`.
Запросы `/api/cms` и `/cms-uploads` проксируются Vite на `127.0.0.1:3456`.

## Прод-схема

Рекомендуемая структура на сервере:

- статический сайт: `/var/www/aterra`
- backend CMS: `/opt/aterra-cms-server`
- env-файл backend: `/etc/aterra-cms.env`
- данные CMS: `/var/lib/aterra-cms/content.json`
- загруженные изображения: `/var/www/aterra/cms-uploads`

### 1. Frontend

```bash
npm ci
npm run build
```

Содержимое `dist/` нужно скопировать в `/var/www/aterra/`.
Не удаляйте каталог `/var/www/aterra/cms-uploads` при синхронизации новой сборки. Например:

```bash
rsync -a --delete --exclude cms-uploads/ dist/ /var/www/aterra/
```

### 2. Backend CMS

Скопировать файлы из `server/` в `/opt/aterra-cms-server/`, затем установить зависимости:

```bash
cd /opt/aterra-cms-server
npm ci --omit=dev
```

Создать env-файл по примеру `deploy/aterra-cms.env.example`:

```bash
CMS_PORT=3456
CMS_PASSWORD_HASH=replace_with_bcrypt_hash
CMS_DATA_FILE=/var/lib/aterra-cms/content.json
CMS_UPLOADS_DIR=/var/www/aterra/cms-uploads
CMS_IMAGE_MAX_EDGE=2400
CMS_IMAGE_QUALITY=84
CMS_MAX_UPLOAD_BYTES=20971520
CMS_MAX_INPUT_PIXELS=50000000
CMS_MAX_UPLOAD_CONCURRENCY=2
CMS_ORPHAN_GRACE_MS=86400000
CMS_ORPHAN_SCAN_INTERVAL_MS=3600000
CMS_LOGIN_MAX_ATTEMPTS=5
CMS_LOGIN_WINDOW_MS=900000
CMS_TOKEN_TTL_MS=28800000
```

Env-файл должен читаться только root (systemd загружает его до запуска процесса):

```bash
install -o root -g root -m 0600 deploy/aterra-cms.env.example /etc/aterra-cms.env
editor /etc/aterra-cms.env
```

### 3. systemd

Пример сервиса лежит в `deploy/aterra-cms.service.example`.

Один раз создать отдельного системного пользователя и каталоги с минимальными правами:

```bash
useradd --system --home /nonexistent --shell /usr/sbin/nologin aterra-cms
install -d -o aterra-cms -g www-data -m 0750 /var/lib/aterra-cms
install -d -o aterra-cms -g www-data -m 0750 /var/www/aterra/cms-uploads
```

После копирования:

```bash
cp deploy/aterra-cms.service.example /etc/systemd/system/aterra-cms.service
systemctl daemon-reload
systemctl enable --now aterra-cms
systemctl status aterra-cms
```

### 4. nginx

Нужно:

- отдавать `/` как `index.html`;
- отдавать `/cms/` как `cms/index.html`;
- проксировать `/api/cms/` на `127.0.0.1:3456`;
- отдавать `/cms-uploads/` как обычную статику.

Готовый пример конфига лежит в `deploy/nginx.conf.example`.
Перед включением замените домен и пути к сертификатам. Получите TLS-сертификат (например, через Certbot), затем проверьте и примените конфигурацию:

```bash
nginx -t
systemctl reload nginx
```

Backend слушает только `127.0.0.1`; наружу должны быть открыты только HTTPS и HTTP для перенаправления/ACME.

### 5. Резервная копия и откат

Перед каждой выкладкой сохраните CMS-данные отдельно от кода:

```bash
tar -C / -czf /var/backups/aterra-cms-$(date +%F-%H%M).tar.gz \
  var/lib/aterra-cms var/www/aterra/cms-uploads
```

Для отката верните предыдущий `dist/` и backend, восстановите архив только если новая версия меняла данные, затем перезапустите `aterra-cms`. Файл `content.json.bak` хранит последнюю предыдущую JSON-версию, но не заменяет внешний backup.

## Как пользоваться CMS

1. Откройте `/cms/`.
2. Введите пароль CMS.
3. Выберите раздел:
   - `Услуги`
   - `Вакансии`
   - `Проекты`
   - `Партнеры`
   - `Команда`
   - `Сертификаты`
   - `Контакты`
4. Меняйте тексты и изображения.
5. Изменения сохраняются автоматически; кнопка `Сохранить` отправляет их немедленно.

Для изображений:

- `Загрузить изображение` добавляет новый файл;
- `Заменить` загружает новый файл вместо текущего;
- `Удалить` снимает изображение с сайта; сервер не позволяет физически удалить файл, пока он еще используется в контенте.
- сервер проверяет реальный формат, уменьшает слишком большие изображения до 2400 px и сохраняет оптимизированный WebP; одинаковые загрузки не дублируются;
- исходный файл ограничен 20 МБ.

CMS использует один источник изображения для desktop и mobile. Разные экраны могут кадрировать его по-разному, но отдельные файлы для версий сайта не хранятся. Это относится к фотографиям услуг, результатов и проектов, логотипам партнеров, команде и сертификатам.

Контент хранится в схеме v2. Старые `desktopSrc` и `mobileSrc` читаются при миграции, после чего сохраняется одно каноническое поле. Запись JSON выполняется атомарно, предыдущая версия остается рядом в файле `.bak`. Если контент уже изменили в другой вкладке, сервер вернет конфликт вместо перезаписи более новых данных.

## Чеклист перед выкладкой

1. `npm run release:check` проходит без ошибок.
2. `dist/index.html` существует.
3. `dist/cms/index.html` существует.
4. backend CMS отвечает на `GET /api/cms/health`.
5. `/cms/` открывается и показывает форму входа.
6. После логина доступны чтение, сохранение, загрузка и удаление изображений.
7. `curl -fsS https://example.com/api/cms/health` возвращает `{"ok":true}`.
8. `curl -I https://example.com/` показывает HTTPS, security headers и сжатие; файлы из `/assets/` имеют immutable-кэш, HTML — `no-store`.
9. Резервная копия CMS создана и процедура отката проверена.
