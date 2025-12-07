import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, collection, setDoc, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore'
import { db, storage } from '../firebase'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

export default function Conference(){
  const { roomId } = useParams();
  const localVideoRef = useRef<HTMLVideoElement|null>(null);
  const [localStream, setLocalStream] = useState<MediaStream|null>(null);
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder|null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [remoteStreams, setRemoteStreams] = useState<MediaStream[]>([]);

  useEffect(()=> {
    async function init(){
      const s = await navigator.mediaDevices.getUserMedia({ video:true, audio:true });
      setLocalStream(s);
      if(localVideoRef.current) localVideoRef.current.srcObject = s;
      // Simple signalling: write presence to Firestore
      const docRef = doc(collection(db,'rooms'), roomId || 'unknown');
      await setDoc(docRef, { roomId, updatedAt: serverTimestamp() }, { merge:true });
      // subscribe to changes (placeholder)
      onSnapshot(docRef, snap=> {
        // handle remote peers (not implemented fully)
      });
    }
    init();
    return ()=> {
      localStream?.getTracks().forEach(t=>t.stop());
    }
  }, [roomId]);

  function startRecording(){
    if(!localStream) return;
    const mr = new MediaRecorder(localStream as MediaStream, { mimeType: 'video/webm; codecs=vp8' });
    mediaRecorderRef.current = mr;
    chunksRef.current = [];
    mr.ondataavailable = e => { if(e.data.size>0) chunksRef.current.push(e.data); };
    mr.onstop = async () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      const filename = `recordings/${Date.now()}.webm`;
      const sRef = ref(storage, filename);
      await uploadBytes(sRef, blob);
      const url = await getDownloadURL(sRef);
      await addDoc(collection(db,'recordings'), { roomId, url, createdAt: serverTimestamp() });
      alert('Recording uploaded');
    };
    mr.start(1000);
    setRecording(true);
  }

  function stopRecording(){
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  return (
    <div>
      <h2>Conference — {roomId}</h2>
      <div className="video-grid">
        <video ref={localVideoRef} autoPlay playsInline muted></video>
        {remoteStreams.map((s, i)=> <video key={i} autoPlay playsInline srcObject={s as any}></video>)}
      </div>
      <div className="row" style={{marginTop:12}}>
        {!recording ? <button onClick={startRecording}>Start Recording</button> : <button onClick={stopRecording}>Stop Recording</button>}
      </div>
    </div>
  )
}
