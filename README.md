# My Social Network

A small local social network built as a React, Redux, routing, JWT, and SQLite training project.

## Architecture

- `frontend/`: React + Vite + Redux Toolkit + React Router
- `backend/`: Node.js + Express + JWT + bcrypt + SQLite
- `backend/data/database.sqlite`: local database file, created automatically when the backend starts

The frontend reads `VITE_API_URL` and falls back to `http://localhost:1337`.

## Requirements

- Node.js 20+
- npm

## Installation

Install everything from the project root:

```bash
npm run install:all
```

Or install each part manually:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

## Environment Variables

Create `backend/.env` from `backend/.env.example`:

```bash
PORT=1337
JWT_SECRET=replace-this-development-secret
```

Optionally create `frontend/.env`:

```bash
VITE_API_URL=http://localhost:1337
```

Do not commit real secrets. Local `.env` files and SQLite database files are ignored by Git.

## Development

Start both backend and frontend from the project root:

```bash
npm run dev
```

Start only the backend:

```bash
npm run dev --prefix backend
```

Start only the frontend:

```bash
npm run dev --prefix frontend
```

The backend runs on:

```txt
http://localhost:1337
```

The frontend runs on the URL printed by Vite, usually:

```txt
http://localhost:5173
```

If another Vite server is already running, Vite may use another port. Always open the exact `Local:` URL printed in the terminal.

## Frontend Routes

- `/`
- `/register`
- `/login`
- `/profile`
- `/user/:username`

## Backend Endpoints

- `GET /`
- `GET /api/health`
- `POST /api/auth/local/register`
- `POST /api/auth/local`
- `GET /api/users/me`
- `PUT /api/users/:id`
- `GET /api/users/by-username/:username`
- `GET /api/posts`
- `GET /api/posts/count`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`

Protected user and post routes require:

```txt
Authorization: Bearer JWT_TOKEN
```

## Notes

- Users, posts, and likes are persisted in the local SQLite database.
- Passwords are hashed with bcrypt.
- Password hashes are never returned by the API.
- The backend does not trust the `user` field sent when creating a post; it uses the authenticated JWT user.
