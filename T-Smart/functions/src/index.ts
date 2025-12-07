import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as cors from 'cors';
import express from 'express';
import { createMeetingHandler, joinMeetingHandler } from './meetings';
import { detectEngagementHandler } from './detectEngagement';
import { saveRecordingMetadataHandler } from './recordings';

admin.initializeApp();
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.post('/createMeeting', createMeetingHandler);
app.post('/joinMeeting', joinMeetingHandler);
app.post('/detectEngagement', detectEngagementHandler);
app.post('/saveRecordingMetadata', saveRecordingMetadataHandler);

export const api = functions.https.onRequest(app);
