# Firebase Cloud Functions

Endpoints are exposed via a single Express app at `api` when deployed.

- POST /createMeeting
  - body: { title, scheduledFor, host }
- POST /joinMeeting
  - body: { meetingId, uid }
- POST /detectEngagement
  - body: { meetingId, uid, frameBase64 } (stub returns random label)
- POST /saveRecordingMetadata
  - body: { owner, roomId, storagePath, url, duration }

Build and deploy:

```bash
npm install
npm run build
firebase deploy --only functions
```
