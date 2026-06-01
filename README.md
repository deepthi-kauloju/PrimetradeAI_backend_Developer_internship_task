# Primetrade.ai Backend Intern Assignment

A full-stack task board demonstrating a versioned REST API, JWT authentication, role-based access control, validation, API documentation, and a small React UI.

## Project Structure

```text
backend/
  src/
    common/            # Shared errors and middleware
    config/            # Environment, database, and Swagger config
    modules/
      auth/            # Controller, service, validation, routes
      tasks/           # Model, controller, service, validation, routes
      users/           # Model, controller, service, routes
frontend/
  src/                 # React UI and API client
```

Each backend feature is isolated in its own module so new domains can be added without growing a single controller or routes file.

## Run Locally

Requirements: Node.js 20+, npm, and MongoDB.

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

In a second terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. Swagger documentation is available at `http://localhost:5000/api-docs`.

## API Endpoints

| Method | Route | Access |
| --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Public |
| `POST` | `/api/v1/auth/login` | Public |
| `GET` | `/api/v1/tasks` | Authenticated |
| `GET` | `/api/v1/tasks/:id` | Owner or admin |
| `POST` | `/api/v1/tasks` | Authenticated |
| `PATCH` | `/api/v1/tasks/:id` | Owner or admin |
| `DELETE` | `/api/v1/tasks/:id` | Owner or admin |
| `GET` | `/api/v1/users` | Admin only |
| `GET` | `/api/v1/health` | Public |

New registrations receive the `user` role. To test admin access locally, update a user's role in MongoDB:

```javascript
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

## Security Notes

- Passwords are hashed with bcrypt and never returned by the API.
- Short-lived signed JWTs protect private endpoints.
- Request bodies are validated with Zod.
- Helmet adds security headers, CORS limits browser origins, JSON input is size-limited, and API requests are rate-limited.
- Users can only access their own tasks. Admins can access all tasks and list registered users.

For a production browser app, store access tokens in memory and issue refresh tokens through secure, `httpOnly`, `sameSite` cookies. The demo stores the access token in local storage to keep the frontend small and transparent.

## Scalability Note

The stateless API can run behind a load balancer with multiple instances. For larger traffic, add Redis for shared rate limiting and caching, use a background queue for expensive work, add structured logs and monitoring, and move high-traffic modules into separate services only when operational needs justify it. MongoDB indexes should be added for query patterns as features grow; task ownership is indexed already.
