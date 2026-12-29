# CSE343 Lab 10: Docker, Railway and GitHub Actions

**Mohamed Ashraf Salah, 23p0185**

A todo app: Express + MongoDB backend (`server/`), React frontend (`client/`).

| Task | Where it is done |
| --- | --- |
| 1. Dockerize the backend | `server/Dockerfile`, `server/.dockerignore` |
| 2. MongoDB with Docker Compose | `compose.yaml` |
| 3. `PORT` and `MONGO_URI` from env variables | `server/server.js` |
| 4. Deploy backend + MongoDB | Railway steps below |
| 5. Health test and CI workflow | `server/app.test.js`, `.github/workflows/ci.yml` |
| 6. Break the test, then fix it | Steps below |
| Bonus. React frontend | `client/` |

## Tasks 1 to 3: run locally

Start Docker Desktop first.

```bash
# Task 1: backend only
cd server
docker build -t first-time .
docker run -p 5000:5000 first-time
```

Open http://localhost:5000/api/health. It shows `{"status":"ok"}`.
`/api/todos` returns 503 here because there is no database yet.
Press Ctrl+C before the next step, because both use port 5000.

```bash
# Task 2: backend + MongoDB + frontend
cd ..
docker compose up --build
```

Open http://localhost:3000 and add a todo.

## Push to GitHub

Create an empty repository on GitHub, then run this in the project folder:

```bash
git init -b main
git add .
git commit -m "Add CI workflow"
git remote add origin https://github.com/medoashraff1200-del/web-lab10.git
git push -u origin main
```

Open the **Actions** tab. The run should be green. **Take the green screenshot.**

## Task 4: deploy on Railway

1. On railway.com, log in with GitHub: **New Project > Deploy from GitHub repo**, and pick the repo.
2. Service **Settings > Root Directory**: `/server`. (The first build may fail before you set this.)
3. On the canvas: **+ New > Database > MongoDB**.
4. Backend service **Variables**: add `MONGO_URI` = `${{MongoDB.MONGO_URL}}`, then **Deploy**.
   The name before the dot must match the database service's name.
5. Backend **Settings > Networking > Generate Domain**. Do not add a `PORT` variable, Railway sets it.
6. Open `https://YOUR-BACKEND.up.railway.app/api/health`, then `/api/todos` (it shows `[]`).

## Task 5: Wait for CI

Backend service **Settings**: turn on **Wait for CI**.

## Task 6: break the test, then fix it

In `server/app.test.js` change `toBe(200)` to `toBe(500)`, then:

```bash
git commit -am "Break the test on purpose"
git push
```

The Actions run turns red. **Take the red screenshot**, and check that Railway skipped the deployment.
Change it back to `toBe(200)`, then:

```bash
git commit -am "Fix the test"
git push
```

The run turns green and Railway deploys.

## Bonus: frontend on Railway

1. **+ New > GitHub Repo**, same repo, **Root Directory** `/client`.
2. Frontend **Variables**: `VITE_API_URL` = `https://YOUR-BACKEND.up.railway.app`, then deploy.
   It is read at build time, so redeploy if you change it.
3. **Generate Domain** for the frontend.
4. Backend **Variables**: `CLIENT_URL` = `https://YOUR-FRONTEND.up.railway.app`, then deploy.

## Submit

- The Railway URL
- One green and one red Actions screenshot
