import { useProfile } from '@/contexts/ProfileContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select';
import { indianStates, incomeRanges, categories, educationLevels, familyStatuses, studentCourses, landHoldings, farmingTypes, } from '@/lib/mockData';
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
    // Set occupation from user role
    const userRole = user?.role || 'student';
    const occupation = userRole === 'student' ? 'Student' : 'Farmer';
    const handleNext = () => {
        // Ensure occupation is set based on user role
        if (profile.occupation !== occupation) {
            updateProfile({ occupation });
        }
        if (currentStep < formSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
        else {
            onComplete();
        }
    };
    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };
    return (<div className="space-y-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2">
        {formSteps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === currentStep;
            const isComplete = index < currentStep;
            return (<div key={step.id} className="flex items-center">
              <button onClick={() => setCurrentStep(index)} className={cn("flex items-center gap-2 px-4 py-2 rounded-lg transition-all", isActive
                    ? "bg-primary text-primary-foreground"
                    : isComplete
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground")}>
                <StepIcon className="h-4 w-4"/>
                <span className="hidden sm:inline font-medium">{t(step.titleKey)}</span>
              </button>
              {index < formSteps.length - 1 && (<div className={cn("w-8 h-0.5 mx-2", isComplete ? "bg-success" : "bg-muted")}/>)}
            </div>);
        })}
      </div>

      {/* Form Content */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-card animate-fade-in">
{currentStep === 0 && (<div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="age">{t('profile.age')}</Label>
                <Input id="age" type="number" placeholder={t('profile.placeholderAge')} value={profile.age || ''} onChange={(e) => updateProfile({ age: parseInt(e.target.value) || 0 })} min={1} max={120}/>
              </div>
              
              <div className="space-y-2">
                <Label>{t('profile.gender')}</Label>
                <RadioGroup value={profile.gender} onValueChange={(value) => updateProfile({ gender: value })} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male"/>
                    <Label htmlFor="male" className="cursor-pointer">{t('profile.gender.male')}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female"/>
                    <Label htmlFor="female" className="cursor-pointer">{t('profile.gender.female')}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="other" id="other"/>
                    <Label htmlFor="other" className="cursor-pointer">{t('profile.gender.other')}</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t('profile.category')}</Label>
              <Select value={profile.category} onValueChange={(value) => updateProfile({ category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder={t('profile.placeholderCategory')}/>
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (<SelectItem key={cat} value={cat}>{tr(cat)}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <Accessibility className="h-5 w-5 text-muted-foreground"/>
                <div>
                  <Label htmlFor="disability" className="cursor-pointer">{t('profile.disability')}</Label>
                  <p className="text-xs text-muted-foreground">{t('profile.disability.desc')}</p>
                </div>
              </div>
              <Switch id="disability" checked={profile.disability} onCheckedChange={(checked) => updateProfile({ disability: checked })}/>
            </div>
          </div>)}

        {currentStep === 1 && (<div className="space-y-6">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <MapPin className="h-4 w-4"/>
                {t('profile.state')}
              </Label>
              <Select value={profile.state} onValueChange={(value) => updateProfile({ state: value })}>
                <SelectTrigger>
                  <SelectValue placeholder={t('profile.placeholderState')}/>
                </SelectTrigger>
                <SelectContent>
                  {indianStates.map((state) => (<SelectItem key={state} value={state}>{tr(state)}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Wallet className="h-4 w-4"/>
                {t('profile.income')}
              </Label>
              <Select value={profile.incomeRange} onValueChange={(value) => updateProfile({ incomeRange: value })}>
                <SelectTrigger>
                  <SelectValue placeholder={t('profile.placeholderIncome')}/>
                </SelectTrigger>
                <SelectContent>
                  {incomeRanges.map((range) => (<SelectItem key={range} value={range}>{tr(range)}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>
          </div>)}

        {currentStep === 2 && (<div className="space-y-6">
            {/* Role indicator */}
            <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
              {userRole === 'student' ? (<GraduationCap className="h-6 w-6 text-primary"/>) : (<Wheat className="h-6 w-6 text-primary"/>)}
              <div>
                <p className="font-medium text-foreground">
                  {userRole === 'student' ? t('profile.studentProfile') : t('profile.farmerProfile')}
                </p>
                <p className="text-sm text-muted-foreground">
                  {userRole === 'student'
                ? t('profile.roleDetailsDesc.student')
                : t('profile.roleDetailsDesc.farmer')}
                </p>
              </div>
            </div>

            {/* Student-specific fields */}
            {userRole === 'student' && (<>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4"/>
                    {t('profile.currentCourseLabel')}
                  </Label>
                  <Select value={profile.currentCourse || ''} onValueChange={(value) => updateProfile({ currentCourse: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('profile.placeholderCourse')}/>
                    </SelectTrigger>
                    <SelectContent>
                      {studentCourses.map((course) => (<SelectItem key={course} value={course}>{tr(course)}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4"/>
                    {t('profile.education')}
                  </Label>
                  <Select value={profile.education} onValueChange={(value) => updateProfile({ education: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('profile.placeholderEducation')}/>
                    </SelectTrigger>
                    <SelectContent>
                      {educationLevels.map((edu) => (<SelectItem key={edu} value={edu}>{tr(edu)}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
              </>)}

            {/* Farmer-specific fields */}
            {userRole === 'farmer' && (<>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Wheat className="h-4 w-4"/>
                    {t('profile.landHoldingLabel')}
                  </Label>
                  <Select value={profile.landHolding || ''} onValueChange={(value) => updateProfile({ landHolding: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('profile.placeholderLandHolding')}/>
                    </SelectTrigger>
                    <SelectContent>
                      {landHoldings.map((holding) => (<SelectItem key={holding} value={holding}>{tr(holding)}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Wheat className="h-4 w-4"/>
                    {t('profile.farmingTypeLabel')}
                  </Label>
                  <Select value={profile.farmingType || ''} onValueChange={(value) => updateProfile({ farmingType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder={t('profile.placeholderFarmingType')}/>
                    </SelectTrigger>
                    <SelectContent>
                      {farmingTypes.map((type) => (<SelectItem key={type} value={type}>{tr(type)}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
              </>)}

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4"/>
                {t('profile.familyStatus')}
              </Label>
              <Select value={profile.familyStatus} onValueChange={(value) => updateProfile({ familyStatus: value })}>
                <SelectTrigger>
                  <SelectValue placeholder={t('profile.placeholderFamilyStatus')}/>
                </SelectTrigger>
                <SelectContent>
                  {familyStatuses.map((status) => (<SelectItem key={status} value={status}>{tr(status)}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>
          </div>)}
      </div>

      {/* Navigation */}
      <div className="flex justify-between gap-4">
        <Button variant="outline" onClick={handleBack} disabled={currentStep === 0} className="gap-2">
          <ChevronLeft className="h-4 w-4"/>
          {t('profile.back')}
        </Button>
        <Button variant="hero" onClick={handleNext} className="gap-2">
          {currentStep === formSteps.length - 1 ? t('profile.complete') : t('profile.next')}
          <ChevronRight className="h-4 w-4"/>
        </Button>
      </div>
    </div>);
}
