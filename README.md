# Web Vulnerabilities Lab

A MERN site that explains common web vulnerabilities and shows how this site defends against three of them:
XSS (frontend), NoSQL Injection (backend login) and Broken Access Control (backend edit/delete).

## Technologies
React, React Router, Axios, Node.js, Express, MongoDB, Mongoose, express-session, bcryptjs.

## Run locally
1. `cd server`, copy `.env.example` to `.env` and fill it in, then `npm install` and `npm start`
2. Optional, once: `npm run seed` adds the 10 records from `client/src/vulns.json`
3. In another terminal: `cd client`, `npm install`, `npm run dev`, then open http://localhost:5173

## Environment variables (server)
`MONGO_URL`, `SESSION_SECRET`, `CLIENT_URL`, `DEMO_PASSWORD`, and `NODE_ENV=production` on Render.

## API
| Method | Path | Who |
| --- | --- | --- |
| GET | /api/vulns | everyone |
| GET | /api/vulns/:id | everyone |
| POST | /api/vulns | logged in |
| PUT | /api/vulns/:id | owner only |
| DELETE | /api/vulns/:id | owner only |
| POST | /api/register, /api/login, /api/logout | everyone |
| GET | /api/me | logged in |

## Deployed URLs
- Site:
- API:

## Team

| Name | Student ID | Main contribution |
|------|-----------|-------------------|
| Student Name 1 | 2433066 | |
| Student Name 2 | 2232240 | |
