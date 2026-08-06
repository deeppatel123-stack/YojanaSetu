import { useNavigate } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { ProfileSummary } from '@/components/profile/ProfileSummary';
import { useProfile } from '@/contexts/ProfileContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { User, Edit3, ArrowRight, CheckCircle2, GraduationCap, Wheat, FileText, Shield } from 'lucide-react';

export default function DashboardProfile() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showSummary, completeProfile, editProfile } = useProfile();
    const { t } = useLanguage();
    const isStudent = user?.role === 'student';

    const handleProceed = () => {
        navigate('/dashboard/schemes');
    };

    return (
        <DashboardLayout>
            <div className="container mx-auto px-4 py-6 md:py-8 max-w-5xl font-sans">
                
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

                    {showSummary && (
                        <div className="flex items-center gap-3 shrink-0">
                            <Button variant="outline" onClick={editProfile} className="h-10 px-4 text-xs font-bold border-border rounded-xl gap-1.5">
                                <Edit3 className="h-4 w-4" />
                                Edit Profile
                            </Button>
                            <Button onClick={handleProceed} className="h-10 px-5 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl gap-2 shadow-xs">
                                Discover Schemes
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </div>

                {/* CONTENT AREA */}
                <div className="bg-white border border-border/80 rounded-3xl p-6 sm:p-8 shadow-xs">
                    {showSummary ? (
                        <ProfileSummary onEdit={editProfile} onProceed={handleProceed} />
                    ) : (
                        <ProfileForm onComplete={completeProfile} />
                    )}
                </div>

            </div>
        </DashboardLayout>
    );
}