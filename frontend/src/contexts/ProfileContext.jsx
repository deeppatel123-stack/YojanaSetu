import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultProfile } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';
const ProfileContext = createContext(undefined);
const PROFILE_STORAGE_KEY = (userId) => `yojanasetu_profile_${userId}`;
const isCompleteData = (p) => Boolean(p && p.age && p.gender && p.state && p.incomeRange && p.occupation && p.category && p.education && p.familyStatus);
export function ProfileProvider({ children }) {
    const { user } = useAuth();
    const userId = user?.id || null;
    const [profile, setProfile] = useState(defaultProfile);
    const [currentStep, setCurrentStep] = useState(0);
    const [showSummary, setShowSummary] = useState(false);
    useEffect(() => {
        if (!userId) {
            setProfile(defaultProfile);
            setShowSummary(false);
            setCurrentStep(0);
            return;
        }
        try {
            const stored = localStorage.getItem(PROFILE_STORAGE_KEY(userId));
            const parsed = stored ? JSON.parse(stored) : null;
            setProfile({ ...defaultProfile, ...(parsed || {}) });
            setShowSummary(isCompleteData(parsed));
        }
        catch {
            setProfile(defaultProfile);
            setShowSummary(false);
        }
        setCurrentStep(0);
    }, [userId]);
    const updateProfile = (updates) => {
        setProfile(prev => ({ ...prev, ...updates }));
    };
    const isProfileComplete = isCompleteData(profile);
    const completeProfile = () => {
        if (userId) {
            localStorage.setItem(PROFILE_STORAGE_KEY(userId), JSON.stringify(profile));
        }
        setShowSummary(true);
    };
    const editProfile = () => {
        setCurrentStep(0);
        setShowSummary(false);
    };
    return (<ProfileContext.Provider value={{
            profile,
            setProfile,
            updateProfile,
            isProfileComplete,
            currentStep,
            setCurrentStep,
            showSummary,
            setShowSummary,
            completeProfile,
            editProfile
        }}>
      {children}
    </ProfileContext.Provider>);
}
export function useProfile() {
    const context = useContext(ProfileContext);
    if (context === undefined) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
}