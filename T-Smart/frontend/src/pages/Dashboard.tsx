import React, { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function Dashboard(){
  const nav = useNavigate();
  const [title,setTitle] = useState('');
  async function createMeeting(){
    // simple create -> write a meeting doc; Cloud Functions can be used instead
    const docRef = await addDoc(collection(db,'meetings'), {
      title: title || 'Ad-hoc Meeting',
      host: 'local', createdAt: serverTimestamp(), status: 'live', roomId: 'room_'+Date.now()
    });
    nav('/conference/' + (await docRef.get()).id);
  }
  return (
    <div>
      <h2>Dashboard</h2>
      <div className="grid">
        <input placeholder="Meeting title" value={title} onChange={e=>setTitle(e.target.value)} />
        <div className="row">
          <button onClick={createMeeting}>Create Meeting (client-side)</button>
          <button onClick={()=>nav('/personal')}>Personal Room</button>
        </div>
      </div>
    </div>
  )
}
