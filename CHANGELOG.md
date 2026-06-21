# Changelog

## 1.0.0

Primera versión de DevBoard, desplegada como demo de la charla "Tu primera
aplicación con Firebase".

### Added

- Tipos compartidos del modelo de datos (`User`, `Board`, `Card`, `Reply`).
- Autenticación con tres métodos: Google, Email/Password y Teléfono (SMS vía
  `RecaptchaVerifier` invisible), con creación automática del documento
  `users/{uid}` en el primer login.
- Routing con React Router: `/login`, `/dashboard`, `/boards/:boardId`,
  `/boards/:boardId/cards/:cardId`, protegido con `ProtectedRoute`.
- Boards colaborativos en tiempo real (`onSnapshot`): creación y listado por
  owner/member.
- Cards dentro de boards, con snippet de código opcional y selector de
  lenguaje, en tiempo real.
- Replies dentro de cards, en tiempo real, con composer.
- Tutor IA integrado con Firebase AI Logic (modelo `gemini-3.5-flash`):
  responde con contexto de la card y replies previas, renderiza Markdown, y
  se distingue visualmente con badge "Tutor IA".
- Reglas de seguridad de Firestore: lectura/escritura de boards, cards y
  replies restringida a owner/members; perfiles de usuario solo legibles por
  su propio dueño; integridad de `authorId` validada en creación de cards y
  replies.
- Deploy a Firebase Hosting (SPA con rewrite).

### Notes

- `gemini-2.0-flash` (mencionado originalmente en el plan) fue dado de baja
  por Google el 1 de junio de 2026; se usó `gemini-3.5-flash` como reemplazo
  estable.
- Pendientes y fuera de alcance documentados en `ROADMAP.md`.
