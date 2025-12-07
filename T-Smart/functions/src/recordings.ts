import { Request, Response } from 'express';
import * as admin from 'firebase-admin';
const db = admin.firestore();

export async function saveRecordingMetadataHandler(req: Request, res: Response){
  try{
    const { owner, roomId, storagePath, url, duration } = req.body;
    if(!owner || !storagePath) return res.status(400).json({ error: 'owner and storagePath required' });
    const data = { owner, roomId, storagePath, url: url || null, duration: duration || null, createdAt: admin.firestore.FieldValue.serverTimestamp() };
    const ref = await db.collection('recordings').add(data);
    res.json({ id: ref.id, ...data });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
}
