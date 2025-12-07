import React, { useState } from 'react'
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { auth, provider } from '../firebase'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState(''), [password,setPassword]=useState('');
  const nav = useNavigate();
  async function handleEmailLogin(e:React.FormEvent){
    e.preventDefault();
    try{
      await signInWithEmailAndPassword(auth, email, password);
      nav('/');
    }catch(err){
      alert('Login failed: '+(err as any).message)
    }
  }
  async function handleGoogle(){
    try{
      await signInWithPopup(auth, provider);
      nav('/');
    }catch(err){
      alert('Google sign-in failed')
    }
  }
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleEmailLogin} className="grid">
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="row">
          <button type="submit">Sign in</button>
          <button type="button" onClick={handleGoogle}>Sign in with Google</button>
        </div>
      </form>
      <p className="small">No account? <a href="/register">Register</a></p>
    </div>
  )
}
