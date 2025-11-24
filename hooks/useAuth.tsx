import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User } from '../types/types';
import { storage } from '../utils/storage';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    register: (email: string, password: string, username: string) => Promise<boolean>;
    logout: () => void;
    updateProfile: (updates: Partial<User>) => Promise<boolean>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadCurrentUser();
    }, []);

    const loadCurrentUser = async () => {
        try {
            const currentUser = await storage.getCurrentUser();
            setUser(currentUser);
        } catch (error) {
            console.error('Error loading current user:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email: string, password: string): Promise<boolean> => {
        try {
            const users = await storage.getUsers();
            const foundUser = users.find(u => u.email === email && u.password === password);

            if (foundUser) {
                setUser(foundUser);
                await storage.setCurrentUser(foundUser);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    };

    const register = async (email: string, password: string, username: string): Promise<boolean> => {
        try {
            const users = await storage.getUsers();

            if (users.find(u => u.email === email)) {
                return false;
            }

            const newUser: User = {
                id: Date.now().toString(),
                email,
                password,
                username,
                createdAt: new Date(),
            };

            users.push(newUser);
            await storage.saveUsers(users);
            setUser(newUser);
            await storage.setCurrentUser(newUser);
            return true;
        } catch (error) {
            console.error('Registration error:', error);
            return false;
        }
    };

    const logout = async () => {
        setUser(null);
        await storage.setCurrentUser(null);
    };

    const updateProfile = async (updates: Partial<User>): Promise<boolean> => {
        try {
            if (!user) return false;

            const users = await storage.getUsers();
            const userIndex = users.findIndex(u => u.id === user.id);

            if (userIndex === -1) return false;

            const updatedUser = { ...users[userIndex], ...updates };
            users[userIndex] = updatedUser;

            await storage.saveUsers(users);
            setUser(updatedUser);
            await storage.setCurrentUser(updatedUser);
            return true;
        } catch (error) {
            console.error('Profile update error:', error);
            return false;
        }
    };

    const value: AuthContextType = {
        user,
        login,
        register,
        logout,
        updateProfile,
        isLoading,
    };

    return (
        <AuthContext.Provider value={value} >
            {children}
        </AuthContext.Provider>
    );
};