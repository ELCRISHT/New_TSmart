import React, { useEffect, useState, createContext, useContext } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';

const AuthContext = createContext<{user:any, loading:boolean}>({user:null, loading:true});

export function AuthProvider({children}:{children:React.ReactNode}){
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    const unsub = onAuthStateChanged(auth, (u)=> {
      setUser(u);
      setLoading(false);
    });
    return ()=> unsub();
  },[]);

  return <AuthContext.Provider value={{user, loading}}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }
