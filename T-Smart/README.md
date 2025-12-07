# Tracksmart — Boilerplate (Frontend + Firebase Functions)

This repository contains a minimal, working boilerplate for *Tracksmart*:
- `frontend/` — Vite + React + TypeScript app with Firebase auth, pages, and conference skeleton.
- `functions/` — Firebase Cloud Functions (TypeScript) with `createMeeting`, `joinMeeting`, `detectEngagement` (stub), and `saveRecordingMetadata`.

**What is included**
- Authentication (Firebase email/password + Google) wired on frontend.
- Firestore integration examples.
- Cloud Functions endpoints as HTTP endpoints (TypeScript).
- Conference page with Firestore-based signalling skeleton and MediaRecorder upload example.
- `.env.example` files and deployment notes.

**How to use (local dev)**
1. Install Firebase CLI and Node.js.
2. Create a Firebase project and enable Authentication, Firestore, Storage, Functions.
3. Copy `frontend/.env.example` to `frontend/.env` and fill in Firebase config values.
4. Copy `functions/.env.example` to `functions/.env` and set `GEMINI_API_KEY` for production (optional).
5. Install dependencies:

```bash
# frontend
cd frontend
npm install

# functions
cd ../functions
npm install
```

6. Run frontend:

```bash
cd frontend
npm run dev
```

7. Emulate or deploy functions:

```bash
# deploy functions
cd functions
npm run build
firebase deploy --only functions
```

**Notes**
- The `detectEngagement` function is a stub returning randomized labels. Replace with real model calls.
- This boilerplate is intended as a starting point. Security rules, error handling, and production hardening required.

