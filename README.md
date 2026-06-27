# My Social Network

A local mini social network built with React, Jotai, JWT, and SQLite.

## Architecture

- `frontend/`: React + Vite + React Router + Jotai
- `backend/`: Node.js + Express + JWT + bcrypt + SQLite
- `backend/data/database.sqlite`: local database file, created automatically when the backend starts

Jotai manages the global authentication, posts, and profile states. API calls are
centralized under `frontend/src/services/`; page and component files do not call
`fetch` directly.

## Requirements

- Node.js 20+
- npm

## Installation

From the project root:

```bash
npm run install:all
```

Or install each application separately:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

## Environment Variables

Create `backend/.env`:

```bash
cp backend/.env.example backend/.env
```

Set a non-empty JWT secret:

```env
PORT=1337
JWT_SECRET=replace-this-development-secret
```

The frontend defaults to `http://localhost:1337`. To use another backend URL,
create `frontend/.env`:

```env
VITE_API_URL=http://localhost:1337
```

Do not commit real secrets. Local `.env` files and SQLite database files are ignored by Git.

## Development

Start both applications:

```bash
npm run dev
```

Or use two terminals:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

The backend listens on `http://localhost:1337`. Vite prints the frontend URL,
usually `http://localhost:5173`.

## Frontend Routes

- `/`: welcome text for guests; post creation and newest-first feed for authenticated users
- `/register`: create an account and sign in automatically
- `/login`: sign in with an email address or username
- `/profile`: view and edit the authenticated user's profile
- `/user/:username`: view another user's public profile and posts

The profile and public-user pages require authentication. A valid token stored
in `localStorage` restores the session after a refresh.

## Backend Endpoints

- `GET /`
- `GET /api/health`
- `POST /api/auth/local/register`
- `POST /api/auth/local`
- `GET /api/users/me`
- `PUT /api/users/:id`
- `GET /api/users/:id`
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

## Features

- Local registration, login, session restoration, and logout
- Current-profile editing and protected public profiles
- Newest-first post feed and post creation
- Like and unlike actions
- Deletion restricted to the post owner
- Users, posts, and likes are persisted in the local SQLite database.
- Passwords are hashed with bcrypt.
- Password hashes are never returned by the API.
- The backend does not trust the `user` field sent when creating a post; it uses the authenticated JWT user.
