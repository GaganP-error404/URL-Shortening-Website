# URL Shortener Frontend

React + Vite frontend for LinkPilot, a portfolio-ready URL shortener with JWT authentication, protected routes, URL creation, analytics, copy actions, and responsive Tailwind UI.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Axios
- React Router

## Folder Structure

```text
src
├── api
├── components
├── context
├── pages
├── utils
├── App.jsx
├── index.css
└── main.jsx
```

## Run In VS Code

Open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

The backend must be running at:

```text
http://localhost:8080
```

To override the backend URL, create `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080
```

## Pages

- `/` - Professional landing page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected dashboard for URL creation and analytics

## API Integration

Axios is configured in:

```text
src/api/apiClient.js
```

It uses:

```text
http://localhost:8080/api
```

The JWT token is stored in `localStorage` and attached to authenticated requests as:

```text
Authorization: Bearer <token>
```

## Expected Backend Endpoints

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/urls
GET    /api/urls
DELETE /api/urls/{id}
GET    /{shortCode}
```

## Example Create URL Request

```json
{
  "originalUrl": "https://example.com/products",
  "customAlias": "products",
  "expiresAt": "2026-12-31T23:59:00"
}
```

## Common Error Fixes

- CORS error: Make sure Spring Boot is running and `app.frontend-url=http://localhost:5173`.
- Network error: Start the backend with `mvn spring-boot:run`.
- 401 Unauthorized: Log in again; expired or missing tokens are cleared automatically.
- Custom alias error: Choose a unique alias with 3-30 valid characters.
- Blank dashboard: Confirm the backend is connected to PostgreSQL and the database exists.

## Production Build

```bash
npm run build
```

The optimized app is generated in `dist`.
