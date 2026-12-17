import React, { createContext, useContext, useEffect, useState } from 'react';
import { getSession, removeSession } from '../api/sessions';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const restoreSession = async () => {
            try{
                const savedSession = await getSession();

                if (savedSession) {
                    setUser(savedSession);
                }
            } catch (error) {
                console.error('Could not restore session:', error);
                await removeSession();
            } finally {
                setLoading(false);
            }
        };

        restoreSession();
    }, []);

    const login = (userData) => {
        setUser(userData);
    };

    const logout = async () => {
        await removeSession();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
