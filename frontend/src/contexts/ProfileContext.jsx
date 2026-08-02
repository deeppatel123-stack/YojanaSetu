import React, { createContext, useContext, useState } from 'react';
import { defaultProfile } from '@/lib/mockData';
const ProfileContext = createContext(undefined);
export function ProfileProvider({ children }) {
    const [profile, setProfile] = useState(defaultProfile);
    const [currentStep, setCurrentStep] = useState(0);
    const updateProfile = (updates) => {
        setProfile(prev => ({ ...prev, ...updates }));
    };
    const isProfileComplete = Boolean(profile.age &&
        profile.gender &&
        profile.state &&
        profile.incomeRange &&
        profile.occupation &&
        profile.category &&
        profile.education &&
        profile.familyStatus);
    return (<ProfileContext.Provider value={{
            profile,
            setProfile,
            updateProfile,
            isProfileComplete,
            currentStep,
            setCurrentStep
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
