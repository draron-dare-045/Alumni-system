# Alumni Management System — Frontend

This frontend for the Alumni System is built with Next.js + Tailwind CSS + TypeScript.

> This README is structured for Ubuntu developers and AI pair programmers working with the repo cloned from https://github.com/draron-dare-045/Alumni-system.git.

## Prerequisites

- Node.js 20+ (with npm)
- Git
- The backend service should be running at `http://localhost:8000`

## Install and run

```bash
cd ~/projects/Alumni-system
npm install
npm run build
npm run dev
```

Open: `http://localhost:3000`

## Styles not appearing?

1. Confirm Tailwind CSS is included:
   - `@tailwind base; @tailwind components; @tailwind utilities;` in `src/app/globals.css`.
2. Confirm file is loaded by the browser (network tab shows `/ _next/static/css/app/layout.css`).
3. Hard refresh:
   - `Ctrl+F5` on Ubuntu.
4. Rebuild if needed:

```bash
rm -rf .next node_modules
npm install
npm run build
npm run dev
```

5. Verify the page contains Tailwind classes with:

```bash
curl -s http://localhost:3000 | grep -q 'bg-gradient-to-br' && echo 'CSS loaded'
```

## API Integration (Backend)

Your frontend API client is in `lib/api.ts` and expects backend endpoints:
- `http://localhost:8000/api/alumni/`
- `http://localhost:8000/api/events/`
- `http://localhost:8000/api/chapters/` etc.

Ensure backend is running and CORS allows `http://localhost:3000`.

## Handoff Checklist for AI / Developer

### Backend
- Docker SQL container on port 1433
- DB created: `Alumnidb`
- `python manage.py makemigrations && python manage.py migrate`
- `python manage.py runserver 0.0.0.0:8000`
- API smoke test: `curl -s http://localhost:8000/api/alumni/`

### Frontend
- `npm run dev` on `localhost:3000`
- Verify page renders with full classes and colors
- Permission: no external script blockers

## Commit and Push

From each repo root run:

```bash
git status
git add .
git commit -m 'docs: ubuntu-friendly setup + frontend style troubleshooting'
git push origin main
```

If your branch is not main, use the appropriate branch name.

---

## License

MIT.
