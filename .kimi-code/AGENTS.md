# Сводка сессий Claude Code

Составлено 2026-11-23 из истории Claude Code (последняя сессия 2026-10-30). Проектного CLAUDE.md нет — этот файл держит только сводку.

- **Проект:** учебный REST API на курсе по NestJS. Сессии — в основном учебные вопросы, не продуктовая разработка.
- **Стек:** NestJS 12, PostgreSQL + sequelize-typescript, JWT (`@nestjs/jwt`), Swagger (`/api/docs`), vitest, oxlint, ESM (`.js` в импортах), конфиг из `.${NODE_ENV}.env`, порт 4000.
- **Состояние кода:** модули Users/Roles/Auth; JwtAuthGuard + RolesGuard + декоратор `@Roles()`; самописный `ValidationPipe` (class-transformer + class-validator); `ValidationException` с телом `{ statusCode: 400, message: [...] }`.
- **Разобрано в сессиях:** цепочка Middleware → Guard → Interceptor → Pipe → обработчик → Exception Filter; зачем `@Injectable()` и почему не везде; как работают декораторы валидации (регистрация правил → `plainToInstance` → `validate` → исключение); почему Postman показывал сырой массив ошибок и как вернуть `statusCode` в теле ответа; правки под strict TypeScript (`metatype` может быть `undefined`, `noImplicitAny`).
- **Замечания по коду (не правили):** новому пользователю выдаётся роль ADMIN; `/roles` и `POST /users` без защиты; `banned` не проверяется при логине; fallback-секрет `'SECRET'`; bcrypt cost 5; хеш пароля уходит в ответах; `ValidationPipe` изначально был пустым.
