import { Request, Response } from 'express';

/**
 * Stubbed detectEngagement endpoint.
 * Expects { meetingId, uid, frameBase64 } - but this stub ignores image and returns a random label.
 * Replace with real model call (Gemini Vision or other) in production.
 */

const LABELS = ['attentive','distracted','inactive','away'];

export async function detectEngagementHandler(req: Request, res: Response){
  try{
    const { meetingId, uid } = req.body;
    if(!meetingId || !uid) return res.status(400).json({ error: 'meetingId and uid required' });
    const label = LABELS[Math.floor(Math.random()*LABELS.length)];
    const confidence = Math.random()*0.4 + 0.6;
    // In production, call a model here and store result in Firestore.
    res.json({ label, confidence });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'internal' });
  }
}
