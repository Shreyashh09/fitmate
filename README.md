# FitMate

##  A MERN stack-based web application that delivers personalized workout and diet plans by integrating with the Gemini API. The application should consider individual user data, such as age, weight, fitness goals, and dietary preferences, to generate a plan suited to their unique requirements.

## Local setup

Use Node.js 24 and npm. Start MongoDB locally on port 27017, or use a
MongoDB Atlas connection string. The app uses the `fitmate` database locally.

Install each package separately:

```bash
cd backend
npm ci
```

```bash
cd frontend
npm ci
```

Create `backend/.env` from `backend/.env.example` and `frontend/.env.local`
from `frontend/.env.example`. Fill in your own values; keep local environment
files out of source control. The Gemini key belongs only in the backend.

- Get Firebase web configuration from Firebase Console → Project settings →
  Your apps. Enable Authentication → Sign-in method → Email/Password, and
  ensure `localhost` is an authorized domain.
- Get the Gemini key from Google AI Studio. `GEMINI_MODEL` selects the model;
  the configured default is `gemini-3.5-flash-lite`, using the `v1beta` API
  with low thinking effort. For temporary 429/503/504 errors, one retry uses
  `GEMINI_FALLBACK_MODEL` (default `gemini-3-flash-preview`), which was verified
  generating both workout and diet plans. Gemini 2.5 Flash models returned unavailable-to-new-users
  errors with this project's key.
- Set `MONGODB_URI` for your database. Atlas users also need a database user
  and an IP access-list entry.

Start the API and frontend in separate terminals:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Open <http://localhost:5174>. The local API uses port 4001; check
<http://localhost:4001/health>. These ports avoid another local project's
4000/5173 listeners. If changing the API port, update both backend `PORT` and
frontend `VITE_API_BASE_URL`, then restart both servers.

Sign up, complete onboarding, then visit the workout, diet, and calorie pages.
Frontend verification: `npm run lint` and `npm run build` in `frontend/`.
The backend does not yet have automated tests. Gemini failures currently use
fallback plans, so a displayed plan alone does not prove an AI call succeeded.
