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

## Локальная проверка

Установить зависимости:

```bash
npm ci
cd server && npm ci && cd ..
```

Собрать frontend:

```bash
npm run build
```

Сгенерировать bcrypt-хеш для CMS пароля:

```bash
cd server
node -e "require('bcrypt').hash('YOUR_PASSWORD', 12).then(console.log)"
```

Запустить CMS backend:

```bash
cd server
CMS_PASSWORD_HASH='PASTE_BCRYPT_HASH_HERE' npm start
```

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
```

### 3. systemd

Пример сервиса лежит в `deploy/aterra-cms.service.example`.

После копирования:

```bash
cp /opt/aterra-cms-server/aterra-cms.service.example /etc/systemd/system/aterra-cms.service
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
4. Меняйте тексты и изображения.
5. Изменения сохраняются автоматически на сервере.

Для изображений:

- `Загрузить изображение` добавляет новый файл;
- `Заменить` загружает новый файл вместо текущего;
- `Удалить` снимает изображение из CMS, а для пользовательских загрузок удаляет и сам файл.

## Чеклист перед выкладкой

1. `npm run build` проходит без ошибок.
2. `dist/index.html` существует.
3. `dist/cms/index.html` существует.
4. backend CMS отвечает на `GET /api/cms/health`.
5. `/cms/` открывается и показывает форму входа.
6. После логина доступны чтение, сохранение, загрузка и удаление изображений.
