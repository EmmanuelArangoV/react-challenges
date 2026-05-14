import { createContext, useState, useEffect, type ReactNode } from 'react';
export interface User {
    name: string;
    email: string;
    role: string;
}
interface UserContextType {
    user: User | null;
    login: (userData: User) => void;
    logout: () => void;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}
// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext<UserContextType | null>(null);
interface ProviderProps {
    children: ReactNode;
}
export function UserProvider({ children }: ProviderProps) {
    const [user, setUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('context_user');
        if (saved) {
            return JSON.parse(saved);
        }
        return null;
    });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        if (user) {
            localStorage.setItem('context_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('context_user');
        }
    }, [user]);
    const login = (userData: User) => {
        setIsLoading(true);
        setError(null);
        setTimeout(() => {
            if (!userData.email || !userData.name) {
                setError('El email y el nombre son obligatorios');
            } else {
                setUser(userData);
            }
            setIsLoading(false);
        }, 1000);
    };
    const logout = () => {
        setUser(null);
    };
    return (
        <UserContext.Provider value={{ 
            user, 
            login, 
            logout, 
            isLoading, 
            error, 
            isAuthenticated: !!user 
        }}>
            {children}
        </UserContext.Provider>
    );
}
