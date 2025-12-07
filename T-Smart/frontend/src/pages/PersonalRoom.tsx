import React from 'react'
import { useNavigate } from 'react-router-dom'
export default function PersonalRoom(){
  const nav = useNavigate();
  const roomId = 'personal_' + Date.now();
  return (
    <div>
      <h2>Personal Room</h2>
      <p>Room ID: {roomId}</p>
      <button onClick={()=>nav('/conference/'+roomId)}>Start Personal Room</button>
    </div>
  )
}
