# Dynamic Portfolio

Responsive academic portfolio and lightweight content desk for Prekshithaa. The React/Vite client loads profile, education, projects, skills and achievements from an Express JSON API. Projects and skills can be created, updated and deleted in the admin page at `/admin`.

## Features

- Public profile, education, achievements, certifications, skills, and projects loaded from the API.
- Responsive portfolio page with project and skills sections.
- Admin page at `/admin` to add, edit, and delete projects and skills.
- Input validation and JSON error responses in the Express API.

## Technology stack

React, Vite, CSS, Node.js, Express and REST/JSON. `server/index.js` owns shared in-memory arrays and API validation; `index.js/src.jsx` fetches and renders API data and submits admin mutations. No database is used. Changes reset when the backend restarts and separate Render instances do not share memory.

## Structure

* `index.js/` – Vite frontend (`src.jsx`, `style.css`, `index.html`)
* `server/` – Express API and package scripts

## API

All endpoints return JSON except successful DELETE (204).

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/profile` | Profile, education, interests, certifications |
| GET | `/api/achievements` | Achievement list |
| GET | `/api/projects` | All projects |
| POST | `/api/projects` | Add project; requires name, category, description |
| PUT | `/api/projects/:id` | Replace project; same required fields |
| DELETE | `/api/projects/:id` | Delete project |
| GET | `/api/skills` | All skills |
| POST | `/api/skills` | Add skill; requires name and category |
| PUT | `/api/skills/:id` | Replace skill; same required fields |
| DELETE | `/api/skills/:id` | Delete skill |

Invalid input returns 400, unknown IDs and routes return 404, create returns 201.

## Local setup

Use Node.js 20 or newer. Install and run each app in its own terminal:

```sh
cd server
npm install
npm run dev
```

In a second terminal:

```sh
cd index.js
npm install
npm run dev
```

Open the Vite URL printed by the frontend command. The admin dashboard is at `/admin`. The client defaults to `http://localhost:4000/api`; for another API origin, create `index.js/.env.local` with `VITE_API_URL=https://your-api-origin/api` (do not commit environment files). Example files are provided as `index.js/.env.example` and `server/.env.example`. Production client build: `cd index.js && npm run build`.

## Deployment

Deploy `server/` as a Render Web Service (root directory `server`, build command `npm install`, start command `npm start`). Render supplies `PORT`; `/api/profile` is the health check and profile endpoint. Deploy `index.js/` to Vercel as a Vite project (root directory `index.js`, build command `npm run build`, output directory `dist`). Set Vercel environment variable `VITE_API_URL` to the deployed backend origin plus `/api` (for example `https://your-render-service.onrender.com/api`) and redeploy the client after setting it. Set Render `CLIENT_ORIGIN` to the exact Vercel site origin (for example `https://your-project.vercel.app`); for multiple domains, separate origins with commas. Do not include a path. A trailing slash is accepted. Direct requests without an `Origin` header are allowed.

## Screenshots

Add screenshots of the public portfolio and `/admin` here after deployment.
