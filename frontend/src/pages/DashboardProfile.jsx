import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { ProfileSummary } from '@/components/profile/ProfileSummary';
import { useProfile } from '@/contexts/ProfileContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { User, Edit3, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export default function DashboardProfile() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showSummary, setShowSummary, completeProfile, editProfile, isLoadingProfile } = useProfile();
    const { t } = useLanguage();
    const isStudent = user?.role === 'student';

    const handleProceed = () => {
        navigate('/dashboard/schemes');
    };

    const handleFormComplete = async () => {
        await completeProfile();
        setShowSummary(true);
    };

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-5xl font-sans text-foreground">
                
                {/* PAGE HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-border/80">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-[#0F6B73] border border-teal-200">
                                <User className="h-3.5 w-3.5" />
                                Citizen Profile Data
                            </span>
                        </div>
                        <h1 className="font-display text-3xl font-black text-foreground tracking-tight">
                            {showSummary ? 'Profile Overview' : 'Setup Profile Criteria'}
                        </h1>
                        <p className="text-sm text-muted-foreground font-medium mt-1">
                            {isStudent
                                ? 'Update your course, marks, and state to unlock tailored NSP & State scholarship matches.'
                                : 'Update your landholding, district, and crop details to unlock agricultural subsidy matches.'}
                        </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        {/* TOGGLE BUTTONS */}
                        <div className="flex bg-[#FAFBFC] border border-border/80 rounded-xl p-1 gap-1">
                            <button 
                                type="button"
                                onClick={editProfile}
                                className={`px-3 py-1.5 text-xs font-extrabold rounded-lg transition-all flex items-center gap-1.5 ${!showSummary ? 'bg-[#0F6B73] text-white shadow-xs' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                <Edit3 className="h-3.5 w-3.5" />
                                Edit Form
                            </button>
                            <button 
                                type="button"
                                onClick={() => setShowSummary(true)}
                                className={`px-3 py-1.5 text-xs font-extrabold rounded-lg transition-all flex items-center gap-1.5 ${showSummary ? 'bg-[#0F6B73] text-white shadow-xs' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Summary
                            </button>
                        </div>

                        <Button onClick={handleProceed} className="h-10 px-4 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl gap-2 shadow-xs">
                            Discover Schemes
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* CONTENT AREA */}
                <div className="bg-white border border-border/80 rounded-3xl p-6 sm:p-8 shadow-xs">
                    {isLoadingProfile ? (
                        <div className="flex items-center justify-center py-16">
                            <Loader2 className="h-8 w-8 animate-spin text-[#0F6B73]" />
                        </div>
                    ) : showSummary ? (
                        <ProfileSummary onEdit={editProfile} onProceed={handleProceed} />
                    ) : (
                        <ProfileForm onComplete={handleFormComplete} />
                    )}
                </div>

            </div>
        </DashboardLayout>
    );
}