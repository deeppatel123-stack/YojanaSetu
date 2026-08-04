import React, { createContext, useContext, useState, useEffect } from 'react';
const AuthContext = createContext(undefined);
// Simple localStorage-based auth for demo purposes
const USERS_STORAGE_KEY = 'yojanasetu_users';
const CURRENT_USER_KEY = 'yojanasetu_current_user';
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        // Check for existing session
        const storedUser = localStorage.getItem(CURRENT_USER_KEY);
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            }
            catch {
                localStorage.removeItem(CURRENT_USER_KEY);
            }
        }
        setIsLoading(false);
    }, []);
    const getUsers = () => {
        const stored = localStorage.getItem(USERS_STORAGE_KEY);
        return stored ? JSON.parse(stored) : {};
    };
    const saveUsers = (users) => {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    };
    const login = async (email, password) => {
        const users = getUsers();
        const userEntry = users[email.toLowerCase()];
        if (!userEntry) {
            return { success: false, error: 'No account found with this email' };
        }
        if (userEntry.password !== password) {
            return { success: false, error: 'Incorrect password' };
        }
        setUser(userEntry.user);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userEntry.user));
        return { success: true };
    };
    const register = async (name, email, password, role) => {
        const users = getUsers();
        const emailLower = email.toLowerCase();
        if (users[emailLower]) {
            return { success: false, error: 'An account with this email already exists' };
        }
        const newUser = {
            id: crypto.randomUUID(),
            name,
            email: emailLower,
            role,
            createdAt: new Date().toISOString(),
        };
        users[emailLower] = { user: newUser, password };
        saveUsers(users);
        setUser(newUser);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
        return { success: true };
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem(CURRENT_USER_KEY);
    };
    const listUsers = () => {
        const users = getUsers();
        return Object.values(users).map(entry => ({ ...entry.user, hasProfile: !!localStorage.getItem(`yojanasetu_profile_${entry.user.id}`) }));
    };
    const deleteUser = (email) => {
        const users = getUsers();
        const emailLower = email.toLowerCase();
        const entry = users[emailLower];
        if (!entry) {
            return { success: false, error: 'User not found' };
        }
        if (entry.user.id === user?.id) {
            return { success: false, error: 'You cannot delete your own account' };
        }
        delete users[emailLower];
        saveUsers(users);
        try {
            localStorage.removeItem(`yojanasetu_profile_${entry.user.id}`);
        }
        catch {
        }
        return { success: true };
    };
    return (<AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            register,
            logout,
            listUsers,
            deleteUser,
        }}>
      {children}
    </AuthContext.Provider>);
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
