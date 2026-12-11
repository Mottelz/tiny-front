import { useState, useEffect } from "react";
import { getProfile, login } from '../api';
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }){
    const [ user, setUser ] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;

        let ignore = false;
        getProfile(token).then((profile) => {
            if (!ignore) setUser(profile) 
        }).catch(() => localStorage.removeItem("token"))

        return () => {
            ignore = true;
        }
    }, [])

    async function logIn(email, password) {
        const { access_token } = await login(email, password);
        localStorage.setItem("token", access_token);
        setUser(await getProfile(access_token))
    }

    function logOut() {
        localStorage.removeItem("token")
        setUser(null);
    }

    return <AuthContext value={{user, logIn, logOut}}>{children}</AuthContext>
}

export default AuthProvider;