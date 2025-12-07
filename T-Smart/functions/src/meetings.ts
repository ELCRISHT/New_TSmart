import { Request, Response } from 'express';
import * as admin from 'firebase-admin';

const db = admin.firestore();

export async function createMeetingHandler(req: Request, res: Response){
  try{
    const { title, scheduledFor, host } = req.body;
    if(!host) return res.status(400).json({ error: 'host required' });
    const docRef = db.collection('meetings').doc();
    const roomId = 'room_' + docRef.id;
    const data = { title: title || 'Untitled', host, createdAt: admin.firestore.FieldValue.serverTimestamp(), scheduledFor: scheduledFor || null, status: scheduledFor ? 'scheduled' : 'live', roomId, participants: [] };
    await docRef.set(data);
    res.json({ meetingId: docRef.id, roomId });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
}

export async function joinMeetingHandler(req: Request, res: Response){
  try{
    const { meetingId, uid } = req.body;
    if(!meetingId || !uid) return res.status(400).json({ error: 'meetingId and uid required' });
    const ref = db.collection('meetings').doc(meetingId);
    await ref.update({ participants: admin.firestore.FieldValue.arrayUnion(uid) });
    const snap = await ref.get();
    res.json({ meeting: snap.data() });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
}
