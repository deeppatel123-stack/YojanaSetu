import { useProfile } from '@/contexts/ProfileContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, MapPin, Wallet, Briefcase, GraduationCap, Users, Accessibility, Edit2, CheckCircle2, ArrowRight } from 'lucide-react';

export function ProfileSummary({ onEdit, onProceed }) {
    const { profile } = useProfile();
    const { t, tr } = useLanguage();

    const safeProfile = profile || {};
    const genderLabel = safeProfile.gender ? (t(`profile.gender.${safeProfile.gender}`) || safeProfile.gender) : 'Not specified';
    
    const profileItems = [
        {
            icon: User,
            label: t('profile.ageGender') || 'Age & Gender',
            value: `${safeProfile.age || '—'} Years, ${genderLabel}`
        },
        { icon: MapPin, label: t('profile.state') || 'State', value: tr(safeProfile.state || 'Not specified') },
        { icon: Wallet, label: t('profile.annualIncome') || 'Annual Income', value: tr(safeProfile.incomeRange || 'Not specified') },
        { icon: Briefcase, label: t('profile.occupation') || 'Occupation', value: tr(safeProfile.occupation || 'Citizen') },
        { icon: GraduationCap, label: t('profile.education') || 'Education / Course', value: tr(safeProfile.education || safeProfile.currentCourse || 'Not specified') },
        { icon: Users, label: t('profile.familyStatus') || 'Family Category', value: tr(safeProfile.familyStatus || 'General') },
    ];

    return (
        <div className="space-y-6">
            <Card className="border border-border/80 rounded-2xl shadow-xs bg-white p-2">
                <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/70">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="h-6 w-6 text-emerald-600"/>
                        </div>
                        <div>
                            <CardTitle className="font-display text-xl font-black text-foreground">
                                {t('profile.profileComplete') || 'Profile Complete & Verified'}
                            </CardTitle>
                            <p className="text-xs text-muted-foreground font-medium">
                                {t('profile.reviewDetails') || 'Your details are ready for AI scheme eligibility matching.'}
                            </p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={onEdit} className="h-9 px-3.5 text-xs font-bold border-border rounded-xl gap-1.5 shrink-0">
                        <Edit2 className="h-3.5 w-3.5 text-[#0F6B73]"/>
                        {t('profile.edit') || 'Edit Profile'}
                    </Button>
                </CardHeader>

                <CardContent className="space-y-4 pt-4">
                    <div className="grid gap-3.5 sm:grid-cols-2">
                        {profileItems.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div key={idx} className="flex items-start gap-3 p-3.5 bg-[#FAFBFC] border border-border/70 rounded-xl">
                                    <div className="p-2 rounded-lg bg-white border border-border text-[#0F6B73] shrink-0">
                                        <Icon className="h-4 w-4"/>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-muted-foreground uppercase">{item.label}</p>
                                        <p className="font-display font-bold text-xs text-foreground mt-0.5">{item.value}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-3 p-3.5 bg-[#FAFBFC] border border-border/70 rounded-xl">
                        <div className="p-2 rounded-lg bg-white border border-border text-[#0F6B73] shrink-0">
                            <Accessibility className="h-4 w-4"/>
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-muted-foreground uppercase">{t('profile.disabilityStatus') || 'Disability Status'}</p>
                            <p className="font-display font-bold text-xs text-foreground mt-0.5">
                                {safeProfile.disability ? 'Yes (PWD Category)' : 'No (General)'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 p-3 bg-teal-50 border border-teal-200 rounded-xl">
                        <span className="text-xs font-extrabold text-[#0F6B73] uppercase">Category:</span>
                        <span className="text-xs font-bold text-teal-900">{tr(safeProfile.category || 'General')}</span>
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-center pt-2">
                <Button onClick={onProceed} className="h-12 px-8 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs gap-2">
                    <span>{t('profile.proceed') || 'Explore Matched Schemes'}</span>
                    <ArrowRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}