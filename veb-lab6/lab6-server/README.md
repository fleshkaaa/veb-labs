# Лабораторна робота №6: Node.js

- **Варіант:** 6
- **Фреймворк:** Fastify (`@fastify/static` для роздачі `public/`)
- **Додаткове поле:** `rating` — обов'язкове ціле число від 1 до 5

## Запуск

```bash
npm install
npm start   # http://localhost:3000 (host 0.0.0.0)
```

## Перевірка

```bash
curl -i -X POST http://localhost:3000/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"Test User","email":"test@example.com","subject":"Lab 6","message":"Local persistence test","rating":5}'   # 201
curl -i -X POST http://localhost:3000/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"Test User","email":"bad","subject":"Lab 6","message":"x","rating":5}'                                      # 400
curl -i http://localhost:3000/data/feedback.jsonl                                                                           # 404
```

Звернення зберігаються у `data/feedback.jsonl` (поза `public/`, у `.gitignore`).
