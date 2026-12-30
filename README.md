# BookShelf — WAPE Semester Project (Milestone 2)

BookShelf is a MERN app for sharing books. Everyone can browse the collection, search by title and sort it.
Logged-in users can add books, and only the owner of a book can edit or delete it.

## Technologies
React, React Router, Axios, Vite, Node.js, Express, MongoDB, Mongoose, express-session, connect-mongo, bcryptjs.

## Run locally
1. Install MongoDB Community Server.
2. `cd server`, copy `.env.example` to `.env` and fill it in, then `npm install` and `npm start`.
3. Once: `npm run seed` adds the 12 books from `client/src/books.json`.
4. In another terminal: `cd client`, `npm install`, `npm run dev`, then open http://localhost:5173

On Windows, `seed.bat` and `run.bat` do the same steps.

## Environment variables (server)
`MONGO_URL`, `SESSION_SECRET`, `CLIENT_URL`, `DEMO_PASSWORD`, and `NODE_ENV=production` on Render.

## API
| Method | Path | Who |
| --- | --- | --- |
| GET | /api/books | everyone |
| GET | /api/books/:id | everyone |
| POST | /api/books | logged in |
| PUT | /api/books/:id | owner only |
| DELETE | /api/books/:id | owner only |
| POST | /api/register, /api/login, /api/logout | everyone |
| GET | /api/me | logged in |

## Deployment (Render)
- **Server:** Web Service, root `server`, build `npm install`, start `npm start`, with the environment variables above.
- **Client:** Static Site, root `client`, build `npm install && npm run build`, publish `dist`.
  Rewrites, in this order: `/api/*` to `https://YOUR-API.onrender.com/api/*`, then `/*` to `/index.html`.

## Deployed URLs
- Site: https://wape-semester-project.onrender.com/
- API: https://wape-semester-project-api.onrender.com/

## Team
| Name | Student ID | Main contribution |
|------|-----------|-------------------|
| Ayham Alazzam | 2433066 | Project structure, server and React pages |
| Khaled Tahseen | 2232240 | Maintenance |
