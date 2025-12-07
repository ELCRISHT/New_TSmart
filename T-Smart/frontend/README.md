# Frontend (Vite + React)

Place your Firebase values in `.env` based on `.env.example`.

Run:

```bash
npm install
npm run dev
```

The Conference page uses a very simple Firestore presence doc for signalling. For production you should implement proper SDP exchange (offers/answers/ICE) via Firestore or a signalling server.
