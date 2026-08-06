import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchApi, setAuthToken, removeAuthToken, getAuthToken } from '@/lib/api';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const checkAuth = useCallback(async () => {
        const token = getAuthToken();
        if (!token) {
            setUser(null);
            setIsLoading(false);
            return;
        }

        try {
            const data = await fetchApi('/auth/me');
            if (data.success && data.user) {
                setUser(data.user);
            } else {
                removeAuthToken();
                setUser(null);
            }
        } catch {
            removeAuthToken();
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    const login = async (email, password) => {
        try {
            const data = await fetchApi('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });

            if (data.success && data.token) {
                setAuthToken(data.token);
                setUser(data.user);
                return { success: true };
            }
            return { success: false, error: data.message || 'Login failed' };
        } catch (error) {
            return { success: false, error: error.message || 'Server connection error' };
        }
    };

    const register = async (nameArg, emailArg, passwordArg, roleArg) => {
        let name = nameArg;
        let email = emailArg;
        let password = passwordArg;
        let role = roleArg;

        if (typeof nameArg === 'object' && nameArg !== null) {
            name = nameArg.name;
            email = nameArg.email;
            password = nameArg.password;
            role = nameArg.role;
        }

        try {
            const data = await fetchApi('/auth/register', {
                method: 'POST',
                body: JSON.stringify({ name, email, password, role }),
            });

            if (data.success && data.token) {
                setAuthToken(data.token);
                setUser(data.user);
                return { success: true };
            }
            return { success: false, error: data.message || 'Registration failed' };
        } catch (error) {
            return { success: false, error: error.message || 'Server connection error' };
        }
    };

    const logout = () => {
        setUser(null);
        removeAuthToken();
    };

    const listUsers = async () => {
        try {
            const data = await fetchApi('/auth/users');
            if (data.success && data.users) {
                return data.users;
            }
            return [];
        } catch {
            return [];
        }
    };

    const deleteUser = async (userIdOrEmail) => {
        try {
            let targetId = userIdOrEmail;
            // If email is passed, search users list to find ID
            if (userIdOrEmail.includes('@')) {
                const users = await listUsers();
                const found = users.find(u => u.email.toLowerCase() === userIdOrEmail.toLowerCase());
                if (!found) return { success: false, error: 'User not found' };
                targetId = found.id;
            }

            const data = await fetchApi(`/auth/users/${targetId}`, {
                method: 'DELETE',
            });
            return { success: data.success, error: data.message };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            register,
            logout,
            listUsers,
            deleteUser,
            refreshUser: checkAuth,
        }}>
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
