import React, { useState } from 'react'
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth'
import { auth, provider, db } from '../firebase'
import { useNavigate } from 'react-router-dom'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'

export default function Register(){
  const [name,setName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState(''), [confirm,setConfirm]=useState('');
  const nav = useNavigate();
  async function handleCreate(e:React.FormEvent){
    e.preventDefault();
    if(password !== confirm) return alert('Passwords do not match');
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    // create user doc
    await setDoc(doc(db,'users', cred.user.uid), { displayName: name, email, createdAt: serverTimestamp() });
    nav('/');
  }
  async function handleGoogle(){
    const result = await signInWithPopup(auth, provider);
    const u = result.user;
    await setDoc(doc(db,'users', u.uid), { displayName: u.displayName, email: u.email, createdAt: serverTimestamp() }, { merge: true });
    nav('/');
  }
  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleCreate} className="grid">
        <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <input placeholder="Confirm password" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
        <div className="row">
          <button type="submit">Sign Up</button>
          <button type="button" onClick={handleGoogle}>Sign up with Google</button>
        </div>
      </form>
      <p className="small">Have an account? <a href="/login">Login</a></p>
    </div>
  )
}
