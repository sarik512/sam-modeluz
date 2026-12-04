# SAM MODEL — корпоративный сайт

Одностраничный сайт модельного агентства **Samarkand Models | HR SAM MODEL** (Самарканд).
Чистые HTML/CSS/JS, без сборки и зависимостей. Языки: русский и узбекский (переключатель RU/UZ).

## Структура

```
sam-modeluz/
├── index.html        — вся страница (русский текст)
├── css/style.css     — стили, палитра в :root
├── js/i18n.js        — узбекские переводы (ключи = data-i18n)
├── js/main.js        — меню, анимации, языки, форма → Telegram
└── assets/
    ├── logo.svg      — логотип / иконка вкладки
    └── img/          — сюда положить фотографии (см. ниже)
```

## Фирменный стиль

| Цвет | HEX | Где |
|---|---|---|
| Чёрный | `#0A0A0B` | фон, круг логотипа |
| Белый | `#FFFFFF` | «SAM» в логотипе, текст |
| Маджента | `#F21DE0` | «MODEL» в логотипе, кнопки и акценты |
| Золото | `#D4AF6A` | орнамент-звезда (мотив самаркандских изразцов) |
| Бумага | `#F5F1EC` | светлые секции |

Шрифты (Google Fonts): **Montserrat 900** — заголовки, как в логотипе; **Cormorant Garamond Italic** — акцентные слова; **Manrope** — основной текст.

## Фотографии

Если файла нет, вместо фото показывается фирменный градиент с подписью имени файла.
Файлы лежат в `assets/img/`. Любой можно заменить файлом с тем же именем — он подставится сам.
Сейчас стоят фото из публикаций в ленте [@samarqand_model](https://www.instagram.com/samarqand_model/) (многие — совместные посты моделей и фотографов):

| Файл | Где | Источник (пост в Instagram) |
|---|---|---|
| `hero-1.jpg` | первый экран, большое | [samarqand_model/p/DJyKQysMgK-](https://www.instagram.com/samarqand_model/p/DJyKQysMgK-/) — Fashion Week Bukhara, фото @fiskymovie |
| `hero-2.jpg` | первый экран, малое | [anobillis/p/DYeZ3W7CPkP](https://www.instagram.com/anobillis/p/DYeZ3W7CPkP/) |
| `about.jpg` | «О нас» | [samarqand_model/reel/Dd22Kw6Iw3w](https://www.instagram.com/samarqand_model/reel/Dd22Kw6Iw3w/) — кастинг 2026, обложка |
| `project-1.jpg` | Big Art Festival 2026 | [samarqand_model/p/DZfokjRCD4M](https://www.instagram.com/samarqand_model/p/DZfokjRCD4M/) |
| `project-2.jpg` | Fashion Week Bukhara | [netelinatali/reel/DJOh8x-s0nq](https://www.instagram.com/netelinatali/reel/DJOh8x-s0nq/) — обложка |
| `project-3.jpg` | Visa Fashion Week, кастинг | [luvxreia/reel/Dfz5i9VuNLd](https://www.instagram.com/luvxreia/reel/Dfz5i9VuNLd/) — обложка |
| `project-4.jpg` | PERY Show | [rukhshinee/p/DXCA2J6iOzK](https://www.instagram.com/rukhshinee/p/DXCA2J6iOzK/) |
| `project-5.jpg` | Национальные коллекции | [fnf.photographer/reel/DXyCfDwB6a8](https://www.instagram.com/fnf.photographer/reel/DXyCfDwB6a8/) — обложка |
| `project-6.jpg` | Свадебные показы | [wry_photographer/p/DZcY-F6DTx9](https://www.instagram.com/wry_photographer/p/DZcY-F6DTx9/) |
| `og.jpg` | превью ссылки в мессенджерах | кадр из `project-1.jpg`, 1200×630 |
| `kids.jpg` | SAM MODEL KIDS | **пока нет** — нужна фотография детей агентства с согласия родителей |

⚠️ Перед публикацией агентству нужно согласовать использование этих фото с фотографами и моделями
(или заменить их своими съёмками). Права на снимки принадлежат их авторам.

Рекомендуемый размер для замены: 1200–1600 px по длинной стороне, JPG 75–80 %.

## Что проверить перед запуском

Данные собраны из открытых источников (Instagram, Telegram, 2ГИС, Яндекс Карты). Уточните у агентства:

- [ ] **Время работы**: в 2ГИС указано 10:00–17:00, на Яндексе — до 18:00; дни недели неизвестны (сейчас написано «Ежедневно, 10:00–18:00»).
- [ ] **Цифры** на первом экране: «10+ показов», «4000+ подписчиков».
- [ ] **Проекты**: названия и годы (Big Art Festival 2026, Fashion Week Bukhara 2025/2026, Visa Fashion, PERY Show 2026, SAMMODEL EXPO, Sof Expo).
- [ ] **Telegram для заявок**: сейчас форма открывает чат администратора `@netelinatali` (константа `TELEGRAM_ADMIN` в `js/main.js`).
- [ ] **Узбекский текст**: попросить носителя языка вычитать `js/i18n.js`.

## Как работает форма

Сервер не нужен: форма собирает сообщение (направление, имя, возраст, телефон, Instagram) и открывает чат администратора по ссылке `https://t.me/<username>?text=…` — текст сразу стоит в поле ввода, человеку остаётся нажать «Отправить». На всякий случай текст ещё и копируется в буфер обмена (если какой-то клиент Telegram не подставит его сам).
Если понадобится приём заявок без участия пользователя — можно подключить Telegram-бота или Google Forms.

## Запуск локально

```powershell
python -m http.server 5510
```

Затем открыть http://localhost:5510

## Публикация

Сайт опубликован на GitHub Pages: **https://sarik512.github.io/sam-modeluz/**
(репозиторий `sarik512/sam-modeluz`, ветка `main`, корень). Любой `git push` в `main` обновляет сайт за 1–2 минуты.

Если появится свой домен (например, `sammodel.uz`): Settings → Pages → Custom domain, и поменять адреса в `og:url` / `og:image` в `index.html`.
Подойдёт и любой другой статический хостинг (Netlify, Vercel, Cloudflare Pages) — достаточно загрузить содержимое папки.
