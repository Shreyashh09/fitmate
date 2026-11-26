# Repository Guidelines

## Project Structure & Module Organization

FitMate is a MERN application with separate frontend and backend packages. The React/Vite application lives in `frontend/`: place UI in `src/pages/` and `src/components/`, shared state in `src/context/`, styles beside their corresponding components or pages, and static files in `public/` or `src/assets/`. The Express API lives in `backend/`: define endpoints in `routes/`, request handling in `controllers/`, Mongoose schemas in `models/`, database setup in `config/`, and external-service helpers in `utils/`.

## Build, Test, and Development Commands

Run package commands from the applicable directory:

```bash
cd frontend && npm run dev    # Start Vite with hot reload
cd frontend && npm run build  # Create a production bundle
cd frontend && npm run lint   # Check JavaScript and JSX with ESLint
cd backend && npm start       # Start the Express server
cd backend && npm run dev     # Start the server with nodemon
```

The backend does not yet have an automated test suite: its current `npm test` script intentionally exits with an error. Do not treat it as a passing test command.

## Coding Style & Naming Conventions

Use JavaScript and JSX. Build frontend views as functional React components. Name components and pages in PascalCase (for example, `CalorieTracker`); use camelCase for functions, variables, controller methods, and route handlers. Follow the existing frontend ESLint configuration and resolve lint errors before submitting frontend changes. Preserve the surrounding formatting in backend files, which use CommonJS modules and semicolons.

## Testing Guidelines

For frontend changes, run `npm run lint` and `npm run build` in `frontend/`. For backend changes, manually exercise the affected API routes and confirm `GET /health` returns a successful response. Add focused automated tests alongside new testing infrastructure when it is introduced; do not claim coverage targets that the repository does not enforce.

## Commits & Pull Requests

Use Conventional Commit-style subjects, such as `feat: add calorie entry validation` or `fix: handle missing workout plan`. Keep commits focused. Pull requests should explain the user-visible or API impact, list verification performed, link the relevant issue when available, and include screenshots for UI changes.

## Security & Configuration

Keep secrets out of source control. Configure backend values such as `MONGODB_URI` and `GEMINI_API_KEY` through environment variables. Configure Firebase in the frontend with the required `VITE_FIREBASE_*` variables. Never commit local `.env` files or real credentials.
