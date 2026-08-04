import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { studentSchemes, farmerSchemes } from '@/lib/mockData';
const SchemeContext = createContext(undefined);
const SCHEMES_STORAGE_KEY = 'yojanasetu_schemes';
const seedSchemes = [...studentSchemes, ...farmerSchemes];
const loadSchemes = () => {
    try {
        const stored = localStorage.getItem(SCHEMES_STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    }
    catch {
    }
    return seedSchemes;
};
export function SchemeProvider({ children }) {
    const [schemes, setSchemes] = useState(loadSchemes);
    useEffect(() => {
        try {
            localStorage.setItem(SCHEMES_STORAGE_KEY, JSON.stringify(schemes));
        }
        catch {
        }
    }, [schemes]);
    const getSchemesByRole = useCallback((role) => {
        if (role === 'student') {
            return schemes.filter(s => s.targetGroup === 'student');
        }
        if (role === 'farmer') {
            return schemes.filter(s => s.targetGroup === 'farmer');
        }
        return schemes;
    }, [schemes]);
    const addScheme = (scheme) => {
        const newScheme = { ...scheme, id: scheme.id || `s_${Date.now()}` };
        setSchemes(prev => [...prev, newScheme]);
        return newScheme;
    };
    const updateScheme = (id, updates) => {
        setSchemes(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    };
    const deleteScheme = (id) => {
        setSchemes(prev => prev.filter(s => s.id !== id));
    };
    const resetSchemes = () => {
        setSchemes(seedSchemes);
    };
    return (<SchemeContext.Provider value={{
            schemes,
            getSchemesByRole,
            addScheme,
            updateScheme,
            deleteScheme,
            resetSchemes
        }}>
      {children}
    </SchemeContext.Provider>);
}
export function useSchemes() {
    const context = useContext(SchemeContext);
    if (context === undefined) {
        throw new Error('useSchemes must be used within a SchemeProvider');
    }
    return context;
}