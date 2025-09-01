import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../services/firebase";
import {
    onAuthStateChanged,
    signOut,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
} from "firebase/auth";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => {
            setUser(u || null);
            setAuthLoading(false);
        });
        return () => unsub();
    }, []);

    const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
    const register = async (name, email, password) => {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        if (name) await updateProfile(cred.user, { displayName: name });
    };
    const logout = () => signOut(auth);

    return (
        <AuthContext.Provider value={{ user, authLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
