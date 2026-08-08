import React from 'react';
import { useProfile } from '@/contexts/ProfileContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { indianStates, incomeRanges, categories, educationLevels, familyStatuses, studentCourses, landHoldings, farmingTypes, defaultProfile } from '@/lib/mockData';
import { User, MapPin, Wallet, Briefcase, GraduationCap, Users, Accessibility, ChevronRight, ChevronLeft, Wheat } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

const formSteps = [
    { id: 'personal', titleKey: 'profile.step.personal', icon: User },
    { id: 'location', titleKey: 'profile.step.location', icon: MapPin },
    { id: 'details', titleKey: 'profile.step.occupation', icon: Briefcase },
];

export function ProfileForm({ onComplete }) {
    const { t, tr } = useLanguage();
    const { profile, updateProfile, currentStep, setCurrentStep } = useProfile();
    const { user } = useAuth();
    
    // Ensure profile is safely populated with fallback values
    const safeProfile = profile || defaultProfile;
    const userRole = user?.role || 'student';
    const occupation = userRole === 'student' ? 'Student' : 'Farmer';

    // Validate select values against option arrays to prevent Radix UI empty string crashes
    const categoryValue = safeProfile.category && categories.includes(safeProfile.category) ? safeProfile.category : categories[0];
    const stateValue = safeProfile.state && indianStates.includes(safeProfile.state) ? safeProfile.state : indianStates[0];
    const incomeValue = safeProfile.incomeRange && incomeRanges.includes(safeProfile.incomeRange) ? safeProfile.incomeRange : incomeRanges[0];
    const courseValue = safeProfile.currentCourse && studentCourses.includes(safeProfile.currentCourse) ? safeProfile.currentCourse : studentCourses[0];
    const eduValue = safeProfile.education && educationLevels.includes(safeProfile.education) ? safeProfile.education : educationLevels[0];
    const landValue = safeProfile.landHolding && landHoldings.includes(safeProfile.landHolding) ? safeProfile.landHolding : landHoldings[0];
    const farmValue = safeProfile.farmingType && farmingTypes.includes(safeProfile.farmingType) ? safeProfile.farmingType : farmingTypes[0];
    const familyValue = safeProfile.familyStatus && familyStatuses.includes(safeProfile.familyStatus) ? safeProfile.familyStatus : familyStatuses[0];

    const handleNext = () => {
        if (safeProfile.occupation !== occupation) {
            updateProfile({ occupation });
        }
        if (currentStep < formSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onComplete();
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    return (
        <div className="space-y-8 font-sans text-foreground">
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-2">
                {formSteps.map((step, index) => {
                    const StepIcon = step.icon;
                    const isActive = index === currentStep;
                    const isComplete = index < currentStep;
                    return (
                        <div key={step.id} className="flex items-center">
                            <button 
                                type="button"
                                onClick={() => setCurrentStep(index)} 
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all",
                                    isActive
                                        ? "bg-[#0F6B73] text-white shadow-xs"
                                        : isComplete
                                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                                            : "bg-[#FAFBFC] border border-border text-muted-foreground"
                                )}
                            >
                                <StepIcon className="h-4 w-4"/>
                                <span className="hidden sm:inline">{t(step.titleKey) || step.id}</span>
                            </button>
                            {index < formSteps.length - 1 && (
                                <div className={cn("w-8 h-0.5 mx-2", isComplete ? "bg-emerald-500" : "bg-border")}/>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-2xl border border-border/80 p-6 sm:p-8 shadow-xs space-y-6">
                {currentStep === 0 && (
                    <div className="space-y-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="age" className="text-xs font-bold text-foreground">
                                    {t('profile.age') || 'Age (Years)'}
                                </Label>
                                <Input 
                                    id="age" 
                                    type="number" 
                                    placeholder={t('profile.placeholderAge') || 'e.g. 22'} 
                                    value={safeProfile.age ?? 22} 
                                    onChange={(e) => updateProfile({ age: parseInt(e.target.value) || 22 })} 
                                    min={1} 
                                    max={120}
                                    className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl focus-visible:ring-1 focus-visible:ring-[#0F6B73]"
                                />
                            </div>
                            
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-foreground">{t('profile.gender') || 'Gender'}</Label>
                                <RadioGroup 
                                    value={safeProfile.gender || 'male'} 
                                    onValueChange={(value) => updateProfile({ gender: value })} 
                                    className="flex gap-4 pt-1"
                                >
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="male" id="male"/>
                                        <Label htmlFor="male" className="cursor-pointer text-xs font-medium">{t('profile.gender.male') || 'Male'}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="female" id="female"/>
                                        <Label htmlFor="female" className="cursor-pointer text-xs font-medium">{t('profile.gender.female') || 'Female'}</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="other" id="other"/>
                                        <Label htmlFor="other" className="cursor-pointer text-xs font-medium">{t('profile.gender.other') || 'Other'}</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs font-bold text-foreground">{t('profile.category') || 'Social Category'}</Label>
                            <Select value={categoryValue} onValueChange={(value) => updateProfile({ category: value })}>
                                <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                    <SelectValue placeholder="Select Category"/>
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((cat) => (<SelectItem key={cat} value={cat}>{tr(cat)}</SelectItem>))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-[#FAFBFC] border border-border/80 rounded-2xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-xl bg-white border border-border text-[#0F6B73]">
                                    <Accessibility className="h-5 w-5"/>
                                </div>
                                <div>
                                    <Label htmlFor="disability" className="cursor-pointer font-bold text-xs text-foreground">
                                        {t('profile.disability') || 'Person with Benchmark Disability (PWD)'}
                                    </Label>
                                    <p className="text-[11px] text-muted-foreground font-medium">Enable for specialized PWD quota scholarships & subsidies</p>
                                </div>
                            </div>
                            <Switch id="disability" checked={Boolean(safeProfile.disability)} onCheckedChange={(checked) => updateProfile({ disability: checked })}/>
                        </div>
                    </div>
                )}

                {currentStep === 1 && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                <MapPin className="h-4 w-4 text-[#0F6B73]"/>
                                {t('profile.state') || 'State of Domicile'}
                            </Label>
                            <Select value={stateValue} onValueChange={(value) => updateProfile({ state: value })}>
                                <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                    <SelectValue placeholder="Select State"/>
                                </SelectTrigger>
                                <SelectContent>
                                    {indianStates.map((state) => (<SelectItem key={state} value={state}>{tr(state)}</SelectItem>))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                <Wallet className="h-4 w-4 text-[#0F6B73]"/>
                                {t('profile.income') || 'Annual Family Income'}
                            </Label>
                            <Select value={incomeValue} onValueChange={(value) => updateProfile({ incomeRange: value })}>
                                <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                    <SelectValue placeholder="Select Income Range"/>
                                </SelectTrigger>
                                <SelectContent>
                                    {incomeRanges.map((range) => (<SelectItem key={range} value={range}>{tr(range)}</SelectItem>))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="space-y-6">
                        {/* Role indicator */}
                        <div className="flex items-center gap-3 p-4 bg-teal-50 border border-teal-200 rounded-2xl">
                            <div className="p-2.5 rounded-xl bg-[#0F6B73] text-white">
                                {userRole === 'student' ? (<GraduationCap className="h-5 w-5"/>) : (<Wheat className="h-5 w-5"/>)}
                            </div>
                            <div>
                                <p className="font-display font-bold text-xs text-foreground">
                                    {userRole === 'student' ? 'Student Profile Specifics' : 'Farmer Profile Specifics'}
                                </p>
                                <p className="text-[11px] text-muted-foreground font-medium">
                                    {userRole === 'student'
                                        ? 'Provide your current course level to discover matching NSP and Post-Matric schemes.'
                                        : 'Provide your landholding size to discover PM-KISAN and crop insurance subsidies.'}
                                </p>
                            </div>
                        </div>

                        {/* Student-specific fields */}
                        {userRole === 'student' && (
                            <>
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                        <GraduationCap className="h-4 w-4 text-[#0F6B73]"/>
                                        Current Course / Class
                                    </Label>
                                    <Select value={courseValue} onValueChange={(value) => updateProfile({ currentCourse: value })}>
                                        <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                            <SelectValue placeholder="Select Course"/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {studentCourses.map((course) => (<SelectItem key={course} value={course}>{tr(course)}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                        <GraduationCap className="h-4 w-4 text-[#0F6B73]"/>
                                        Highest Education Level
                                    </Label>
                                    <Select value={eduValue} onValueChange={(value) => updateProfile({ education: value })}>
                                        <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                            <SelectValue placeholder="Select Education"/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {educationLevels.map((edu) => (<SelectItem key={edu} value={edu}>{tr(edu)}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </>
                        )}

                        {/* Farmer-specific fields */}
                        {userRole === 'farmer' && (
                            <>
                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                        <Wheat className="h-4 w-4 text-[#F5A623]"/>
                                        Landholding Category
                                    </Label>
                                    <Select value={landValue} onValueChange={(value) => updateProfile({ landHolding: value })}>
                                        <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                            <SelectValue placeholder="Select Landholding"/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {landHoldings.map((holding) => (<SelectItem key={holding} value={holding}>{tr(holding)}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                        <Wheat className="h-4 w-4 text-[#F5A623]"/>
                                        Farming Category
                                    </Label>
                                    <Select value={farmValue} onValueChange={(value) => updateProfile({ farmingType: value })}>
                                        <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                            <SelectValue placeholder="Select Farming Category"/>
                                        </SelectTrigger>
                                        <SelectContent>
                                            {farmingTypes.map((type) => (<SelectItem key={type} value={type}>{tr(type)}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </>
                        )}

                        <div className="space-y-2">
                            <Label className="flex items-center gap-2 text-xs font-bold text-foreground">
                                <Users className="h-4 w-4 text-[#0F6B73]"/>
                                {t('profile.familyStatus') || 'Marital / Family Status'}
                            </Label>
                            <Select value={familyValue} onValueChange={(value) => updateProfile({ familyStatus: value })}>
                                <SelectTrigger className="h-10 border-border bg-[#FAFBFC] text-xs font-medium rounded-xl">
                                    <SelectValue placeholder="Select Status"/>
                                </SelectTrigger>
                                <SelectContent>
                                    {familyStatuses.map((status) => (<SelectItem key={status} value={status}>{tr(status)}</SelectItem>))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between gap-4">
                <Button 
                    type="button"
                    variant="outline" 
                    onClick={handleBack} 
                    disabled={currentStep === 0} 
                    className="h-11 px-5 text-xs font-bold rounded-xl border-border bg-white"
                >
                    <ChevronLeft className="h-4 w-4 mr-1"/>
                    {t('profile.back') || 'Back'}
                </Button>
                <Button 
                    type="button"
                    onClick={handleNext} 
                    className="h-11 px-6 text-xs font-extrabold bg-[#0F6B73] hover:bg-[#0C585F] text-white rounded-xl shadow-xs"
                >
                    <span>{currentStep === formSteps.length - 1 ? (t('profile.complete') || 'Save Profile') : (t('profile.next') || 'Next Step')}</span>
                    <ChevronRight className="h-4 w-4 ml-1"/>
                </Button>
            </div>
        </div>
    );
}
