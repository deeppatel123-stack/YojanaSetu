import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultProfile } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { fetchApi } from '@/lib/api';

const ProfileContext = createContext(undefined);

const isCompleteData = (p) => Boolean(p && p.age && p.gender && p.state && p.incomeRange && p.occupation && p.category && p.education && p.familyStatus);

export function ProfileProvider({ children }) {
    const { user, isAuthenticated } = useAuth();
    const [profile, setProfile] = useState(defaultProfile);
    const [currentStep, setCurrentStep] = useState(0);
    const [showSummary, setShowSummary] = useState(false);
    const [isLoadingProfile, setIsLoadingProfile] = useState(false);

    const loadProfile = useCallback(async () => {
        if (!isAuthenticated) {
            setProfile(defaultProfile);
            setShowSummary(false);
            setCurrentStep(0);
            return;
        }

        setIsLoadingProfile(true);
        try {
            const data = await fetchApi('/profile');
            if (data.success && data.profile) {
                const fetched = data.profile;
                setProfile(prev => ({ ...prev, ...fetched }));
                setShowSummary(isCompleteData(fetched));
            }
        } catch {
            setProfile(defaultProfile);
            setShowSummary(false);
        } finally {
            setIsLoadingProfile(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        loadProfile();
    }, [loadProfile]);

    const updateProfile = (updates) => {
        setProfile(prev => ({ ...prev, ...updates }));
    };

    const isProfileComplete = isCompleteData(profile);

    const completeProfile = async () => {
        if (isAuthenticated) {
            try {
                const data = await fetchApi('/profile', {
                    method: 'PUT',
                    body: JSON.stringify(profile),
                });
                if (data.success && data.profile) {
                    setProfile(prev => ({ ...prev, ...data.profile }));
                }
            } catch (err) {
                console.error('Failed to save profile to server:', err);
            }
        }
        setShowSummary(true);
    };

    const editProfile = () => {
        setCurrentStep(0);
        setShowSummary(false);
    };

    return (
        <ProfileContext.Provider value={{
            profile,
            setProfile,
            updateProfile,
            isProfileComplete,
            currentStep,
            setCurrentStep,
            showSummary,
            setShowSummary,
            completeProfile,
            editProfile,
            isLoadingProfile,
            reloadProfile: loadProfile,
        }}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    const context = useContext(ProfileContext);
    if (context === undefined) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
}