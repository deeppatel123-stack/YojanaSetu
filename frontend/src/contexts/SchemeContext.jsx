import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { studentSchemes, farmerSchemes } from '@/lib/mockData';
import { fetchApi } from '@/lib/api';

const SchemeContext = createContext(undefined);
const seedSchemes = [...studentSchemes, ...farmerSchemes];

export function SchemeProvider({ children }) {
    const [schemes, setSchemes] = useState(seedSchemes);
    const [isLoading, setIsLoading] = useState(false);

    const loadSchemes = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await fetchApi('/schemes');
            if (data.success && Array.isArray(data.schemes) && data.schemes.length > 0) {
                // Map MongoDB scheme fields (_id / schemeId) to id for UI compatibility
                const formatted = data.schemes.map(s => ({
                    ...s,
                    id: s.id || s.schemeId || s._id,
                }));
                setSchemes(formatted);
            }
        } catch {
            setSchemes(seedSchemes);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadSchemes();
    }, [loadSchemes]);

    const getSchemesByRole = useCallback((role) => {
        if (role === 'student') {
            return schemes.filter(s => s.targetGroup === 'student');
        }
        if (role === 'farmer') {
            return schemes.filter(s => s.targetGroup === 'farmer');
        }
        return schemes;
    }, [schemes]);

    const addScheme = async (schemeData) => {
        try {
            const data = await fetchApi('/schemes', {
                method: 'POST',
                body: JSON.stringify(schemeData),
            });
            if (data.success && data.scheme) {
                const newScheme = {
                    ...data.scheme,
                    id: data.scheme.id || data.scheme.schemeId || data.scheme._id,
                };
                setSchemes(prev => [newScheme, ...prev]);
                return newScheme;
            }
        } catch (err) {
            console.error('Add scheme failed:', err);
        }
        // Fallback local add if server error
        const fallback = { ...schemeData, id: schemeData.id || `s_${Date.now()}` };
        setSchemes(prev => [fallback, ...prev]);
        return fallback;
    };

    const updateScheme = async (id, updates) => {
        try {
            const data = await fetchApi(`/schemes/${id}`, {
                method: 'PUT',
                body: JSON.stringify(updates),
            });
            if (data.success && data.scheme) {
                const updated = {
                    ...data.scheme,
                    id: data.scheme.id || data.scheme.schemeId || data.scheme._id,
                };
                setSchemes(prev => prev.map(s => (s.id === id || s._id === id || s.schemeId === id) ? updated : s));
                return;
            }
        } catch (err) {
            console.error('Update scheme failed:', err);
        }
        setSchemes(prev => prev.map(s => (s.id === id || s._id === id || s.schemeId === id) ? { ...s, ...updates } : s));
    };

    const deleteScheme = async (id) => {
        try {
            await fetchApi(`/schemes/${id}`, {
                method: 'DELETE',
            });
        } catch (err) {
            console.error('Delete scheme failed:', err);
        }
        setSchemes(prev => prev.filter(s => s.id !== id && s._id !== id && s.schemeId !== id));
    };

    const resetSchemes = async () => {
        try {
            const data = await fetchApi('/schemes/reset', {
                method: 'POST',
            });
            if (data.success && Array.isArray(data.schemes)) {
                const formatted = data.schemes.map(s => ({
                    ...s,
                    id: s.id || s.schemeId || s._id,
                }));
                setSchemes(formatted);
                return;
            }
        } catch (err) {
            console.error('Reset schemes failed:', err);
        }
        setSchemes(seedSchemes);
    };

    return (
        <SchemeContext.Provider value={{
            schemes,
            isLoading,
            getSchemesByRole,
            addScheme,
            updateScheme,
            deleteScheme,
            resetSchemes,
            reloadSchemes: loadSchemes,
        }}>
            {children}
        </SchemeContext.Provider>
    );
}

export function useSchemes() {
    const context = useContext(SchemeContext);
    if (context === undefined) {
        throw new Error('useSchemes must be used within a SchemeProvider');
    }
    return context;
}