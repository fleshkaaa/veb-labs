'use strict';

const path = require('node:path');
const { mkdir, appendFile } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');
const fastify = require('fastify');
const fastifyStatic = require('@fastify/static');

const HOST = '0.0.0.0';
const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.jsonl');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 254, subject: 150, message: 2000 };

const app = fastify({
  logger: true,
  bodyLimit: 10 * 1024 // ~10 КБ
});

// Статичні файли лише з public/ (каталог data/ поза ним)
app.register(fastifyStatic, { root: PUBLIC_DIR });

// Валідація; повертає текст помилки або null
function validate(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object.';
  }

  const { name, email, subject, message, rating } = body;

  for (const [field, value] of Object.entries({ name, email, subject, message })) {
    if (typeof value !== 'string') return `Field "${field}" must be a string.`;
    const trimmed = value.trim();
    if (trimmed === '') return `Field "${field}" is required.`;
    if (trimmed.length > LIMITS[field]) {
      return `Field "${field}" must be at most ${LIMITS[field]} characters.`;
    }
  }

  if (!EMAIL_RE.test(email.trim())) return 'A valid email address is required.';

  // Додаткове поле варіанта 6: обов'язкове ціле число 1..5
  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return 'Field "rating" must be an integer from 1 to 5.';
  }

  return null;
}

app.post('/api/contact', async (request, reply) => {
  const error = validate(request.body);
  if (error) {
    return reply.code(400).send({ ok: false, error });
  }

  const { name, email, subject, message, rating } = request.body;
  // id та createdAt формує лише сервер
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    rating
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(FEEDBACK_FILE, JSON.stringify(record) + '\n', 'utf8');
  } catch (err) {
    request.log.error(err, 'Failed to save feedback');
    return reply.code(500).send({ ok: false, error: 'Internal server error.' });
  }

  return reply.code(201).send({ ok: true, message: 'Feedback saved locally.', id: record.id });
});

// Помилки парсингу JSON / завеликого тіла — без технічних деталей
app.setErrorHandler((err, request, reply) => {
  if (err.statusCode && err.statusCode < 500) {
    return reply.code(err.statusCode).send({ ok: false, error: 'Invalid request.' });
  }
  request.log.error(err);
  return reply.code(500).send({ ok: false, error: 'Internal server error.' });
});

app.listen({ host: HOST, port: PORT }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
