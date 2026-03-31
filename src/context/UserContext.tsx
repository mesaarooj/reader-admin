"use client"
import { User } from '@/types/interfaces/user/user';
import { createContext, useEffect, useState } from 'react';

interface UserContextType{
    user: User | null;
    setUser:(user:User | null)=>void;
    token:String | null;
    setToken:(token:String)=>void;
    isLoading:boolean | null;
    setIsLoading:(isLoading:boolean)=>void;
}
const UserContext=createContext<UserContextType>({
    user:null,
    setUser:()=>{},
    token:null,
    setToken:()=>{},
    isLoading:false,
    setIsLoading:()=>{}
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [user,setUser]=useState<User | null>(null);
    const [token,setToken]=useState<String | null>(null);
    const [isLoading,setIsLoading]=useState(false);
  
    const getUser=()=>{
      const userData= localStorage.getItem('user');
      const tokenData=localStorage.getItem('access_token');

      if(userData && userData!=="undefined"){
        let userObj=JSON.parse(userData);
        setUser(userObj);
      }
      setToken(tokenData);
    }

    useEffect(()=>{
      getUser();
    },[])
    
    return (
      <UserContext.Provider value={{user,setUser,token,setToken,isLoading,setIsLoading}}>{children}</UserContext.Provider>
    )
  }

export default UserContext;