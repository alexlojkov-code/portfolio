# portfolio

Личное портфолио. Пока только среда и страница-заглушка в `public/`.

## Запуск локально

```bash
node server.mjs
```

Откроется на http://localhost:5420 (порт меняется переменной `PORT`).

## Публикация

- Боевой сайт: Vercel, push в `main` публикует сам.
- Демо: GitHub Pages (`.github/workflows/pages.yml`), обновляется при push в `main`.
- На заглушке стоит `noindex`. Перед запуском настоящего сайта его нужно убрать.
