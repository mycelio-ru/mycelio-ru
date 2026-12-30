# mycelio.ru

Статическая главная страница на React и TypeScript. Сборка через Next.js.
Проверено на Node.js 26.13.1 и npm 11.20.0.

## Разработка

```sh
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000). Разметка главной находится в
[`app/page.tsx`](app/page.tsx), стили страницы — в [`app/globals.css`](app/globals.css).
Тёмная тема задана в [`app/layout.tsx`](app/layout.tsx) без переключателя.
В `public/` сохранены обе палитры, логотипы и локальные шрифты Nunito с лицензией.

## Проверка и сборка

```sh
npm run typecheck
npm run build
```

Для публикации разместите содержимое `out/` в корне статического хостинга.
