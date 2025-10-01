"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useState } from "react"

export type UserRegistration = {
    email: string,
    username: string,
    password: string
}

type AuthContentProps = {
   token: string | null,
   user: UserRegistration | null
   login: (user: UserRegistration) => Promise<void> 
}


const AuthContext = createContext({} as AuthContentProps)

export const AuthProvider = ({children}: {children: React.ReactNode}) => {

    const [token, setToken] = useState<string | null>(null)
    const [user, setUser] = useState<UserRegistration | null>(null)
    const router = useRouter();
    

    const login = async(user: UserRegistration) => {
        const res = await fetch("http://localhost:4000/auth/register", {
                method: "POST",
                body: JSON.stringify(user),
                headers: {"Content-Type": "application/json"}
        })
        
        console.log(user)
        const data = await res.json()
       

        if(res.ok) {
            router.push("/login")
        }
    };

    return (
        <AuthContext.Provider value={{token, user, login}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext)