# BookShelf — WAPE Semester Project (Milestone 1)

BookShelf is a React single-page application for browsing a collection of books.
Users can search by title or author, filter by genre and sort the results — all three work together on the same list.

## Features (Milestone 1)

- Client-side routing with React Router: **Books** (main list), **Login**, **Register**, **About**
- Shared header/navigation with a mobile menu
- 12 mock book records loaded from `client/src/data/books.js` into React state
- Text search + genre filter + sort (title, year, rating, pages) using `filter()` and `sort()`
- Login and registration forms with client-side validation (placeholders — no real authentication yet)
- Responsive layout for desktop and mobile

## Technologies

React 18 (functional components & hooks), React Router 6, Vite, plain CSS.

## Project structure

```
client/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx            # entry point, BrowserRouter
    App.jsx             # routes
    index.css           # styles + responsive rules
    data/books.js       # mock data
    components/         # Header, FilterBar, BookList, BookCard, FormField
    pages/              # HomePage, LoginPage, RegisterPage, AboutPage, NotFoundPage
```

## Run locally

Requirements: Node.js 18 or newer.

```bash
cd client
npm install
npm run dev
```

Then open the URL printed in the terminal (usually http://localhost:5173).

To create a production build:

```bash
npm run build
```

## Deployment (Render Static Site)

- **Root Directory:** `client`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Redirects/Rewrites:** add a rule — Source `/*`, Destination `/index.html`, Action **Rewrite** (needed so routes like `/about` work on refresh).

Deployed URL: `https://YOUR-SITE.onrender.com`

## Team

| Name | Student ID | Main contribution |
|------|-----------|-------------------|
| Student Name 1 | 000000 | Components & routing |
| Student Name 2 | 000000 | Filtering, sorting & data |
| Student Name 3 | 000000 | Styling, responsive design & deployment |
