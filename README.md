# JUST Smart Support

Independent student project: a bilingual university help desk with department-based access control, a knowledge-based assistant, smart ticket suggestions, and student–staff conversations. It is not an official JUST service.

## Quick start (Windows/macOS/Linux)

Requires Node.js 24+. No package download is necessary for local SQLite demo mode.

    npm start

Open http://127.0.0.1:3000. The demo uses synthetic accounts:
- Student: student@demo.test
- General admin: admin@demo.test
- Medical staff: medical@demo.test
- Counseling staff: counseling@demo.test

All demo accounts use the password DemoPass123!; the login screen also fills these accounts for you. Demo mode is local only, never deploy it publicly.

    npm run check

## Features

- Student registration with unique university ID; email verification and password reset codes.
- Student, general admin and department-scoped staff roles. General admins cannot access medical or counseling tickets.
- Eight ticket categories, suggested priority, conversation, attachments, filter/search, status, and closure rating.
- In-app notifications via Server-Sent Events; optional transactional email delivery (no ticket content in emails).
- Administrative analytics, approved public document knowledge base, and student appointment requests.
- Arabic / English UI, dark/light theme, responsive layout, PWA assets (API data is not cached).
- Source-grounded assistant with local retrieval; optional local Ollama model or OpenAI summarization for approved public source excerpts.
- Optional local Ollama classification, reply drafts, and aggregate operational insights. Decisions remain with human staff.

## AI configuration

Copy .env.example to .env. The app works without keys; this uses deterministic local classification, reply templates, and source retrieval rather than claiming to be a language model.

Option A: Run Ollama locally with a model installed, then set OLLAMA_MODEL to its exact installed model name. The app uses localhost only. Sensitive medical/counseling replies and detected sensitive classifications stay on deterministic paths.

Option B: Set OPENAI_API_KEY and OPENAI_MODEL for cloud-based synthesis of approved public knowledge excerpts. The cloud request includes excerpts only, not the user question, account information or private ticket content. If the service fails, the app returns local retrieved passages. Never paste secrets into GitHub or commit .env.

For optional general cloud chat, also set OPENAI_CHAT_ENABLED=true. Each new chat starts in local mode. When a user selects the OpenAI checkbox and sends a message, the app may send that message, up to six recent messages, and relevant approved public excerpts to OpenAI. It skips cloud chat for detected health or counseling topics and falls back to Ollama or local guidance if the request fails. This setting does not connect the ticket database to the model.

Before using the assistant, sign in as admin and upload approved university guidance. Do not invent policy. The interface includes source references. PDF text extraction depends on pdftotext (Poppler); scanned PDFs require OCR independently, or paste verified text / upload TXT. The Docker image includes Poppler.

## Database / Docker

Local demo: SQLite stored at data/support.sqlite. It is excluded from Git.
PostgreSQL: run npm install to install optional pg dependency and set DATABASE_URL. The database schema is initialized automatically. The SQL is shared across both backends.

Docker local demo:

    docker compose up --build

The demo binds host port 3000 to loopback. The default service stores data in a named SQLite volume.

### PostgreSQL demo

Use the PostgreSQL Compose file from the repository root to run the application and PostgreSQL together.

```sh
docker compose -f docker-compose.yml -f docker-compose.postgres.yml up --build
```

Open http://127.0.0.1:3000 and use the demo accounts above. PostgreSQL is available to the application on the Compose network. The database uses its own named volume and starts with separate demo data. Stop the stack with `docker compose -f docker-compose.yml -f docker-compose.postgres.yml down` to keep that data for the next run.

### Download the tested Docker image

1. Open **Actions → Test support system** and select the successful push run for the commit you want. The SQLite and PostgreSQL jobs must pass before the Docker job builds and checks the image against both configurations.
2. Download the `just-smart-support-<commit>-<attempt>` artifact and extract its ZIP. Load the `linux/amd64` image from the extracted archive.

   ```sh
   docker image load -i just-smart-support-linux-amd64.tar.gz
   ```

3. From the same repository revision, run `docker compose up --no-build` for SQLite or `docker compose -f docker-compose.yml -f docker-compose.postgres.yml up --no-build` for PostgreSQL. Open http://127.0.0.1:3000.

GitHub Actions retains the artifact according to the repository setting. Keep a copy of the archive and the link to the run for submission.

## GP2 changes from REPORT 1

| Area | GP2 implementation and reason |
| --- | --- |
| Authentication | The API creates expiring server-side sessions and sends an `HttpOnly` cookie. Sessions can be revoked on logout. Passwords are hashed with salted scrypt. REPORT 1 specified JWT and bcrypt. |
| Access to tickets | Students see their own tickets. General administrators handle non-sensitive tickets, and medical or counseling staff handle tickets assigned to their own department. This limits access to sensitive requests. The status flow remains `open`, `in_progress`, and `closed`. |
| Database and runtime | PostgreSQL is supported and exercised in CI. SQLite provides a local demo that runs without a separate database service. The API uses Node.js HTTP and the web client uses HTML, CSS, and JavaScript. Use the routes in `server/app.js` when updating the GP1 API table. |
| Student support | The web app adds attachments, in-app notifications, and searchable guidance. Local retrieval works without a model. Optional AI features use existing models with human review of classifications and reply drafts. |

For the GP2 demo, register or sign in as a student, create a regular ticket, reply and change its status as an administrator, then return to the student view to confirm the update. Create a medical demo ticket and check that it appears for medical staff while general administrators cannot view it. Use synthetic data when recording evidence.

Hardware and service limitations include model-dependent response time, optional live email that requires a configured provider, and no text extraction from scanned PDFs without OCR. The CI run covers automated scenarios and container startup. Record browser demo results separately with the submitted commit.

## Production configuration

- Set NODE_ENV=production, DEMO_MODE=false and COOKIE_SECURE=true; serve behind HTTPS.
- Set strong ADMIN_EMAIL and ADMIN_PASSWORD for initial admin bootstrap. Use UNIVERSITY_DOMAIN for approved institutional email domain; confirm it before deploying.
- Set RESEND_API_KEY and EMAIL_FROM for email verification, account recovery and notifications, using a verified sender.
- Keep the database and environment secrets private. Run with a least-privileged database user.
- Use approved data retention, backup and privacy policy; validate attachment scanning and moderation before real deployment.
- Do not use demo accounts or real student data for testing. Verify the routing and safeguarding workflow with university staff before accepting medical/counseling requests.
- No medical diagnosis, emergency triage, autonomous decisions, or automatic AI sending.

## Project layout

- server/app.js — HTTP routing, auth, tickets, staff, notifications, knowledge and appointments
- server/security.js — password hashing, secure sessions, validation and authorization
- server/db.js — SQLite / PostgreSQL database adapters
- server/ai.js — retrieval, local classifier, model integrations, response drafts
- public/ — responsive bilingual web client and PWA manifest
- tests/ — integration and security regression checks

## Test scope

Local automated HTTP integration tests include account verification, privilege escalation prevention, ticket ownership and department privacy, attachments, reply and status flow, rating, notifications, source retrieval, appointments and reset. Browser smoke tests cover student sign-in, Arabic ticket creation, auto-suggestion, admin reply and English language switching. Live external AI/email service requires configured credentials; CI helps catch regressions, but is not a substitute for production security review.
