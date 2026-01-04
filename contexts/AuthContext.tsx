'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/lib/types';
import { getFromStorage, setToStorage, removeFromStorage, STORAGE_KEYS } from '@/lib/utils/storage';

interface AuthContextType {
    user: User | null;
    login: (data: { username: string }) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const initAuth = () => {
            try {
                const storedUser = getFromStorage<User | null>(STORAGE_KEYS.AUTH_USER, null);
                if (storedUser) {
                    setUser(storedUser);
                }
            } catch (error) {
                console.error('Failed to restore auth session:', error);
            } finally {
                setIsLoading(false);
            }
        };

        initAuth();
    }, []);

    const login = async ({ username }: { username: string }) => {
        // Simulating API call
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                // Mock user data
                const newUser: User = {
                    id: 1,
                    nome: 'Administrador',
                    username: username,
                    email: 'admin@locadora.com',
                    perfil: 'admin',
                    ativo: true,
                };

                setUser(newUser);
                setToStorage(STORAGE_KEYS.AUTH_USER, newUser);
                resolve();
            }, 500); // Artificial delay
        });
    };

    const logout = () => {
        setUser(null);
        removeFromStorage(STORAGE_KEYS.AUTH_USER);
        router.push('/login');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated: !!user,
                isLoading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
